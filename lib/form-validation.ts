export type FormErrors = Record<string, string>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d().\s-]+$/;

export function validateForm(form: HTMLFormElement, requiredFields: Record<string, string>): FormErrors {
  const values = new FormData(form);
  const errors: FormErrors = {};

  for (const [name, label] of Object.entries(requiredFields)) {
    if (!String(values.get(name) ?? "").trim()) errors[name] = `${label} is required.`;
  }

  const email = String(values.get("email") ?? "").trim();
  if (email && !emailPattern.test(email)) errors.email = "Enter a valid email address.";

  const phone = String(values.get("phone") ?? "").trim();
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (!phonePattern.test(phone) || digits.length < 7 || digits.length > 15) errors.phone = "Enter a valid phone number with 7 to 15 digits.";
  }
  return errors;
}
