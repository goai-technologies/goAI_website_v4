import { useState, type FormEvent } from "react";
import { ChevronRight } from "lucide-react";
import { PodBody, PodCard, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { PILOT_ROLES, PILOT_STEPS, PILOT_TEAM_SIZES } from "../../data/homepageV2";
import { HAIRLINE, POD, ctaGradient } from "../../lib/podTheme";

const PILOT_EMAIL = "ds@goai.solutions";

// backgroundColor (not the `background` shorthand) so the stylesheet's
// select-chevron background-image survives.
const fieldStyle = {
  backgroundColor: "rgba(6, 11, 20, 0.6)",
  border: `1px solid ${HAIRLINE}`,
  color: POD.fg,
} as const;

const FIELD_CLASS =
  "w-full rounded-xl px-4 py-3 outline-none transition-colors duration-200 focus:border-[#7DC4F0]";

export function PodPilot() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "");

    const subject = encodeURIComponent("Pilot Sprint Request");
    const body = encodeURIComponent(
      `Pilot Sprint Request\n\nName: ${value("firstName")} ${value("lastName")}\nEmail: ${value("email")}\nCompany: ${value("company")}\nRole: ${value("role")}\nTeam size: ${value("teamSize")}`,
    );

    window.location.href = `mailto:${PILOT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <PodSection id="pilot">
      <PodSectionHeader
        eyebrow="Start a pilot"
        title={
          <>
            One sprint. Two weeks.
            <br />
            <span style={{ WebkitTextFillColor: POD.sky, color: POD.sky }}>
              The report you take upstairs.
            </span>
          </>
        }
        body="We don't ask you to commit to a platform rollout. Give us one backlog. Two weeks later, you have concrete numbers on time saved, capacity freed, and AI ROI — or we haven't done our job."
        align="center"
      />

      <FadeIn delay={0.1} y={30}>
        <div
          className="mt-12 grid gap-10 rounded-3xl p-7 sm:p-10 lg:grid-cols-2 lg:gap-12"
          style={{
            background: "linear-gradient(135deg, rgba(54, 95, 154, 0.18), rgba(247, 209, 7, 0.05))",
            border: `1px solid ${POD.blue}`,
          }}
        >
          <div>
            <h3
              className="font-bold"
              style={{
                color: POD.skyPale,
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              How the
              <br />
              pilot works
            </h3>
            <div className="mt-4">
              <PodBody>
                A structured two-week engagement designed to generate real delivery data — not a
                generic POC.
              </PodBody>
            </div>

            <ol className="mt-8">
              {PILOT_STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-4 py-4"
                  style={{
                    borderBottom:
                      i === PILOT_STEPS.length - 1 ? "none" : `1px solid ${HAIRLINE}`,
                  }}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    style={{
                      color: POD.sky,
                      background: "rgba(54, 95, 154, 0.35)",
                      border: `1px solid ${POD.sky}66`,
                    }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold" style={{ color: POD.fg }}>
                      {step.title}
                    </p>
                    <div className="mt-1">
                      <PodBody>{step.body}</PodBody>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <PodCard className="p-7 sm:p-8" style={{ background: "rgba(6, 11, 20, 0.65)" }}>
            {submitted ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <p
                  className="font-bold"
                  style={{
                    color: POD.skyPale,
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                  }}
                >
                  Request sent!
                </p>
                <div className="mt-3">
                  <PodBody>
                    Your email client should open with your pilot request. We&apos;ll reach out
                    within one business day. Or email us at{" "}
                    <a href={`mailto:${PILOT_EMAIL}`} style={{ color: POD.sky, fontWeight: 600 }}>
                      {PILOT_EMAIL}
                    </a>
                    .
                  </PodBody>
                </div>
              </div>
            ) : (
              <>
                <h4
                  className="font-bold"
                  style={{ color: POD.skyPale, fontFamily: "var(--font-heading)", fontSize: "1.15rem" }}
                >
                  Request free pilot
                </h4>
                <div className="mt-2">
                  <PodBody>
                    We&apos;ll reach out within one business day to schedule a 30-minute scoping call.
                  </PodBody>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pod-pilot-first-name" className="sr-only">
                        First name
                      </label>
                      <input
                        id="pod-pilot-first-name"
                        name="firstName"
                        required
                        type="text"
                        placeholder="First name"
                        className={FIELD_CLASS}
                        style={fieldStyle}
                      />
                    </div>
                    <div>
                      <label htmlFor="pod-pilot-last-name" className="sr-only">
                        Last name
                      </label>
                      <input
                        id="pod-pilot-last-name"
                        name="lastName"
                        required
                        type="text"
                        placeholder="Last name"
                        className={FIELD_CLASS}
                        style={fieldStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pod-pilot-email" className="sr-only">
                      Work email
                    </label>
                    <input
                      id="pod-pilot-email"
                      name="email"
                      required
                      type="email"
                      placeholder="Work email"
                      className={FIELD_CLASS}
                      style={fieldStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="pod-pilot-company" className="sr-only">
                      Company
                    </label>
                    <input
                      id="pod-pilot-company"
                      name="company"
                      type="text"
                      placeholder="Company"
                      className={FIELD_CLASS}
                      style={fieldStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="pod-pilot-role" className="sr-only">
                      Your role
                    </label>
                    <select
                      id="pod-pilot-role"
                      name="role"
                      required
                      defaultValue=""
                      className={FIELD_CLASS}
                      style={fieldStyle}
                    >
                      <option value="" disabled>
                        Your role
                      </option>
                      {PILOT_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pod-pilot-team-size" className="sr-only">
                      Team size
                    </label>
                    <select
                      id="pod-pilot-team-size"
                      name="teamSize"
                      required
                      defaultValue=""
                      className={FIELD_CLASS}
                      style={fieldStyle}
                    >
                      <option value="" disabled>
                        Team size
                      </option>
                      {PILOT_TEAM_SIZES.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white"
                    style={{
                      background: ctaGradient,
                      border: "none",
                      cursor: "pointer",
                      boxShadow: `4px 4px 12px ${POD.blueMid} inset`,
                    }}
                  >
                    Request free pilot
                    <ChevronRight size={18} />
                  </button>
                </form>
              </>
            )}
          </PodCard>
        </div>
      </FadeIn>
    </PodSection>
  );
}
