import { useState, type FormEvent } from "react";
import { ChevronRight } from "lucide-react";
import { BRAND } from "../../data/content";
import { PILOT_ROLES, PILOT_STEPS, PILOT_TEAM_SIZES } from "../../data/homepageV2";
import { ScrollReveal } from "../../components/ScrollReveal";

const PILOT_EMAIL = "ds@goai.solutions";

export function StartPilotV2() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") ?? "");
    const lastName = String(data.get("lastName") ?? "");
    const email = String(data.get("email") ?? "");
    const company = String(data.get("company") ?? "");
    const role = String(data.get("role") ?? "");
    const teamSize = String(data.get("teamSize") ?? "");

    const subject = encodeURIComponent("Pilot Sprint Request");
    const body = encodeURIComponent(
      `Pilot Sprint Request\n\nName: ${firstName} ${lastName}\nEmail: ${email}\nCompany: ${company}\nRole: ${role}\nTeam size: ${teamSize}`,
    );

    window.location.href = `mailto:${PILOT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="pilot" className="section-padding">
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
              {submitted ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <p className="font-heading text-2xl font-bold text-secondary dark:text-gray-100">
                    Request sent!
                  </p>
                  <p className="mt-3 text-gray-600 dark:text-gray-300">
                    Your email client should open with your pilot request. We&apos;ll reach out
                    within one business day. Or email us at{" "}
                    <a
                      href={`mailto:${PILOT_EMAIL}`}
                      className="font-semibold text-primary hover:text-accent"
                    >
                      {PILOT_EMAIL}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <>
                  <h4 className="font-heading text-lg font-bold text-secondary dark:text-gray-100">
                    Request a Pilot Sprint
                  </h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    We&apos;ll reach out within one business day to schedule a 30-minute scoping
                    call.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="pilot-first-name" className="sr-only">First name</label>
                        <input
                          id="pilot-first-name"
                          name="firstName"
                          required
                          type="text"
                          placeholder="First name"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                        />
                      </div>
                      <div>
                        <label htmlFor="pilot-last-name" className="sr-only">Last name</label>
                        <input
                          id="pilot-last-name"
                          name="lastName"
                          required
                          type="text"
                          placeholder="Last name"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="pilot-email" className="sr-only">Work email</label>
                      <input
                        id="pilot-email"
                        name="email"
                        required
                        type="email"
                        placeholder="Work email"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                      />
                    </div>
                    <div>
                      <label htmlFor="pilot-company" className="sr-only">Company</label>
                      <input
                        id="pilot-company"
                        name="company"
                        type="text"
                        placeholder="Company"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                      />
                    </div>
                    <div>
                      <label htmlFor="pilot-role" className="sr-only">Your role</label>
                      <select
                        id="pilot-role"
                        name="role"
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-600 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300"
                      >
                        <option value="" disabled>Your role</option>
                        {PILOT_ROLES.map((role) => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="pilot-team-size" className="sr-only">Team size</label>
                      <select
                        id="pilot-team-size"
                        name="teamSize"
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-600 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300"
                      >
                        <option value="" disabled>Team size</option>
                        {PILOT_TEAM_SIZES.map((size) => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-semibold text-white transition hover:bg-primary/90"
                    >
                      Request Pilot Sprint
                      <ChevronRight size={18} />
                    </button>
                    <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                      Or email us directly:{" "}
                      <a
                        href={`mailto:${PILOT_EMAIL}`}
                        className="font-semibold text-primary hover:text-accent"
                      >
                        {PILOT_EMAIL}
                      </a>
                      {" · "}
                      <a
                        href={`mailto:${BRAND.enterpriseEmail}`}
                        className="font-semibold text-primary hover:text-accent"
                      >
                        {BRAND.enterpriseEmail}
                      </a>
                    </p>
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
