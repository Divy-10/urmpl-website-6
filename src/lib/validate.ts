export interface Rule {
  label: string;
  required?: boolean;
  requiredMessage?: string;
  email?: boolean;
  phone?: boolean;
  minLength?: number;
  maxLength?: number;
  oneOf?: readonly string[];
  requiredWhen?: (values: Record<string, string>) => boolean;
}

export type Rules<K extends string> = Record<K, Rule>;
export type Errors<K extends string> = Partial<Record<K, string>>;

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;
const PHONE_CHARS = /^\+?[0-9\s().\-/]+((x|ext\.?)\s?[0-9]{1,6})?$/i;

export function isEmail(value: string) {
  return EMAIL.test(value.trim());
}

export function isPhone(value: string) {
  const v = value.trim();
  const digits = v.replace(/\D/g, '').length;
  return PHONE_CHARS.test(v) && digits >= 6 && digits <= 17;
}

export function validateField(value: string, rule: Rule, values: Record<string, string> = {}): string | undefined {
  const v = value.trim();
  const required = rule.required || (rule.requiredWhen ? rule.requiredWhen(values) : false);
  if (!v) return required ? (rule.requiredMessage ?? `Enter ${article(rule.label)}${rule.label.toLowerCase()}.`) : undefined;
  if (rule.email && !isEmail(v)) return 'Enter an email address in the format name@company.com.';
  if (rule.phone && !isPhone(v)) return 'Enter a phone number using digits, spaces and an optional + country code.';
  if (rule.minLength && v.length < rule.minLength) return `${rule.label} must be at least ${rule.minLength} characters.`;
  if (rule.maxLength && v.length > rule.maxLength) return `${rule.label} must be ${rule.maxLength} characters or fewer.`;
  if (rule.oneOf && !rule.oneOf.includes(v)) return `Choose ${article(rule.label)}${rule.label.toLowerCase()} from the list.`;
  return undefined;
}

export function validate<K extends string>(values: Record<K, string>, rules: Rules<K>): Errors<K> {
  const errors: Errors<K> = {};
  (Object.keys(rules) as K[]).forEach((key) => {
    const msg = validateField(values[key] ?? '', rules[key], values);
    if (msg) errors[key] = msg;
  });
  return errors;
}

function article(label: string) {
  return /^[aeiou]/i.test(label) ? 'an ' : 'a ';
}
