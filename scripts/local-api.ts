/**
 * Local stand-in for Vercel /api handlers so `npm run dev` can proxy form posts.
 * Set CONTACT_MOCK=true to skip real Supabase/Gmail (default in npm run dev:all).
 * For real submissions: put secrets in `.env` and run `npm run dev:all:live`.
 */
import "dotenv/config";
import cors from "cors";
import express from "express";
import { storeAndNotify, type SubmissionPayload } from "../api/_lib/notify.ts";

const app = express();
const port = Number(process.env["API_PORT"] ?? 3010);

app.use(cors());
app.use(express.json());

app.options("/api/pilot-request", (_req, res) => {
  res.status(200).end();
});

function toClientBody(result: Awaited<ReturnType<typeof storeAndNotify>>) {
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

app.post("/api/pilot-request", async (req, res) => {
  const body = req.body ?? {};
  const payload: SubmissionPayload = {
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

  const result = await storeAndNotify(payload);
  if (!result.ok) {
    res.status(result.status).json(toClientBody(result));
    return;
  }
  res.status(200).json(toClientBody(result));
});

app.get("/api/healthz", (_req, res) => {
  res.json({
    status: "ok",
    mock: process.env["CONTACT_MOCK"] === "true" || process.env["CONTACT_MOCK"] === "1",
    emailConfigured: Boolean(process.env["EMAIL_USER"] && process.env["EMAIL_PASSWORD"]),
    supabaseConfigured: Boolean(
      process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"],
    ),
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(
    `Local API on http://127.0.0.1:${port} (CONTACT_MOCK=${process.env["CONTACT_MOCK"] ?? "false"}, email=${Boolean(process.env["EMAIL_USER"])}, supabase=${Boolean(process.env["SUPABASE_URL"])})`,
  );
});
