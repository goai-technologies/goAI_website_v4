export const PILOT_FORM_ENDPOINT =
  import.meta.env.VITE_PILOT_API_URL ?? "/api/pilot-request";

export type PilotFormFields = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  role: string;
  teamSize: string;
  message: string;
  website?: string;
};

export type PilotFieldErrors = Partial<Record<keyof PilotFormFields, string>>;

type SubmitResponse = {
  success?: boolean;
  message?: string;
  error?: string;
  mocked?: boolean;
  emailSent?: boolean;
  supabaseEntryAdded?: boolean;
  emailStatus?: string;
  supabaseStatus?: string;
  submissionId?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePilotForm(fields: PilotFormFields): PilotFieldErrors {
  const errors: PilotFieldErrors = {};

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

  if (!fields.company.trim()) {
    errors.company = "Company is required.";
  }

  if (!fields.role.trim()) {
    errors.role = "Select your role.";
  }

  if (!fields.teamSize.trim()) {
    errors.teamSize = "Select your team size.";
  }

  if (!fields.message.trim()) {
    errors.message = "Message is required.";
  }

  return errors;
}

export async function submitPilotRequest(fields: PilotFormFields): Promise<SubmitResponse> {
  const response = await fetch(PILOT_FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });

  const payload = (await response.json().catch(() => null)) as SubmitResponse | null;

  if (!response.ok || !payload?.success) {
    throw new Error(
      payload?.message ??
        payload?.error ??
        "We couldn't send your request. Please try again.",
    );
  }

  if (!payload.emailSent || !payload.supabaseEntryAdded) {
    throw new Error(
      [
        payload.emailStatus ?? "Email not confirmed",
        payload.supabaseStatus ?? "Supabase entry not confirmed",
      ].join(" · "),
    );
  }

  return payload;
}
