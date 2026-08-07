const { createClient } = require("@supabase/supabase-js");
const nodemailer = require("nodemailer");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input) {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function requireTrimmed(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    return `${label} is required.`;
  }
  return null;
}

function validateSubmission(payload) {
  const first = requireTrimmed(payload.firstName, "First name");
  if (first) return first;
  const last = requireTrimmed(payload.lastName, "Last name");
  if (last) return last;
  const emailMissing = requireTrimmed(payload.email, "Email");
  if (emailMissing) return emailMissing;
  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    return "Enter a valid email address.";
  }
  const message = requireTrimmed(payload.message, "Message");
  if (message) return message;

  if (payload.formType === "pilot") {
    const company = requireTrimmed(payload.company, "Company");
    if (company) return company;
    const role = requireTrimmed(payload.role, "Role");
    if (role) return role;
    const teamSize = requireTrimmed(payload.teamSize, "Team size");
    if (teamSize) return teamSize;
  }

  return null;
}

function isMockMode() {
  return process.env.CONTACT_MOCK === "true" || process.env.CONTACT_MOCK === "1";
}

async function insertSubmission(payload) {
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
      phone: payload.phone?.trim() || null,
      source: payload.source?.trim() || null,
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(error.message || "Failed to store submission.");
  }

  return data?.id;
}

async function sendEmail(payload) {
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

  const label = payload.formType === "pilot" ? "Pilot request" : "Contact";
  const interest =
    payload.interest?.trim() ||
    (payload.formType === "pilot" ? "Pilot" : "General Inquiry");

  const rows = [
    ["Type", payload.formType],
    ["Name", `${payload.firstName.trim()} ${payload.lastName.trim()}`],
    ["Email", payload.email.trim()],
    ["Company", payload.company?.trim() || "N/A"],
  ];

  if (payload.role?.trim()) rows.push(["Role", payload.role.trim()]);
  if (payload.teamSize?.trim()) rows.push(["Team size", payload.teamSize.trim()]);
  if (payload.website?.trim()) rows.push(["Website", payload.website.trim()]);
  if (payload.phone?.trim()) rows.push(["Phone", payload.phone.trim()]);
  if (payload.source?.trim()) rows.push(["Source", payload.source.trim()]);
  rows.push(["Interest", interest]);
  rows.push(["Message", payload.message.trim()]);

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">${escapeHtml(k)}</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(v).replace(/\n/g, "<br/>")}</td></tr>`,
    )
    .join("");

  const textBody = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  await transporter.sendMail({
    from: `"goAI Website" <${fromEmail}>`,
    to: toEmail,
    replyTo: payload.email.trim(),
    subject: `New ${label}: ${payload.firstName.trim()} ${payload.lastName.trim()} — ${interest}`,
    text: textBody,
    html: `<h2>New ${escapeHtml(label)}</h2><table style="border-collapse:collapse;width:100%;max-width:600px;">${htmlRows}</table>`,
  });
}

async function storeAndNotify(payload) {
  const validationError = validateSubmission(payload);
  if (validationError) {
    return {
      ok: false,
      status: 400,
      error: validationError,
      emailSent: false,
      supabaseEntryAdded: false,
      emailStatus: "Email not sent",
      supabaseStatus: "Supabase entry not added",
    };
  }

  if (isMockMode()) {
    console.info("[contact] CONTACT_MOCK enabled — skipping Supabase + email", {
      formType: payload.formType,
      email: payload.email.trim(),
    });
    return {
      ok: true,
      mocked: true,
      emailSent: false,
      supabaseEntryAdded: false,
      emailStatus: "Email skipped (mock mode)",
      supabaseStatus: "Supabase entry skipped (mock mode)",
    };
  }

  let supabaseEntryAdded = false;
  let emailSent = false;
  let submissionId;
  let supabaseStatus = "Supabase entry not added";
  let emailStatus = "Email not sent";

  try {
    submissionId = await insertSubmission(payload);
    supabaseEntryAdded = true;
    supabaseStatus = "Supabase entry added";
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to store submission.";
    console.error("[contact] supabase insert failed", message);
    supabaseStatus = `Supabase entry failed: ${message}`;
  }

  try {
    await sendEmail(payload);
    emailSent = true;
    emailStatus = "Email sent";
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email.";
    console.error("[contact] email send failed", message);
    emailStatus = `Email failed: ${message}`;
  }

  if (!emailSent && !supabaseEntryAdded) {
    return {
      ok: false,
      status: 500,
      error: [supabaseStatus, emailStatus].join(" · "),
      emailSent,
      supabaseEntryAdded,
      emailStatus,
      supabaseStatus,
    };
  }

  return {
    ok: true,
    mocked: false,
    emailSent,
    supabaseEntryAdded,
    emailStatus,
    supabaseStatus,
    submissionId,
  };
}

function toClientBody(result) {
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
    mocked: result.mocked,
    emailSent: result.emailSent,
    supabaseEntryAdded: result.supabaseEntryAdded,
    emailStatus: result.emailStatus,
    supabaseStatus: result.supabaseStatus,
    submissionId: result.submissionId,
  };
}

module.exports = async function handler(req, res) {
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

    const body = req.body || {};
    const result = await storeAndNotify({
      formType: "pilot",
      firstName: String(body.firstName || ""),
      lastName: String(body.lastName || ""),
      email: String(body.email || ""),
      company: String(body.company || ""),
      message: String(body.message || ""),
      role: String(body.role || ""),
      teamSize: String(body.teamSize || ""),
      website: body.website ? String(body.website) : undefined,
    });

    if (!result.ok) {
      res.status(result.status).json(toClientBody(result));
      return;
    }

    res.status(200).json(toClientBody(result));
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
};
