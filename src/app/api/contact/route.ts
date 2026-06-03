import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
};

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ message: "Neplatný požadavek." }, { status: 400 });
  }

  if (asString(payload.website)) {
    return Response.json({ message: "Zpráva je odeslaná." });
  }

  const name = asString(payload.name);
  const email = asString(payload.email);
  const phone = asString(payload.phone);
  const service = asString(payload.service) || "Neuvedeno";
  const message = asString(payload.message);

  if (name.length < 2) {
    return Response.json({ message: "Vyplňte prosím jméno." }, { status: 400 });
  }

  if (!isEmail(email)) {
    return Response.json({ message: "Vyplňte prosím platný e-mail." }, { status: 400 });
  }

  if (message.length < 10) {
    return Response.json({ message: "Zpráva musí mít alespoň 10 znaků." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO ?? "info@studiobartex.cz";
  const from = process.env.CONTACT_FROM ?? user;

  if (!host || !user || !pass || !from) {
    return Response.json(
      { message: "Formulář zatím nemá nastavené SMTP údaje. Zavolejte nám prosím." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const subject = `Nová poptávka Studio Bartex - ${service}`;
  const text = [
    `Jméno: ${name}`,
    `E-mail: ${email}`,
    `Telefon: ${phone || "Neuvedeno"}`,
    `Typ zakázky: ${service}`,
    "",
    message,
  ].join("\n");

  await transporter.sendMail({
    from,
    to,
    replyTo: email,
    subject,
    text,
    html: `
      <h1>Nová poptávka Studio Bartex</h1>
      <p><strong>Jméno:</strong> ${escapeHtml(name)}</p>
      <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
      <p><strong>Telefon:</strong> ${escapeHtml(phone || "Neuvedeno")}</p>
      <p><strong>Typ zakázky:</strong> ${escapeHtml(service)}</p>
      <hr />
      <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
    `,
  });

  return Response.json({ message: "Zpráva je odeslaná." });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
