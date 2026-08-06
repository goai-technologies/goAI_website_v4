/**
 * Local stand-in for Vercel /api handlers so `npm run dev` can proxy form posts.
 * Set CONTACT_MOCK=true to skip real Supabase/Gmail (default in npm run dev:all).
 */
import cors from "cors";
import express from "express";
import { storeAndNotify, type SubmissionPayload } from "../api/_lib/notify.ts";

const app = express();
const port = Number(process.env["API_PORT"] ?? 3001);

app.use(cors());
app.use(express.json());

app.options(["/api/contact", "/api/pilot-request"], (_req, res) => {
  res.status(200).end();
});

app.post("/api/contact", async (req, res) => {
  const body = req.body ?? {};
  const payload: SubmissionPayload = {
    formType: "contact",
    firstName: String(body.firstName ?? ""),
    lastName: String(body.lastName ?? ""),
    email: String(body.email ?? ""),
    company: String(body.company ?? ""),
    message: String(body.message ?? ""),
    phone: body.phone ? String(body.phone) : undefined,
    source: body.source ? String(body.source) : undefined,
    interest: body.interest ? String(body.interest) : undefined,
  };

  const result = await storeAndNotify(payload);
  if (!result.ok) {
    res.status(result.status).json({ success: false, error: result.error });
    return;
  }
  res.status(200).json({
    success: true,
    message: "Message sent successfully.",
    mocked: result.mocked ?? false,
  });
});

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
    res.status(result.status).json({ success: false, error: result.error });
    return;
  }
  res.status(200).json({
    success: true,
    message: "Pilot request sent successfully.",
    mocked: result.mocked ?? false,
  });
});

app.get("/api/healthz", (_req, res) => {
  res.json({ status: "ok", mock: process.env["CONTACT_MOCK"] === "true" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Local API on http://127.0.0.1:${port} (CONTACT_MOCK=${process.env["CONTACT_MOCK"] ?? "false"})`);
});
