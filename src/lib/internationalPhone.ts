/**
 * Guest phone numbers must be in international format: a "+" and the country
 * code, then the number (e.g. +27 82 123 4567). Channels and payment
 * providers reject local numbers such as 082 123 4567.
 */
export const INTERNATIONAL_PHONE_HINT =
  "Include your country code, starting with + (e.g. +27 82 123 4567).";

/** Returns a guest-facing error, or null when the number is valid. */
export function internationalPhoneError(raw: string): string | null {
  const value = (raw ?? "").trim();
  if (!value) return "Phone number is required";
  if (/[^0-9+\s\-().]/.test(value)) return "Use only numbers, spaces and a leading +";
  if (!value.startsWith("+")) {
    return "Start with + and your country code, e.g. +27 82 123 4567";
  }
  if (value.indexOf("+", 1) !== -1) return "Only one + at the start, please";
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("0")) return "Country codes never start with 0, e.g. +27 not +027";
  if (digits.length < 8) return "That number looks too short — include the full number after the country code";
  if (digits.length > 15) return "That number looks too long — international numbers have at most 15 digits";
  return null;
}

export const isValidInternationalPhone = (raw: string): boolean =>
  internationalPhoneError(raw) === null;
