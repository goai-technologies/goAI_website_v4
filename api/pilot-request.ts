import type { VercelRequest, VercelResponse } from "@vercel/node";
import { storeAndNotify } from "./_lib/notify";

function setCors(res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(res);

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const body = req.body ?? {};
  const result = await storeAndNotify({
    formType: "pilot",
    firstName: String(body.firstName ?? ""),
    lastName: String(body.lastName ?? ""),
    email: String(body.email ?? ""),
    company: String(body.company ?? ""),
    message: String(body.message ?? ""),
    role: String(body.role ?? ""),
    teamSize: String(body.teamSize ?? ""),
    website: body.website ? String(body.website) : undefined,
  });

  if (!result.ok) {
    res.status(result.status).json(toClientBody(result));
    return;
  }

  res.status(200).json(toClientBody(result));
}
