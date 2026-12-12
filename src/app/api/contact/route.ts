import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CLINIC_INFO } from "@/data/clinicData";

export const runtime = "nodejs";

interface ContactRequestBody {
  name?: unknown;
  mobile?: unknown;
  interest?: unknown;
  message?: unknown;
}

const PLACEHOLDER_VALUES = new Set([
  "",
  "your-email@gmail.com",
  "your-app-password",
  "your-gmail-app-password",
]);

function isConfiguredValue(value: string | undefined): value is string {
  if (!value) return false;
  return !PLACEHOLDER_VALUES.has(value.trim().toLowerCase());
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let payload: ContactRequestBody;
  try {
    payload = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const mobile = typeof payload.mobile === "string" ? payload.mobile.trim() : "";
  const interest =
    typeof payload.interest === "string" ? payload.interest.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  const digitsOnly = mobile.replace(/\D/g, "");

  if (!name || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (digitsOnly.length < 10 || digitsOnly.length > 15 || mobile.length > 25) {
    return NextResponse.json(
      { error: "Please enter a valid 10-digit mobile number." },
      { status: 400 }
    );
  }

  if (!interest || interest.length > 120) {
    return NextResponse.json(
      { error: "Please select your dental treatment interest." },
      { status: 400 }
    );
  }

  if (message.length > 2000) {
    return NextResponse.json(
      { error: "Message cannot exceed 2000 characters." },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
      : smtpPort === 465;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || CLINIC_INFO.email;

  if (!isConfiguredValue(smtpUser) || !isConfiguredValue(smtpPass)) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet. Please update SMTP_USER and SMTP_PASS in .env or call +91 97029 55037.",
      },
      { status: 503 }
    );
  }

  const smtpFrom =
    process.env.SMTP_FROM?.trim() &&
    !process.env.SMTP_FROM.includes("your-email@gmail.com")
      ? process.env.SMTP_FROM.trim()
      : `"Dynamic Dental Care" <${smtpUser.trim()}>`;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number.isFinite(smtpPort) ? smtpPort : 465,
    secure: smtpSecure,
    auth: {
      user: smtpUser.trim(),
      pass: smtpPass.trim(),
    },
  });

  const safeName = escapeHtml(name);
  const safeMobile = escapeHtml(mobile);
  const safeInterest = escapeHtml(interest);
  const safeMessage = message ? escapeHtml(message).replace(/\n/g, "<br />") : "None provided";

  const textBody = [
    "New Appointment Request — Dynamic Dental Care (Thane West)",
    "",
    `Patient Name: ${name}`,
    `Mobile Number: ${mobile}`,
    `Treatment Interest: ${interest}`,
    `Message: ${message || "None provided"}`,
    "",
    `Submitted At: ${new Date().toISOString()}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; background-color: #d6e9fc; padding: 24px; color: #071e38;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #0b2d52; color: #ffffff; border-radius: 16px; border: 1px solid #1b528c; overflow: hidden;">
        <div style="background-color: #071e38; padding: 20px 24px; border-bottom: 1px solid #1b528c;">
          <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #38bdf8; font-weight: bold;">
            Dynamic Dental Care &bull; Thane West
          </p>
          <h2 style="margin: 0; font-size: 20px; color: #ffffff;">
            New Appointment Request
          </h2>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #38bdf8; font-size: 13px; font-weight: bold; width: 160px; vertical-align: top;">Patient Name</td>
              <td style="padding: 10px 0; color: #ffffff; font-size: 15px;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #38bdf8; font-size: 13px; font-weight: bold; vertical-align: top; border-top: 1px solid rgba(56,189,248,0.2);">Mobile Number</td>
              <td style="padding: 10px 0; color: #ffffff; font-size: 15px; border-top: 1px solid rgba(56,189,248,0.2);">
                <a href="tel:${safeMobile}" style="color: #ffffff; text-decoration: none;">${safeMobile}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #38bdf8; font-size: 13px; font-weight: bold; vertical-align: top; border-top: 1px solid rgba(56,189,248,0.2);">Treatment Interest</td>
              <td style="padding: 10px 0; color: #ffffff; font-size: 15px; border-top: 1px solid rgba(56,189,248,0.2);">${safeInterest}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #38bdf8; font-size: 13px; font-weight: bold; vertical-align: top; border-top: 1px solid rgba(56,189,248,0.2);">Message</td>
              <td style="padding: 10px 0; color: rgba(255,255,255,0.85); font-size: 14px; line-height: 1.5; border-top: 1px solid rgba(56,189,248,0.2);">${safeMessage}</td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: smtpFrom,
      to: receiverEmail,
      subject: `New Appointment Request — ${name} (${interest})`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({
      success: true,
      message: "Appointment request sent successfully.",
    });
  } catch (err) {
    console.error("Failed to send appointment email:", err);
    return NextResponse.json(
      {
        error:
          "Failed to send your request right now. Please try again or call +91 97029 55037.",
      },
      { status: 500 }
    );
  }
}
