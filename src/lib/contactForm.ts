export const CONTACT_FORM_ENDPOINT =
  import.meta.env.VITE_CONTACT_API_URL ?? "/api/contact";

export type ContactFormFields = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  message: string;
};

export type ContactFieldErrors = Partial<Record<keyof ContactFormFields, string>>;

type SubmitResponse = {
  success?: boolean;
  message?: string;
  error?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(fields: ContactFormFields): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (!fields.firstName.trim()) {
    errors.firstName = "First name is required.";
  }

  if (!fields.lastName.trim()) {
    errors.lastName = "Last name is required.";
  }

  if (!fields.email.trim()) {
    errors.email = "Work email is required.";
  } else if (!EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = "Enter a valid work email address.";
  }

  if (!fields.message.trim()) {
    errors.message = "Message is required.";
  }

  return errors;
}

export async function submitContactRequest(fields: ContactFormFields): Promise<void> {
  const response = await fetch(CONTACT_FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });

  const payload = (await response.json().catch(() => null)) as SubmitResponse | null;

  if (!response.ok || !payload?.success) {
    throw new Error(
      payload?.message ??
        payload?.error ??
        "We couldn't send your message. Please try again.",
    );
  }
}
