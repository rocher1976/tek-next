import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Required on the host (Netlify > Site configuration > Environment variables):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_RECIPIENT
// Optional:
//   SMTP_FROM  - sender address if it must differ from SMTP_USER
//   SMTP_SECURE - "true" / "false" to override (default: true when port is 465)
const requiredEnvVars = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "CONTACT_RECIPIENT",
];

const LIMITS = { name: 100, email: 254, company: 120, service: 60, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Replies shown to the visitor, in the language of the page they used.
const MESSAGES = {
  fr: {
    badRequest: "Requête invalide.",
    missing:
      "Les champs nom, email et message sont obligatoires. Veuillez vérifier le formulaire.",
    invalidEmail: "Veuillez entrer une adresse email valide.",
    sent: "Votre message a été envoyé avec succès.",
    failed:
      "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer plus tard.",
  },
  en: {
    badRequest: "Invalid request.",
    missing:
      "Name, email and message are required. Please check the form.",
    invalidEmail: "Please enter a valid email address.",
    sent: "Your message has been sent.",
    failed:
      "Something went wrong while sending your message. Please try again later.",
  },
};

function ensureEnv() {
  const missing = requiredEnvVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}`);
  }
}

function createTransporter() {
  ensureEnv();
  const port = Number(process.env.SMTP_PORT);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

// Strip CR/LF so values can't inject extra mail headers.
function oneLine(value) {
  return value.replace(/[\r\n]+/g, " ");
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildMailOptions(data) {
  const fallback = "Non renseigné";
  const field = (v) => v || fallback;
  const sender = process.env.SMTP_FROM || process.env.SMTP_USER;

  const textBody = `Nom: ${field(data.name)}
Email: ${field(data.email)}
Entreprise: ${field(data.company)}
Service: ${field(data.service)}
Langue du site: ${data.lang.toUpperCase()}

Message:
${field(data.message)}
`;

  const h = (v) => escapeHtml(field(v));
  const htmlBody = `
    <h2>Nouvelle demande de contact</h2>
    <p><strong>Nom:</strong> ${h(data.name)}</p>
    <p><strong>Email:</strong> ${h(data.email)}</p>
    <p><strong>Entreprise:</strong> ${h(data.company)}</p>
    <p><strong>Service:</strong> ${h(data.service)}</p>
    <p><strong>Langue du site:</strong> ${data.lang.toUpperCase()}</p>
    <hr />
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>
  `;

  return {
    // Always send from the authenticated mailbox so the host's server accepts
    // it and it passes SPF/DKIM; the visitor goes in Reply-To.
    from: { name: `Site web - ${oneLine(data.name)}`, address: sender },
    replyTo: { name: oneLine(data.name), address: data.email },
    // Recipient comes only from server config, never from the request.
    to: process.env.CONTACT_RECIPIENT,
    subject: `Nouveau message de contact - ${oneLine(data.name)}`,
    text: textBody,
    html: htmlBody,
  };
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: MESSAGES.fr.badRequest },
      { status: 400 }
    );
  }

  const lang = payload?.lang === "en" ? "en" : "fr";
  const msg = MESSAGES[lang];

  // Honeypot: real visitors never see this field. Pretend success for bots.
  if (typeof payload?.website === "string" && payload.website.trim() !== "") {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const data = Object.fromEntries(
    Object.entries(LIMITS).map(([key, max]) => [key, clean(payload?.[key], max)])
  );
  data.lang = lang;

  if (!data.name || !data.email || !data.message) {
    return NextResponse.json(
      { error: msg.missing },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(data.email)) {
    return NextResponse.json(
      { error: msg.invalidEmail },
      { status: 400 }
    );
  }

  try {
    const transporter = createTransporter();
    await transporter.sendMail(buildMailOptions(data));

    return NextResponse.json(
      { success: true, message: msg.sent },
      { status: 200 }
    );
  } catch (error) {
    console.error("[contact-api] send error:", error);
    // Short, non-secret error code (e.g. EAUTH, ECONNECTION, ETIMEDOUT,
    // ENV_MISSING) to help diagnose delivery problems from the browser.
    const code = String(error?.message ?? "").startsWith("Missing environment")
      ? "ENV_MISSING"
      : error?.code ?? "UNKNOWN";
    return NextResponse.json(
      {
        error: msg.failed,
        code,
        // SMTP reply code from the mail server (e.g. 535), no secrets.
        smtp: error?.responseCode ?? null,
      },
      { status: 500 }
    );
  }
}
