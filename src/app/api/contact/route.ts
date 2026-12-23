import { Resend } from "resend";
import { isRateLimited } from "@/lib/rate-limit";

const clip = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (clip(body.website, 200)) return Response.json({ ok: true });

  const name = clip(body.name, 120);
  const company = clip(body.company, 160);
  const email = clip(body.email, 200);
  const message = clip(body.message, 4000);
  const lang = clip(body.lang, 5);

  if (
    !name ||
    !message ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    body.consent !== "on"
  ) {
    return Response.json({ ok: false }, { status: 422 });
  }

  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  if (isRateLimited(ip)) return Response.json({ ok: false }, { status: 429 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || "info@bshm.eu";
  const from = process.env.CONTACT_FROM;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact:dev] no Resend config — message not sent:", {
        name,
        company,
        email,
        lang,
        message,
      });
      return Response.json({ ok: true, dev: true });
    }
    console.error("Contact form: RESEND_API_KEY / CONTACT_TO / CONTACT_FROM missing");
    return Response.json({ ok: false }, { status: 503 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    replyTo: email,
    subject: `[BSHM web/${lang || "?"}] ${name}${company ? ` — ${company}` : ""}`,
    text: `Name: ${name}\nOrganisation: ${company || "-"}\nE-mail: ${email}\nLanguage: ${lang}\n\n${message}`,
  });

  if (error) {
    console.error("Resend error", error);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
