/**
 * Strips ASCII control characters and enforces a safe maximum character length
 * on user-supplied text fields.
 */
export function sanitizeTextInput(value: string, maxLength = 500): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLength);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  const normalized = email.trim();
  return normalized.length <= 254 && EMAIL_REGEX.test(normalized);
}

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!/^[+\d\s().-]{7,24}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}
