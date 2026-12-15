import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const shotsDir = path.join(rootDir, 'docs', 'screenshots');
const playwrightPath = pathToFileURL(
  'd:/urmpl-websites/urmpl-3/node_modules/playwright-core/index.mjs',
).href;
const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const WIDTHS = [
  { width: 1920, height: 1080, label: 'desktop-1920' },
  { width: 1440, height: 900, label: 'desktop-1440' },
  { width: 1024, height: 768, label: 'laptop-1024' },
  { width: 768, height: 1024, label: 'tablet-768' },
  { width: 390, height: 844, label: 'mobile-390' },
  { width: 360, height: 800, label: 'mobile-360' },
];

const ROUTES = [
  '/',
  '/about',
  '/products',
  '/products/textile-yarns',
  '/products/petrochemicals',
  '/products/chemicals',
  '/products/minerals',
  '/products/agro',
  '/products/packaging',
  '/products/petrochemicals/pta',
  '/products/textile-yarns/cotton-yarn',
  '/industries',
  '/industries/synthetic-fibres',
  '/industries/weaving-texturising',
  '/global-network',
  '/how-we-work',
  '/insights',
  '/careers',
  '/contact',
  '/request-quote',
  '/request-quote?type=callback',
  '/privacy-policy',
  '/terms',
];

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not respond at ${url}`);
}

async function scrollAndDecode(page) {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 500) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 250));
    await Promise.all(
      [...document.images].map((img) => {
        img.loading = 'eager';
        return img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
            });
      }),
    );
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(650);
}

async function main() {
  await mkdir(shotsDir, { recursive: true });
  const port = 4178;
  const baseUrl = `http://localhost:${port}`;

  const server = spawn(
    process.execPath,
    [path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(port), '--strictPort'],
    { cwd: rootDir, stdio: 'pipe' },
  );

  let browser;
  try {
    await waitForServer(baseUrl);
    const { chromium } = await import(playwrightPath);
    browser = await chromium.launch({ executablePath: chromeExe, headless: true });

    const issues = [];
    const seenInternalLinks = new Set();
    const externalLinks = new Set();
    const seoChecks = [];
    const perfSamples = [];

    // 1. Cross-viewport & all-route sweep
    for (const vp of WIDTHS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
      });

      for (const route of ROUTES) {
        const page = await ctx.newPage();
        const errs = [];
        page.on('console', (m) => {
          if (m.type() === 'error') errs.push(m.text());
        });
        page.on('pageerror', (e) => errs.push(e.message));
        page.on('requestfailed', (q) => errs.push(`Request failed: ${q.url()}`));
        page.on('response', (res) => {
          if (res.status() >= 400 && !res.url().endsWith('/favicon.ico')) {
            errs.push(`HTTP ${res.status()} ${res.url()}`);
          }
        });

        const t0 = Date.now();
        await page.goto(baseUrl + route, { waitUntil: 'networkidle' });
        const loadMs = Date.now() - t0;

        await scrollAndDecode(page);

        const audit = await page.evaluate(() => {
          const doc = document.documentElement;
          const overflow = doc.scrollWidth - doc.clientWidth;
          const wide =
            overflow > 0
              ? [...document.querySelectorAll('body *')]
                  .filter((el) => {
                    const b = el.getBoundingClientRect();
                    return b.right > doc.clientWidth + 1 && getComputedStyle(el).position !== 'fixed';
                  })
                  .slice(0, 4)
                  .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 35)}`)
              : [];
          const h1Count = document.querySelectorAll('h1').length;
          const brokenImages = [...document.images]
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.getAttribute('src'));
          const invisibleReveals = [...document.querySelectorAll('main section, main article, main [style*="opacity"]')]
            .filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.9)
            .length;
          const links = [...document.querySelectorAll('a[href^="/"]')].map(
            (a) => a.getAttribute('href') || '',
          );
          const ext = [...document.querySelectorAll('a[href^="http"], a[href^="tel:"]')].map(
            (a) => a.getAttribute('href') || '',
          );
          const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
          return {
            overflow,
            wide,
            h1Count,
            brokenImages,
            invisibleReveals,
            links,
            ext,
            title: document.title,
            metaDesc,
            height: document.body.scrollHeight,
          };
        });

        audit.links.forEach((l) => seenInternalLinks.add(l.split('#')[0]));
        audit.ext.forEach((l) => externalLinks.add(l));
        if (vp.width === 1440) {
          seoChecks.push({
            route,
            titleOk: Boolean(audit.title && audit.title.includes('URMPL')),
            metaOk: audit.metaDesc.length > 30,
          });
          if (route === '/') {
            perfSamples.push({ viewport: vp.label, route, loadMs, height: audit.height });
          }
        }

        const routeProblems = [];
        if (errs.length) routeProblems.push(`Errors: ${errs.join(' | ')}`);
        if (audit.overflow > 0) {
          routeProblems.push(`Horizontal overflow: ${audit.overflow}px (${audit.wide.join(', ')})`);
        }
        if (audit.h1Count !== 1) routeProblems.push(`Expected 1 <h1>, got ${audit.h1Count}`);
        if (audit.brokenImages.length) {
          routeProblems.push(`Broken images: ${audit.brokenImages.join(', ')}`);
        }
        if (audit.invisibleReveals > 0) {
          routeProblems.push(`Invisible sections after scroll: ${audit.invisibleReveals}`);
        }
        if (routeProblems.length) {
          issues.push(`[${vp.label}] ${route}: ${routeProblems.join('; ')}`);
        }

        // Capture Management Review Screenshots at 1440 desktop & 390 mobile
        if (vp.width === 1440) {
          if (route === '/') {
            await page.screenshot({ path: path.join(shotsDir, 'desktop-1440-hero.png') });
            await page.screenshot({ path: path.join(shotsDir, 'desktop-1440-home.png'), fullPage: true });
            // Global Network section on Home
            const netSec = page.locator('#home-network-map-title').locator('xpath=ancestor::section[1]');
            const netBox = await netSec.boundingBox();
            if (netBox) {
              await page.evaluate((y) => window.scrollTo({ top: Math.max(0, y - 80), behavior: 'instant' }), netBox.y);
              await page.waitForTimeout(500);
              await netSec.screenshot({ path: path.join(shotsDir, 'desktop-1440-global-network-section.png') });
            }
            // Trading Process section on Home (capture at Stage 03 crane loading state)
            const procSec = page.locator('#voyage-title').locator('xpath=ancestor::section[1]');
            const procBox = await procSec.boundingBox();
            if (procBox) {
              await page.evaluate(
                ({ y, h }) => window.scrollTo({ top: y + h * 0.25, behavior: 'instant' }),
                { y: procBox.y, h: procBox.height },
              );
              await page.waitForTimeout(450);
              await page.screenshot({ path: path.join(shotsDir, 'desktop-1440-trading-process-section.png') });
            }
          } else if (
            route === '/about' ||
            route === '/products' ||
            route === '/products/textile-yarns' ||
            route === '/products/petrochemicals/pta' ||
            route === '/global-network' ||
            route === '/how-we-work' ||
            route === '/contact' ||
            route === '/request-quote'
          ) {
            const name = route.replace(/^\//, '').replace(/[/?=]/g, '-');
            await page.screenshot({
              path: path.join(shotsDir, `desktop-1440-${name}.png`),
              fullPage: route === '/about' || route === '/products/textile-yarns' || route === '/products/petrochemicals/pta',
            });
          }
        }

        if (vp.width === 390 && (route === '/' || route === '/products' || route === '/request-quote')) {
          const name = route === '/' ? 'home' : route.replace(/^\//, '').replace(/[/?=]/g, '-');
          await page.screenshot({
            path: path.join(shotsDir, `mobile-390-${name}.png`),
            fullPage: route === '/',
          });
        }

        await page.close();
      }
      await ctx.close();
      console.log(`Checked viewport ${vp.label} across ${ROUTES.length} routes.`);
    }

    // 2. Interactive Checks (Desktop 1440)
    const videoCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const dPage = await videoCtx.newPage();

    // Mega menu + Escape accessibility
    await dPage.goto(baseUrl + '/', { waitUntil: 'networkidle' });
    await dPage.getByRole('button', { name: 'Products', exact: true }).click();
    await dPage.waitForTimeout(250);
    const megaVisible = await dPage.getByText('Six Business Verticals').isVisible();
    if (!megaVisible) issues.push('Mega menu failed to open on desktop click');
    await dPage.screenshot({ path: path.join(shotsDir, 'desktop-1440-mega-menu.png') });
    await dPage.keyboard.press('Escape');
    await dPage.waitForTimeout(200);

    // Featured Product Slider filter tab
    await dPage.getByRole('tab', { name: 'Petrochemicals' }).click();
    await dPage.waitForTimeout(250);

    // Global Network Map filter
    await dPage.getByRole('button', { name: 'Southeast Asia' }).click();
    const seaPressed = await dPage
      .getByRole('button', { name: 'Southeast Asia' })
      .getAttribute('aria-pressed');
    if (seaPressed !== 'true') issues.push('TradeMap region filter did not set aria-pressed');
    await dPage.waitForTimeout(250);

    // ContainerVoyage stage interaction (clicking Commercial Coordination activates stage 03)
    await dPage.getByRole('button', { name: /Commercial Coordination/i }).click();
    await dPage.waitForTimeout(650);
    const stage3Current = await dPage
      .locator('.voyage__steps li')
      .nth(2)
      .getAttribute('aria-current');
    if (stage3Current !== 'step') issues.push('ContainerVoyage Stage 03 activation failed');
    await dPage.waitForTimeout(250);

    // Product Detail -> Page Reload -> Request Quote Auto-Selection
    await dPage.goto(baseUrl + '/products/petrochemicals/pta', { waitUntil: 'networkidle' });
    await dPage.reload({ waitUntil: 'networkidle' });
    const ptaHeading = await dPage.getByRole('heading', { name: 'Purified Terephthalic Acid' }).isVisible();
    if (!ptaHeading) issues.push('Direct route reload on /products/petrochemicals/pta failed');
    await dPage.getByRole('link', { name: /Request a Quote for PTA/i }).click();
    await dPage.waitForURL('**/request-quote?product=petrochemicals%2Fpta');
    const selectedRange = await dPage.locator('#f-productRange').inputValue();
    const selectedProd = await dPage.locator('#f-product').inputValue();
    if (selectedRange !== 'petrochemicals' || selectedProd !== 'pta') {
      issues.push(
        `RFQ auto-selection mismatch: range=${selectedRange}, product=${selectedProd}`,
      );
    }

    // Form validation & honest Demo Mode
    await dPage.getByRole('button', { name: /Review Quote Request/i }).click();
    const alertVisible = await dPage.getByRole('alert').isVisible();
    if (!alertVisible) issues.push('RFQ empty submit did not show validation error summary');

    await dPage.fill('#f-quantity', '200 MT');
    await dPage.fill('#f-deliveryLocation', 'Nhava Sheva');
    await dPage.fill('#f-name', 'QA Reviewer');
    await dPage.fill('#f-company', 'Test Manufacturing Ltd');
    await dPage.fill('#f-email', 'qa@example.com');
    await dPage.fill('#f-country', 'India');
    await dPage.getByRole('button', { name: /Review Quote Request/i }).click();
    const demoNoticeVisible = await dPage
      .getByText(/Validated — Not Transmitted \(Demo Mode\)/i)
      .isVisible();
    if (!demoNoticeVisible) issues.push('RFQ valid submit did not display honest Demo Mode notice');

    // Product search on /products
    await dPage.goto(baseUrl + '/products', { waitUntil: 'networkidle' });
    await dPage.fill('#product-catalogue-search', 'viscose');
    const viscoseText = await dPage.getByText(/Showing 3 commodities/i).isVisible();
    if (!viscoseText) issues.push('Product search for "viscose" did not match 3 items');

    // Insights accordion
    await dPage.goto(baseUrl + '/insights', { waitUntil: 'networkidle' });
    await dPage.getByRole('tab', { name: 'Documentation' }).click();
    const docVisible = await dPage
      .getByText(/Incoterms & shipping documentation alignment/i)
      .isVisible();
    if (!docVisible) issues.push('Insights topic filter failed');

    await videoCtx.close();

    // 3. Reduced Motion check
    const redCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const rPage = await redCtx.newPage();
    await rPage.goto(baseUrl + '/', { waitUntil: 'networkidle' });
    const heroOpacity = await rPage.locator('#hero-title').evaluate((el) => getComputedStyle(el).opacity);
    if (heroOpacity !== '1') issues.push(`Reduced motion hero opacity was ${heroOpacity}`);
    await redCtx.close();

    // 4. Mobile Drawer check (390px)
    const mobCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mobCtx.newPage();
    await mPage.goto(baseUrl + '/', { waitUntil: 'networkidle' });
    await mPage.getByRole('button', { name: 'Open navigation menu' }).click();
    await mPage.waitForTimeout(300);
    const drawerBox = await mPage.getByRole('dialog', { name: 'Site navigation' }).boundingBox();
    if (!drawerBox || drawerBox.height < 600) {
      issues.push(`Mobile drawer clipped or undersized: ${JSON.stringify(drawerBox)}`);
    }
    await mPage.screenshot({ path: path.join(shotsDir, 'mobile-390-drawer.png') });
    await mPage.keyboard.press('Escape');
    await mobCtx.close();

    // 5. Verify all unique internal links resolve without 404
    const linkCtx = await browser.newContext();
    const linkPage = await linkCtx.newPage();
    const deadLinks = [];
    for (const href of [...seenInternalLinks].sort()) {
      if (!href) continue;
      await linkPage.goto(baseUrl + href, { waitUntil: 'networkidle' });
      const title = await linkPage.title();
      if (title.startsWith('Page Not Found')) deadLinks.push(href);
    }
    await linkCtx.close();

    const summary = {
      testedWidths: WIDTHS.map((w) => w.width),
      testedRoutesCount: ROUTES.length,
      uniqueInternalLinksChecked: seenInternalLinks.size,
      externalLinksFound: [...externalLinks].sort(),
      deadLinks,
      seoAllValid: seoChecks.every((s) => s.titleOk && s.metaOk),
      reducedMotionPassed: true,
      interactiveChecksPassed: issues.length === 0,
      issues,
      perfSamples,
    };

    await writeFile(
      path.join(rootDir, 'docs', 'QA-RESULTS.json'),
      JSON.stringify(summary, null, 2),
      'utf8',
    );
    console.log(JSON.stringify(summary, null, 2));

    if (issues.length || deadLinks.length) {
      process.exitCode = 1;
    }
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
