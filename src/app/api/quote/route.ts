import { NextResponse } from "next/server";
import { z } from "zod";
import { linings } from "@/content/site";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  company: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(""),
  type: z.enum(["new", "refurbish", "hardware", "other"]),
  sku: z.string().trim().max(10).optional().default(""),
  lining: z.string().trim().max(40).optional().default(""),
  qty: z.number().int().min(1).max(100000).optional(),
  cores: z.enum(["none", "some", "ready"]).optional().default("none"),
  details: z.string().trim().max(2000).optional().default(""),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(500).optional().default(""),
});

const TYPE = { new: "New brake shoe kits", refurbish: "Remanufactured shoes (has cores)", hardware: "Hardware kits", other: "Something else" } as const;
const CORES = { none: "No cores yet", some: "Some cores on hand", ready: "Cores ready to ship" } as const;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => String(i.path[0])))];
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fields }, { status: 422 });
  }
  const q = parsed.data;

  // Bots get a friendly answer and nothing is sent.
  if (q.website) return NextResponse.json({ ok: true, delivered: false });

  // Leads go to the shared Google Apps Script (the Spark enquiry script): it writes a row to the
  // "Regan HD" tab and emails info@reganhd.com. See docs/leads.md.
  const url = process.env.LEADS_WEBHOOK_URL;
  const token = process.env.LEADS_TOKEN;
  if (!url || !token) {
    console.warn("[quote] LEADS_WEBHOOK_URL / LEADS_TOKEN not set (see .env.example). Request was NOT delivered.");
    return NextResponse.json({ ok: true, delivered: false });
  }

  // The page the visitor sent it from, without query noise beyond the path.
  let source = "";
  try {
    const ref = req.headers.get("referer");
    if (ref) source = new URL(ref).pathname;
  } catch {}

  const lead = {
    site: "regan-hd",
    token,
    name: q.name,
    company: q.company,
    email: q.email,
    phone: q.phone,
    needs: TYPE[q.type],
    fmsi: q.sku,
    lining: linings.find((l) => l.slug === q.lining)?.name ?? q.lining,
    quantity: q.qty ? String(q.qty) : "",
    cores: CORES[q.cores],
    details: q.details,
    source,
  };

  // Apps Script answers a POST with a redirect to the result; fetch follows it.
  // text/plain matches what the script expects (it parses the body as JSON either way).
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(lead),
    redirect: "follow",
    signal: AbortSignal.timeout(20_000),
  }).catch((err: unknown) => {
    console.error("[quote] lead webhook unreachable", err);
    return null;
  });
  const data = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string; mail?: { sent?: boolean; error?: string } } | null;

  // The sheet row is the record of truth; a failed alert email is logged but the lead is kept.
  if (!data?.ok) {
    console.error("[quote] lead not recorded", res?.status, data?.error);
    return NextResponse.json({ ok: false, error: "We could not send your request. Please email us instead." }, { status: 502 });
  }
  if (data.mail && !data.mail.sent) console.error("[quote] lead saved but alert email failed:", data.mail.error);
  return NextResponse.json({ ok: true, delivered: true });
}
