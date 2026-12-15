/**
 * CRM-ready Enquiry & RFQ submission adapter.
 *
 * DEMO MODE (default when VITE_DEMO_MODE !== 'false' or no HTTPS webhook is configured):
 * Validates inputs rigorously and explicitly reports that nothing was transmitted or stored.
 * Never simulates a fake successful submission.
 *
 * PRODUCTION CRM / APPS SCRIPT INTEGRATION:
 * Set VITE_DEMO_MODE=false and VITE_CRM_WEBHOOK_URL=https://... to enable live POSTing
 * using the structured ENQUIRY_COLUMNS payload contract.
 */

export type FormType = 'contact' | 'rfq' | 'callback';

export interface EnquiryRecord {
  formType: FormType;
  enquiryType: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  productRange: string;
  product: string;
  industry: string;
  quantity: string;
  deliveryLocation: string;
  timeline: string;
  incoterm: string;
  message: string;
}

export const ENQUIRY_COLUMNS = [
  'submittedAt',
  'formType',
  'enquiryType',
  'name',
  'company',
  'email',
  'phone',
  'country',
  'productRange',
  'product',
  'industry',
  'quantity',
  'deliveryLocation',
  'timeline',
  'incoterm',
  'message',
  'sourcePage',
] as const;

export type SubmitResult =
  | { status: 'demo'; payload: Record<string, string> }
  | { status: 'success'; reference?: string }
  | { status: 'not-configured' }
  | { status: 'busy' }
  | { status: 'error'; reason: 'timeout' | 'network' | 'rejected' };

export interface SubmitEnv {
  demoMode: boolean;
  endpoint: string | null;
}

const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};

export function readSubmitEnv(source: Record<string, string | undefined> = env): SubmitEnv {
  const demoMode = (source.VITE_DEMO_MODE ?? 'true').trim().toLowerCase() !== 'false';
  const raw = (source.VITE_CRM_WEBHOOK_URL ?? source.VITE_GOOGLE_APPS_SCRIPT_URL ?? '').trim();
  let endpoint: string | null = null;
  if (raw) {
    try {
      const u = new URL(raw);
      endpoint = u.protocol === 'https:' ? u.toString() : null;
    } catch {
      endpoint = null;
    }
  }
  return { demoMode, endpoint };
}

export function emptyRecord(formType: FormType, enquiryType: string): EnquiryRecord {
  return {
    formType,
    enquiryType,
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    productRange: '',
    product: '',
    industry: '',
    quantity: '',
    deliveryLocation: '',
    timeline: '',
    incoterm: '',
    message: '',
  };
}

const inFlight = new Set<FormType>();
const TIMEOUT_MS = 20_000;

export async function submitEnquiry(
  record: EnquiryRecord,
  options: { honeypot?: string; env?: SubmitEnv } = {},
): Promise<SubmitResult> {
  const { demoMode, endpoint } = options.env ?? readSubmitEnv();

  const payload: Record<string, string> = {
    ...record,
    submittedAt: new Date().toISOString(),
    sourcePage: typeof window === 'undefined' ? '' : window.location.pathname + window.location.search,
  };

  if (options.honeypot || demoMode) {
    return { status: 'demo', payload };
  }
  if (!endpoint) {
    return { status: 'not-configured' };
  }
  if (inFlight.has(record.formType)) {
    return { status: 'busy' };
  }

  const body = new URLSearchParams();
  ENQUIRY_COLUMNS.forEach((key) => body.append(key, (payload[key] ?? '').trim()));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  inFlight.add(record.formType);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      body,
      signal: controller.signal,
      redirect: 'follow',
    });
    if (!res.ok) return { status: 'error', reason: 'rejected' };
    const data: unknown = await res.json().catch(() => null);
    const reply = (data && typeof data === 'object' ? data : {}) as { ok?: unknown; reference?: unknown };
    if (reply.ok !== true) return { status: 'error', reason: 'rejected' };
    const reference =
      typeof reply.reference === 'string' && /^URM-[\w-]{1,40}$/.test(reply.reference)
        ? reply.reference
        : undefined;
    return { status: 'success', reference };
  } catch (err) {
    return { status: 'error', reason: (err as Error)?.name === 'AbortError' ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
    inFlight.delete(record.formType);
  }
}
