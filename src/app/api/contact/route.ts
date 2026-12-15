import { createHash } from "node:crypto";
import { getPool } from "@/lib/db";
import { normalizeEmail, normalizePhone, validateContact, type ContactInput } from "@/lib/contact-validation";

const MAX_PER_HOUR = 5;

/** Trim a string field and cap its length; anything else becomes "". */
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  // (Named "fax" because "website" is now a real field on the form.)
  if (str(body.fax, 200)) return Response.json({ ok: true }, { status: 201 });

  const input: ContactInput = {
    first_name: str(body.first_name, 100),
    last_name: str(body.last_name, 100),
    email: str(body.email, 320),
    phone_country: str(body.phone_country, 2).toUpperCase(),
    phone: str(body.phone, 20),
    website: str(body.website, 200),
  };

  // Same rules as the form: work email, valid phone for the chosen country, required fields.
  const fields = validateContact(input);
  const phone = normalizePhone(input.phone_country, input.phone);
  if (Object.keys(fields).length || !phone) {
    return Response.json({ error: "Some fields need attention.", fields }, { status: 422 });
  }

  const pool = getPool();
  if (!pool) {
    console.error("[contact] DATABASE_URL is not set; submission not saved");
    return Response.json({ error: "We could not save your message. Please try again later." }, { status: 503 });
  }

  // Store a salted one-way hash of the IP, never the raw address.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const ipHash = createHash("sha256").update(`${process.env.IP_HASH_SALT ?? ""}:${ip}`).digest("hex");

  try {
    const recent = await pool.query<{ n: number }>(
      "SELECT count(*)::int AS n FROM contact_submissions WHERE ip_hash = $1 AND created_at > now() - interval '1 hour'",
      [ipHash],
    );
    if (recent.rows[0].n >= MAX_PER_HOUR) {
      return Response.json({ error: "Too many messages. Please try again later." }, { status: 429 });
    }

    const result = await pool.query<{ id: string }>(
      `INSERT INTO contact_submissions
         (full_name, first_name, last_name, work_email, phone, phone_country, website, message,
          source_page, utm_source, utm_medium, utm_campaign, ip_hash, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, NULLIF($7, ''), NULLIF($8, ''),
               NULLIF($9, ''), NULLIF($10, ''), NULLIF($11, ''), NULLIF($12, ''), $13, $14)
       RETURNING id`,
      [
        // full_name keeps one display name across old and new rows
        `${input.first_name} ${input.last_name}`,
        input.first_name,
        input.last_name,
        normalizeEmail(input.email),
        phone.e164,
        phone.country,
        input.website,
        // The form no longer asks for a message; the column stays for older rows.
        "",
        str(body.source_page, 200),
        str(body.utm_source, 200),
        str(body.utm_medium, 200),
        str(body.utm_campaign, 200),
        ipHash,
        str(request.headers.get("user-agent"), 500),
      ],
    );
    return Response.json({ ok: true, id: result.rows[0].id }, { status: 201 });
  } catch (err) {
    console.error("[contact] failed to save submission", err);
    return Response.json({ error: "We could not save your message. Please try again." }, { status: 500 });
  }
}
