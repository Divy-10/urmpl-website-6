import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Phone, TriangleAlert } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { PRODUCTS, VERTICALS, getProductByRef, productsInVertical } from '@/data/catalog';
import { INCOTERMS, RFQ_TIMELINES } from '@/data/content';
import { emptyRecord, submitEnquiry, type FormType, type SubmitResult } from '@/lib/submitEnquiry';
import { validate, validateField, type Errors, type Rules } from '@/lib/validate';

type FieldKey =
  | 'productRange'
  | 'product'
  | 'quantity'
  | 'deliveryLocation'
  | 'timeline'
  | 'incoterm'
  | 'message'
  | 'name'
  | 'company'
  | 'email'
  | 'phone'
  | 'country';

const LABELS: Record<FieldKey, string> = {
  productRange: 'Business vertical',
  product: 'Product / grade',
  quantity: 'Indicative quantity',
  deliveryLocation: 'Destination port or city',
  timeline: 'Shipment window',
  incoterm: 'Preferred Incoterm',
  message: 'Specification & commercial notes',
  name: 'Full name',
  company: 'Company name',
  email: 'Business email',
  phone: 'Phone number',
  country: 'Country',
};

export function EnquiryForm({
  mode = 'rfq',
  preselectedProductRef = '',
  preselectedVertical = '',
}: {
  mode?: FormType;
  preselectedProductRef?: string;
  preselectedVertical?: string;
}) {
  const isRfq = mode === 'rfq';
  const isCallback = mode === 'callback';

  const resolvedProduct = useMemo(
    () => (preselectedProductRef ? getProductByRef(preselectedProductRef) : undefined),
    [preselectedProductRef],
  );

  const [values, setValues] = useState<Record<FieldKey, string>>({
    productRange: resolvedProduct?.category ?? preselectedVertical ?? '',
    product: resolvedProduct?.slug ?? '',
    quantity: '',
    deliveryLocation: '',
    timeline: '',
    incoterm: '',
    message:
      !resolvedProduct && preselectedProductRef
        ? `Enquiry regarding: ${preselectedProductRef}`
        : '',
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Errors<FieldKey>>({});
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!resolvedProduct) return;
    setValues((prev) => ({
      ...prev,
      productRange: resolvedProduct.category,
      product: resolvedProduct.slug,
    }));
  }, [resolvedProduct]);

  const rules: Rules<FieldKey> = useMemo(
    () => ({
      productRange: {
        label: LABELS.productRange,
        required: isRfq,
        oneOf: ['', ...VERTICALS.map((v) => v.slug)],
        requiredMessage: 'Select a business vertical.',
      },
      product: { label: LABELS.product, maxLength: 140 },
      quantity: {
        label: LABELS.quantity,
        required: isRfq,
        maxLength: 80,
        requiredMessage: 'Enter an indicative quantity (e.g. 200 MT or 4 × 40ft FCL).',
      },
      deliveryLocation: {
        label: LABELS.deliveryLocation,
        required: isRfq,
        maxLength: 120,
        requiredMessage: 'Enter the destination port, city, or country.',
      },
      timeline: {
        label: LABELS.timeline,
        oneOf: ['', ...RFQ_TIMELINES.map((t) => t.value)],
      },
      incoterm: {
        label: LABELS.incoterm,
        oneOf: ['', ...INCOTERMS],
      },
      message: {
        label: LABELS.message,
        required: !isCallback && !isRfq,
        maxLength: 4000,
        requiredMessage: 'Describe your product or commercial enquiry.',
      },
      name: {
        label: LABELS.name,
        required: true,
        maxLength: 120,
        requiredMessage: 'Enter your full name.',
      },
      company: {
        label: LABELS.company,
        required: isRfq,
        maxLength: 160,
        requiredMessage: 'Enter your company name.',
      },
      email: {
        label: LABELS.email,
        required: true,
        email: true,
        requiredMessage: 'Enter your business email address.',
      },
      phone: {
        label: LABELS.phone,
        required: isCallback,
        phone: true,
        requiredMessage: 'Enter a phone number for the callback.',
      },
      country: {
        label: LABELS.country,
        required: isRfq,
        maxLength: 80,
        requiredMessage: 'Enter your country.',
      },
    }),
    [isRfq, isCallback],
  );

  const rangeProducts = useMemo(() => {
    if (!values.productRange) return PRODUCTS;
    return productsInVertical(values.productRange);
  }, [values.productRange]);

  const activeSelectedProduct = useMemo(() => {
    if (!values.product) return undefined;
    return PRODUCTS.find((p) => p.slug === values.product);
  }, [values.product]);

  const handleChange =
    (key: FieldKey) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const nextVal = e.target.value;
      setValues((prev) => {
        const updated = { ...prev, [key]: nextVal };
        if (key === 'productRange') {
          const validInCat = productsInVertical(nextVal).some((p) => p.slug === prev.product);
          if (!validInCat) updated.product = '';
        }
        return updated;
      });
      if (attempted) {
        const msg = validateField(nextVal, rules[key], values);
        setErrors((prev) => ({ ...prev, [key]: msg }));
      }
    };

  const handleBlur = (key: FieldKey) => () => {
    const msg = validateField(values[key], rules[key], values);
    setErrors((prev) => ({ ...prev, [key]: msg }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const nextErrors = validate(values, rules);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const payload = {
      ...emptyRecord(mode, isCallback ? 'callback' : isRfq ? 'quote' : 'general'),
      ...values,
    };
    const res = await submitEnquiry(payload, { honeypot });
    setResult(res);
    setSubmitting(false);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const errorEntries = (Object.entries(errors) as Array<[FieldKey, string | undefined]>).filter(
    (pair): pair is [FieldKey, string] => Boolean(pair[1]),
  );

  const inputClass = (hasErr: boolean) =>
    `w-full rounded-[4px] border px-3.5 py-2.5 text-[14.5px] text-[#18202c] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#175cd3]/20 ${
      hasErr
        ? 'border-[#b42318] focus:border-[#b42318]'
        : 'border-[#cfd7e2] focus:border-[#175cd3]'
    }`;

  return (
    <div className="space-y-6">
      {/* Honest Demo-Mode Banner */}
      <div
        role="note"
        className="flex items-start gap-3 rounded-[4px] border border-[#e6eaef] bg-[#f8fafc] px-4 py-3.5 text-[13.5px] text-[#0d2238]"
      >
        <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#175cd3]" />
        <p>
          <strong>Presentation demo mode.</strong> This form validates your requirement and prepares
          a CRM-structured enquiry payload, but does not transmit, email, or store data in this
          preview environment. To reach URMPL directly, call{' '}
          <a href={COMPANY.phoneHref} className="font-semibold text-[#175cd3] underline">
            {COMPANY.phone}
          </a>
          .
        </p>
      </div>

      {/* Selected Product Banner (when auto-populated from product page or slider) */}
      {activeSelectedProduct && isRfq && (
        <div className="flex items-center justify-between gap-4 rounded-[4px] border border-[#cfd7e2] bg-[#f8fafc] p-4">
          <div className="flex items-center gap-3.5">
            <img
              src={activeSelectedProduct.image.src}
              alt=""
              className="h-12 w-12 rounded-[4px] object-cover shrink-0 border border-[#e6eaef]"
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#175cd3]">
                Selected Commodity
              </p>
              <p className="font-[family-name:var(--font-head)] text-[15px] font-bold text-[#0d2238]">
                {activeSelectedProduct.code ? `${activeSelectedProduct.code} — ` : ''}
                {activeSelectedProduct.name}
              </p>
            </div>
          </div>
          <Link
            to={`/products/${activeSelectedProduct.category}/${activeSelectedProduct.slug}`}
            className="text-[13px] font-semibold text-[#175cd3] hover:underline shrink-0"
          >
            View specs
          </Link>
        </div>
      )}

      {/* Validation Error Summary */}
      {attempted && errorEntries.length > 0 && (
        <div
          role="alert"
          className="rounded-[6px] border border-[#f2b8b5] bg-[#fef3f2] p-4 text-[13.5px] text-[#7a1b14]"
        >
          <p className="font-bold">Please review the highlighted fields below:</p>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            {errorEntries.map(([k, msg]) => (
              <li key={k}>
                <a href={`#f-${k}`} className="underline hover:no-underline">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Result Banner (Demo Notice — Never Fake Success) */}
      {result && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className="rounded-[6px] border border-[#f5c26b] bg-[#fffbeb] p-5 text-[#5c3d0c] focus:outline-none"
        >
          <div className="flex items-start gap-3">
            <TriangleAlert size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-[#b45309]" />
            <div className="space-y-2 text-[14px]">
              {result.status === 'demo' ? (
                <>
                  <p className="font-[family-name:var(--font-head)] text-[15.5px] font-bold text-[#171b22]">
                    Validated — Not Transmitted (Demo Mode)
                  </p>
                  <p>
                    All required fields passed validation, but no live backend is connected in this
                    demo build. Nothing was sent to URMPL. Please contact our Singapore office
                    directly by telephone:
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#102b46] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-[#1765d1] transition-colors"
                  >
                    <Phone size={14} aria-hidden="true" />
                    Call {COMPANY.phone}
                  </a>
                </>
              ) : result.status === 'success' ? (
                <p>
                  Your enquiry has been logged
                  {result.reference ? ` (Reference ${result.reference})` : ''}.
                </p>
              ) : (
                <p>
                  Unable to transmit right now. Please call our Singapore desk directly on{' '}
                  <a href={COMPANY.phoneHref} className="font-semibold underline">
                    {COMPANY.phone}
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Honeypot anti-spam */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="f-website">Leave blank</label>
          <input
            id="f-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Product & Shipment Requirement Section (for RFQ) */}
        {isRfq && (
          <fieldset className="space-y-4 rounded-[4px] border border-[#e6eaef] bg-white p-5 md:p-6">
            <legend className="px-1.5 font-[family-name:var(--font-head)] text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0d2238]">
              1 · Material &amp; Shipment Requirement
            </legend>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="f-productRange"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
                >
                  {LABELS.productRange} <span className="text-[#b42318]">*</span>
                </label>
                <select
                  id="f-productRange"
                  value={values.productRange}
                  onChange={handleChange('productRange')}
                  onBlur={handleBlur('productRange')}
                  aria-invalid={Boolean(errors.productRange)}
                  className={inputClass(Boolean(errors.productRange))}
                >
                  <option value="">Select business vertical…</option>
                  {VERTICALS.map((v) => (
                    <option key={v.id} value={v.slug}>
                      {v.name}
                      {v.availability === 'enquiry' ? ' (On enquiry)' : ''}
                    </option>
                  ))}
                </select>
                {errors.productRange && (
                  <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.productRange}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="f-product"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
                >
                  {LABELS.product}
                </label>
                <select
                  id="f-product"
                  value={values.product}
                  onChange={handleChange('product')}
                  onBlur={handleBlur('product')}
                  className={inputClass(Boolean(errors.product))}
                >
                  <option value="">
                    {rangeProducts.length ? 'Any / specify in notes below' : 'Specify in notes below'}
                  </option>
                  {rangeProducts.map((p) => (
                    <option key={p.id} value={p.slug}>
                      {p.code ? `${p.code} — ` : ''}
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="f-quantity"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
                >
                  {LABELS.quantity} <span className="text-[#b42318]">*</span>
                </label>
                <input
                  id="f-quantity"
                  type="text"
                  placeholder="e.g. 200 MT / 4 × 40ft FCL"
                  value={values.quantity}
                  onChange={handleChange('quantity')}
                  onBlur={handleBlur('quantity')}
                  aria-invalid={Boolean(errors.quantity)}
                  className={inputClass(Boolean(errors.quantity))}
                />
                {errors.quantity && (
                  <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.quantity}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="f-deliveryLocation"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
                >
                  {LABELS.deliveryLocation} <span className="text-[#b42318]">*</span>
                </label>
                <input
                  id="f-deliveryLocation"
                  type="text"
                  placeholder="e.g. Nhava Sheva, Chittagong, Port Klang"
                  value={values.deliveryLocation}
                  onChange={handleChange('deliveryLocation')}
                  onBlur={handleBlur('deliveryLocation')}
                  aria-invalid={Boolean(errors.deliveryLocation)}
                  className={inputClass(Boolean(errors.deliveryLocation))}
                />
                {errors.deliveryLocation && (
                  <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.deliveryLocation}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="f-timeline"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
                >
                  {LABELS.timeline}
                </label>
                <select
                  id="f-timeline"
                  value={values.timeline}
                  onChange={handleChange('timeline')}
                  className={inputClass(false)}
                >
                  <option value="">Select shipment window…</option>
                  {RFQ_TIMELINES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="f-incoterm"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
                >
                  {LABELS.incoterm}
                </label>
                <select
                  id="f-incoterm"
                  value={values.incoterm}
                  onChange={handleChange('incoterm')}
                  className={inputClass(false)}
                >
                  <option value="">Select Incoterm…</option>
                  {INCOTERMS.map((term) => (
                    <option key={term} value={term}>
                      {term}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>
        )}

        {/* Contact Details */}
        <fieldset className="space-y-4 rounded-[4px] border border-[#e6eaef] bg-white p-5 md:p-6">
          <legend className="px-1.5 font-[family-name:var(--font-head)] text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0d2238]">
            {isRfq ? '2 · Company & Contact Details' : 'Your Contact Details'}
          </legend>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="f-name"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
              >
                {LABELS.name} <span className="text-[#b42318]">*</span>
              </label>
              <input
                id="f-name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                aria-invalid={Boolean(errors.name)}
                className={inputClass(Boolean(errors.name))}
              />
              {errors.name && <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.name}</p>}
            </div>

            <div>
              <label
                htmlFor="f-company"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
              >
                {LABELS.company} {isRfq && <span className="text-[#b42318]">*</span>}
              </label>
              <input
                id="f-company"
                type="text"
                autoComplete="organization"
                value={values.company}
                onChange={handleChange('company')}
                onBlur={handleBlur('company')}
                aria-invalid={Boolean(errors.company)}
                className={inputClass(Boolean(errors.company))}
              />
              {errors.company && (
                <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.company}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="f-email"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
              >
                {LABELS.email} <span className="text-[#b42318]">*</span>
              </label>
              <input
                id="f-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                aria-invalid={Boolean(errors.email)}
                className={inputClass(Boolean(errors.email))}
              />
              {errors.email && <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.email}</p>}
            </div>

            <div>
              <label
                htmlFor="f-phone"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
              >
                {LABELS.phone} {isCallback && <span className="text-[#b42318]">*</span>}
              </label>
              <input
                id="f-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+65 ..."
                value={values.phone}
                onChange={handleChange('phone')}
                onBlur={handleBlur('phone')}
                aria-invalid={Boolean(errors.phone)}
                className={inputClass(Boolean(errors.phone))}
              />
              {errors.phone && <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.phone}</p>}
            </div>

            {(isRfq || mode === 'contact') && (
              <div className="sm:col-span-2">
                <label
                  htmlFor="f-country"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
                >
                  {LABELS.country} {isRfq && <span className="text-[#b42318]">*</span>}
                </label>
                <input
                  id="f-country"
                  type="text"
                  autoComplete="country-name"
                  value={values.country}
                  onChange={handleChange('country')}
                  onBlur={handleBlur('country')}
                  aria-invalid={Boolean(errors.country)}
                  className={inputClass(Boolean(errors.country))}
                />
                {errors.country && (
                  <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.country}</p>
                )}
              </div>
            )}

            <div className="sm:col-span-2">
              <label
                htmlFor="f-message"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#171b22]"
              >
                {isCallback ? 'Preferred callback time & topic' : LABELS.message}{' '}
                {!isCallback && !isRfq && <span className="text-[#b42318]">*</span>}
              </label>
              <textarea
                id="f-message"
                rows={4}
                value={values.message}
                onChange={handleChange('message')}
                onBlur={handleBlur('message')}
                aria-invalid={Boolean(errors.message)}
                placeholder={
                  isCallback
                    ? 'Let us know your preferred time window and product focus.'
                    : 'Share grade tolerances, packing requirements (jumbo bags, pallets, drums), or documentation notes.'
                }
                className={inputClass(Boolean(errors.message))}
              />
              {errors.message && (
                <p className="mt-1 text-[12.5px] text-[#b42318]">{errors.message}</p>
              )}
            </div>
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="btn btn--primary min-w-[220px]"
          >
            {submitting
              ? 'Validating…'
              : isCallback
                ? 'Validate Callback Request (Demo)'
                : isRfq
                  ? 'Review Quote Request (Demo)'
                  : 'Validate Message (Demo)'}
            <ArrowRight size={16} />
          </button>
          <p className="text-[12.5px] text-[#5c6672]">
            Fields marked <span className="text-[#b42318]">*</span> are required.
          </p>
        </div>
      </form>
    </div>
  );
}
