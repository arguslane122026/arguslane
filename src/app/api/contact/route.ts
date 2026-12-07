export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 5000) : "");
  const name = str(body.name);
  const email = str(body.email);
  const message = str(body.message);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Missing or invalid fields" }, { status: 422 });
  }

  // TODO: deliver the enquiry (email service, CRM, database...).
  // Until this is connected, submissions are only written to the server log.
  console.log("[contact] new enquiry", {
    name,
    email,
    company: str(body.company),
    service: str(body.service),
    message,
  });

  return Response.json({ ok: true });
}
