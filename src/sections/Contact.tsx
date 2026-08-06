import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { BRAND } from "../data/content";
import { LinkedInIcon, XIcon } from "../components/SocialIcons";
import { ScrollReveal } from "../components/ScrollReveal";
import {
  submitContactRequest,
  validateContactForm,
  type ContactFieldErrors,
  type ContactFormFields,
} from "../lib/contactForm";

const FIELD_CLASS =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100";

const ERROR_CLASS = "mt-1 text-xs text-red-600 dark:text-red-400";

type FormStatus = "idle" | "submitting" | "success" | "error";

const EMPTY: ContactFormFields = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  message: "",
};

export function Contact() {
  const [fields, setFields] = useState<ContactFormFields>(EMPTY);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const update =
    (key: keyof ContactFormFields) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFields((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const errors = validateContactForm(fields);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError(null);
      return;
    }

    setFieldErrors({});
    setFormError(null);
    setStatus("submitting");

    try {
      await submitContactRequest(fields);
      setStatus("success");
      setFields(EMPTY);
    } catch {
      setStatus("error");
      setFormError("We couldn't send your message. Please try again.");
    }
  };

  return (
    <section id="contact" className="section-padding scroll-mt-28">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Contact
          </p>
          <h2 className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl">
            Let&apos;s explore what&apos;s possible
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <ScrollReveal animation="slide">
            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-xl font-bold text-secondary">
                  Get in touch
                </h3>
                <p className="mt-3 text-gray-600 dark:text-gray-300">
                  Whether you&apos;re exploring AI transformation or ready to
                  deploy APDM at scale, we&apos;d love to hear from you.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-3 text-gray-700 transition hover:text-primary dark:text-gray-300 dark:hover:text-accent"
                >
                  <Mail className="text-primary" size={20} />
                  {BRAND.email}
                </a>
                <a
                  href={`mailto:${BRAND.enterpriseEmail}`}
                  className="flex items-center gap-3 text-gray-700 transition hover:text-primary dark:text-gray-300 dark:hover:text-accent"
                >
                  <Mail className="text-primary" size={20} />
                  {BRAND.enterpriseEmail}
                </a>
              </div>

              <div className="flex gap-4">
                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-primary hover:bg-primary/5 hover:text-primary dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary dark:hover:bg-primary/10 dark:hover:text-primary"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon size={20} />
                </a>
                <a
                  href={BRAND.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-primary hover:bg-primary/5 hover:text-primary dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary dark:hover:bg-primary/10 dark:hover:text-primary"
                  aria-label="X (Twitter)"
                >
                  <XIcon size={20} />
                </a>
              </div>

              <div>
                <h4 className="text-sm font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
                  Global Presence
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BRAND.locations.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            {status === "success" ? (
              <div
                data-testid="contact-success"
                className="flex h-full items-center justify-center rounded-3xl border border-green-200 bg-green-50 p-12 text-center dark:border-green-800 dark:bg-green-900/20"
              >
                <div>
                  <p className="font-heading text-2xl font-bold text-green-800 dark:text-green-300">
                    Thank you!
                  </p>
                  <p className="mt-3 text-green-700 dark:text-green-400">
                    We&apos;ll be in touch shortly. For immediate inquiries,
                    email us at {BRAND.email}.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                data-testid="contact-form"
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      First Name
                    </label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      required
                      type="text"
                      value={fields.firstName}
                      onChange={update("firstName")}
                      className={FIELD_CLASS}
                      aria-describedby={
                        fieldErrors.firstName ? "contact-first-name-error" : undefined
                      }
                    />
                    {fieldErrors.firstName && (
                      <p id="contact-first-name-error" className={ERROR_CLASS}>
                        {fieldErrors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Last Name
                    </label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      required
                      type="text"
                      value={fields.lastName}
                      onChange={update("lastName")}
                      className={FIELD_CLASS}
                      aria-describedby={
                        fieldErrors.lastName ? "contact-last-name-error" : undefined
                      }
                    />
                    {fieldErrors.lastName && (
                      <p id="contact-last-name-error" className={ERROR_CLASS}>
                        {fieldErrors.lastName}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    required
                    type="email"
                    value={fields.email}
                    onChange={update("email")}
                    className={FIELD_CLASS}
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className={ERROR_CLASS}>
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="contact-company"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    value={fields.company}
                    onChange={update("company")}
                    className={FIELD_CLASS}
                  />
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={fields.message}
                    onChange={update("message")}
                    className={`${FIELD_CLASS} resize-none`}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" className={ERROR_CLASS}>
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {formError && (
                  <p className="mt-4 text-sm text-red-600 dark:text-red-400" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-semibold text-white transition hover:bg-primary/90 disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                  {status !== "submitting" && <Send size={18} />}
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
