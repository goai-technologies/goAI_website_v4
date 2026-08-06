import type { VercelRequest, VercelResponse } from "@vercel/node";
import { storeAndNotify } from "./_lib/notify";

function setCors(res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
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
    formType: "contact",
    firstName: String(body.firstName ?? ""),
    lastName: String(body.lastName ?? ""),
    email: String(body.email ?? ""),
    company: String(body.company ?? ""),
    message: String(body.message ?? ""),
    phone: body.phone ? String(body.phone) : undefined,
    source: body.source ? String(body.source) : undefined,
    interest: body.interest ? String(body.interest) : undefined,
  });

  if (!result.ok) {
    res.status(result.status).json({ success: false, error: result.error });
    return;
  }

  res.status(200).json({
    success: true,
    message: "Message sent successfully.",
    mocked: result.mocked ?? false,
  });
}
