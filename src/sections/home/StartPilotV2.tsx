import { useState, type FormEvent } from "react";
import { ChevronRight } from "lucide-react";
import { PILOT_ROLES, PILOT_STEPS, PILOT_TEAM_SIZES } from "../../data/homepageV2";
import { ScrollReveal } from "../../components/ScrollReveal";
import {
  submitPilotRequest,
  validatePilotForm,
  type PilotFieldErrors,
  type PilotFormFields,
} from "../../lib/pilotForm";

const FIELD_CLASS =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100";

const SELECT_CLASS =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-600 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300";

const ERROR_CLASS = "mt-1 text-xs text-red-600 dark:text-red-400";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function StartPilotV2() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<PilotFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = new FormData(form);

    const fields: PilotFormFields = {
      firstName: String(data.get("firstName") ?? ""),
      lastName: String(data.get("lastName") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      role: String(data.get("role") ?? ""),
      teamSize: String(data.get("teamSize") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };

    const errors = validatePilotForm(fields);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError(null);
      return;
    }

    setFieldErrors({});
    setFormError(null);
    setStatus("submitting");

    try {
      await submitPilotRequest(fields);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setFormError("We couldn't send your request. Please try again.");
    }
  };

  return (
    <section id="pilot" className="section-padding scroll-mt-28">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Start a Pilot
          </p>
          <h2 className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl">
            One sprint. Two weeks.
            <br />
            <span className="text-primary dark:text-accent">The report you take upstairs.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            We don&apos;t ask you to commit to a platform rollout. Give us one backlog. Two weeks
            later, you have concrete numbers on time saved, capacity freed, and AI ROI — or we
            haven&apos;t done our job.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 grid gap-10 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/8 to-accent/5 p-8 lg:grid-cols-2 lg:gap-12 lg:p-12 dark:from-primary/10 dark:to-accent/5">
            <div>
              <h3 className="font-heading text-3xl font-bold text-secondary md:text-4xl">
                How the
                <br />
                pilot works
              </h3>
              <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
                A structured two-week engagement designed to generate real delivery data — not a
                generic POC.
              </p>
              <ol className="mt-8 space-y-0">
                {PILOT_STEPS.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-4 border-b border-gray-200/60 py-4 last:border-0 dark:border-gray-700/60"
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-xs font-bold text-primary"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-secondary dark:text-gray-100">
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
              {status === "success" ? (
                <div
                  data-testid="pilot-success"
                  className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <p className="font-heading text-2xl font-bold text-secondary dark:text-gray-100">
                    Thank you. Your free pilot request has been sent successfully.
                  </p>
                  <p className="mt-3 text-gray-600 dark:text-gray-300">
                    We&apos;ll reach out within one business day to schedule a 30-minute scoping
                    call.
                  </p>
                </div>
              ) : (
                <>
                  <h4 className="font-heading text-lg font-bold text-secondary dark:text-gray-100">
                    Request free pilot
                  </h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    We&apos;ll reach out within one business day to schedule a 30-minute scoping
                    call.
                  </p>
                  <form
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-3"
                    noValidate
                    data-testid="pilot-form"
                  >
                    <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
                      <label htmlFor="pilot-website">Website</label>
                      <input
                        id="pilot-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="pilot-first-name" className="sr-only">First name</label>
                        <input
                          id="pilot-first-name"
                          name="firstName"
                          type="text"
                          placeholder="First name"
                          className={FIELD_CLASS}
                          aria-invalid={fieldErrors.firstName ? true : undefined}
                          aria-describedby={
                            fieldErrors.firstName ? "pilot-first-name-error" : undefined
                          }
                        />
                        {fieldErrors.firstName && (
                          <p id="pilot-first-name-error" className={ERROR_CLASS}>
                            {fieldErrors.firstName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="pilot-last-name" className="sr-only">Last name</label>
                        <input
                          id="pilot-last-name"
                          name="lastName"
                          type="text"
                          placeholder="Last name"
                          className={FIELD_CLASS}
                          aria-invalid={fieldErrors.lastName ? true : undefined}
                          aria-describedby={
                            fieldErrors.lastName ? "pilot-last-name-error" : undefined
                          }
                        />
                        {fieldErrors.lastName && (
                          <p id="pilot-last-name-error" className={ERROR_CLASS}>
                            {fieldErrors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="pilot-email" className="sr-only">Work email</label>
                      <input
                        id="pilot-email"
                        name="email"
                        type="email"
                        placeholder="Work email"
                        className={FIELD_CLASS}
                        aria-invalid={fieldErrors.email ? true : undefined}
                        aria-describedby={fieldErrors.email ? "pilot-email-error" : undefined}
                      />
                      {fieldErrors.email && (
                        <p id="pilot-email-error" className={ERROR_CLASS}>
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="pilot-company" className="sr-only">Company</label>
                      <input
                        id="pilot-company"
                        name="company"
                        type="text"
                        placeholder="Company"
                        className={FIELD_CLASS}
                        aria-invalid={fieldErrors.company ? true : undefined}
                        aria-describedby={fieldErrors.company ? "pilot-company-error" : undefined}
                      />
                      {fieldErrors.company && (
                        <p id="pilot-company-error" className={ERROR_CLASS}>
                          {fieldErrors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="pilot-role" className="sr-only">Your role</label>
                      <select
                        id="pilot-role"
                        name="role"
                        defaultValue=""
                        className={SELECT_CLASS}
                        aria-invalid={fieldErrors.role ? true : undefined}
                        aria-describedby={fieldErrors.role ? "pilot-role-error" : undefined}
                      >
                        <option value="" disabled>Your role</option>
                        {PILOT_ROLES.map((role) => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </select>
                      {fieldErrors.role && (
                        <p id="pilot-role-error" className={ERROR_CLASS}>
                          {fieldErrors.role}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="pilot-team-size" className="sr-only">Team size</label>
                      <select
                        id="pilot-team-size"
                        name="teamSize"
                        defaultValue=""
                        className={SELECT_CLASS}
                        aria-invalid={fieldErrors.teamSize ? true : undefined}
                        aria-describedby={
                          fieldErrors.teamSize ? "pilot-team-size-error" : undefined
                        }
                      >
                        <option value="" disabled>Team size</option>
                        {PILOT_TEAM_SIZES.map((size) => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                      {fieldErrors.teamSize && (
                        <p id="pilot-team-size-error" className={ERROR_CLASS}>
                          {fieldErrors.teamSize}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="pilot-message"
                        className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="pilot-message"
                        name="message"
                        rows={4}
                        placeholder="Tell us briefly about your requirement"
                        className={`${FIELD_CLASS} resize-none`}
                        aria-invalid={fieldErrors.message ? true : undefined}
                        aria-describedby={fieldErrors.message ? "pilot-message-error" : undefined}
                      />
                      {fieldErrors.message && (
                        <p id="pilot-message-error" className={ERROR_CLASS}>
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {formError && (
                      <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "submitting" ? "Sending..." : "Request free pilot"}
                      {status !== "submitting" && <ChevronRight size={18} />}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
