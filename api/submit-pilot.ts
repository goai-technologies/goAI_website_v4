import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 4000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

type PilotPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
  role?: string;
  teamSize?: string;
  message?: string;
  website?: string;
};

type RateLimitEntry = {
  count: number;
  windowStart: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

function sanitize(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .slice(0, maxLength)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function validatePayload(payload: PilotPayload): string | null {
  const firstName = sanitize(payload.firstName, MAX_FIELD_LENGTH);
  const lastName = sanitize(payload.lastName, MAX_FIELD_LENGTH);
  const email = sanitize(payload.email, MAX_FIELD_LENGTH);
  const company = sanitize(payload.company, MAX_FIELD_LENGTH);
  const role = sanitize(payload.role, MAX_FIELD_LENGTH);
  const teamSize = sanitize(payload.teamSize, MAX_FIELD_LENGTH);
  const message = sanitize(payload.message, MAX_MESSAGE_LENGTH);

  if (!firstName) return "First name is required.";
  if (!lastName) return "Last name is required.";
  if (!email || !EMAIL_PATTERN.test(email)) return "A valid work email is required.";
  if (!company) return "Company is required.";
  if (!role) return "Role is required.";
  if (!teamSize) return "Team size is required.";
  if (!message) return "Message is required.";

  return null;
}

function formatEmailBody(payload: PilotPayload): string {
  return [
    "New free pilot request",
    "",
    `First Name: ${sanitize(payload.firstName, MAX_FIELD_LENGTH)}`,
    `Last Name: ${sanitize(payload.lastName, MAX_FIELD_LENGTH)}`,
    `Work Email: ${sanitize(payload.email, MAX_FIELD_LENGTH)}`,
    `Company: ${sanitize(payload.company, MAX_FIELD_LENGTH)}`,
    `Role: ${sanitize(payload.role, MAX_FIELD_LENGTH)}`,
    `Team Size: ${sanitize(payload.teamSize, MAX_FIELD_LENGTH)}`,
    `Message: ${sanitize(payload.message, MAX_MESSAGE_LENGTH)}`,
  ].join("\n");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, windowStart: now });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  rateLimitStore.set(ip, entry);
  return false;
}

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string") {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return "unknown";
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed." });
  }

  const payload = (req.body ?? {}) as PilotPayload;

  // Honeypot — silently accept but do not send
  if (sanitize(payload.website, 200)) {
    return res.status(200).json({ success: true });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({ success: false, message: "Unable to send request" });
  }

  const validationError = validatePayload(payload);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const recipientEmail = process.env.PILOT_RECIPIENT_EMAIL ?? "info@goai.solutions";

  if (!gmailUser || !gmailAppPassword) {
    console.error("Pilot form: GMAIL_USER or GMAIL_APP_PASSWORD is not configured.");
    return res.status(503).json({ success: false, message: "Unable to send request" });
  }

  const company = sanitize(payload.company, MAX_FIELD_LENGTH);
  const visitorEmail = sanitize(payload.email, MAX_FIELD_LENGTH);
  const subject = `New Free Pilot Request — ${company}`;
  const text = formatEmailBody(payload);

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: gmailUser,
      to: recipientEmail,
      replyTo: visitorEmail,
      subject,
      text,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Pilot form Gmail SMTP error:", error);
    return res.status(500).json({ success: false, message: "Unable to send request" });
  }
}
