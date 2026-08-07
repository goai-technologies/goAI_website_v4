import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = {
  formType: "pilot";
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  message: string;
  role?: string;
  teamSize?: string;
  website?: string;
};

function escapeHtml(input: string) {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function requireTrimmed(value: unknown, label: string) {
  if (typeof value !== "string" || !value.trim()) return `${label} is required.`;
  return null;
}

function validate(payload: Payload) {
  const checks = [
    requireTrimmed(payload.firstName, "First name"),
    requireTrimmed(payload.lastName, "Last name"),
    requireTrimmed(payload.email, "Email"),
    requireTrimmed(payload.message, "Message"),
    requireTrimmed(payload.company, "Company"),
    requireTrimmed(payload.role, "Role"),
    requireTrimmed(payload.teamSize, "Team size"),
  ];
  for (const err of checks) {
    if (err) return err;
  }
  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    return "Enter a valid email address.";
  }
  return null;
}

async function insertSubmission(payload: Payload) {
  const url = process.env.SUPABASE_URL || "";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!url || !key) {
    throw new Error("Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).");
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase
    .from("contact_submissions")
    .insert({
      form_type: payload.formType,
      first_name: payload.firstName.trim(),
      last_name: payload.lastName.trim(),
      email: payload.email.trim(),
      company: payload.company?.trim() || null,
      message: payload.message.trim(),
      role: payload.role?.trim() || null,
      team_size: payload.teamSize?.trim() || null,
      website: payload.website?.trim() || null,
    })
    .select("id")
    .single();

  if (error) throw new Error(error.message || "Failed to store submission.");
  return data?.id as string | undefined;
}

async function sendEmail(payload: Payload) {
  const user = process.env.EMAIL_USER || "";
  const pass = process.env.EMAIL_PASSWORD || "";
  const fromEmail = process.env.EMAIL_FROM || user;
  const toEmail = process.env.EMAIL_TO || "info@goai.solutions";
  if (!user || !pass || !fromEmail) {
    throw new Error("Email is not configured (EMAIL_USER / EMAIL_PASSWORD / EMAIL_FROM).");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: { user, pass },
  });

  const rows: Array<[string, string]> = [
    ["Type", payload.formType],
    ["Name", `${payload.firstName.trim()} ${payload.lastName.trim()}`],
    ["Email", payload.email.trim()],
    ["Company", payload.company?.trim() || "N/A"],
  ];
  if (payload.role?.trim()) rows.push(["Role", payload.role.trim()]);
  if (payload.teamSize?.trim()) rows.push(["Team size", payload.teamSize.trim()]);
  if (payload.website?.trim()) rows.push(["Website", payload.website.trim()]);
  rows.push(["Message", payload.message.trim()]);

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">${escapeHtml(k)}</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(v).replace(/\n/g, "<br/>")}</td></tr>`,
    )
    .join("");

  await transporter.sendMail({
    from: `"goAI Website" <${fromEmail}>`,
    to: toEmail,
    replyTo: payload.email.trim(),
    subject: `New Pilot request: ${payload.firstName.trim()} ${payload.lastName.trim()}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<h2>New Pilot request</h2><table style="border-collapse:collapse;width:100%;max-width:600px;">${htmlRows}</table>`,
  });
}

function toBody(result: {
  ok: boolean;
  error?: string;
  mocked?: boolean;
  emailSent: boolean;
  supabaseEntryAdded: boolean;
  emailStatus: string;
  supabaseStatus: string;
  submissionId?: string;
}) {
  if (!result.ok) {
    return {
      success: false,
      error: result.error,
      message: result.error,
      emailSent: result.emailSent,
      supabaseEntryAdded: result.supabaseEntryAdded,
      emailStatus: result.emailStatus,
      supabaseStatus: result.supabaseStatus,
    };
  }
  return {
    success: true,
    message: "Pilot request sent successfully.",
    mocked: result.mocked ?? false,
    emailSent: result.emailSent,
    supabaseEntryAdded: result.supabaseEntryAdded,
    emailStatus: result.emailStatus,
    supabaseStatus: result.supabaseStatus,
    submissionId: result.submissionId,
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
      res.status(200).end();
      return;
    }

    if (req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed" });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const payload: Payload = {
      formType: "pilot",
      firstName: String(body.firstName ?? ""),
      lastName: String(body.lastName ?? ""),
      email: String(body.email ?? ""),
      company: String(body.company ?? ""),
      message: String(body.message ?? ""),
      role: String(body.role ?? ""),
      teamSize: String(body.teamSize ?? ""),
      website: body.website ? String(body.website) : undefined,
    };

    const validationError = validate(payload);
    if (validationError) {
      res.status(400).json(
        toBody({
          ok: false,
          error: validationError,
          emailSent: false,
          supabaseEntryAdded: false,
          emailStatus: "Email not sent",
          supabaseStatus: "Supabase entry not added",
        }),
      );
      return;
    }

    if (process.env.CONTACT_MOCK === "true" || process.env.CONTACT_MOCK === "1") {
      res.status(200).json(
        toBody({
          ok: true,
          mocked: true,
          emailSent: false,
          supabaseEntryAdded: false,
          emailStatus: "Email skipped (mock mode)",
          supabaseStatus: "Supabase entry skipped (mock mode)",
        }),
      );
      return;
    }

    let supabaseEntryAdded = false;
    let emailSent = false;
    let submissionId: string | undefined;
    let supabaseStatus = "Supabase entry not added";
    let emailStatus = "Email not sent";

    try {
      submissionId = await insertSubmission(payload);
      supabaseEntryAdded = true;
      supabaseStatus = "Supabase entry added";
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to store submission.";
      console.error("[pilot-request] supabase insert failed", message);
      supabaseStatus = `Supabase entry failed: ${message}`;
    }

    try {
      await sendEmail(payload);
      emailSent = true;
      emailStatus = "Email sent";
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send email.";
      console.error("[pilot-request] email send failed", message);
      emailStatus = `Email failed: ${message}`;
    }

    if (!emailSent && !supabaseEntryAdded) {
      res.status(500).json(
        toBody({
          ok: false,
          error: [supabaseStatus, emailStatus].join(" · "),
          emailSent,
          supabaseEntryAdded,
          emailStatus,
          supabaseStatus,
        }),
      );
      return;
    }

    res.status(200).json(
      toBody({
        ok: true,
        mocked: false,
        emailSent,
        supabaseEntryAdded,
        emailStatus,
        supabaseStatus,
        submissionId,
      }),
    );
  } catch (err) {
    console.error("[pilot-request] unhandled", err);
    res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : "Unhandled server error",
      emailSent: false,
      supabaseEntryAdded: false,
      emailStatus: "Email not sent",
      supabaseStatus: "Supabase entry not added",
    });
  }
}
