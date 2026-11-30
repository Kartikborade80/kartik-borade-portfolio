import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s\-().]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatIstTimestamp(date = new Date()) {
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function validateContactInput(rawContact) {
  const isEmail = EMAIL_PATTERN.test(rawContact);
  const digitsOnly = rawContact.replace(/\D/g, "");
  const isPhone =
    PHONE_PATTERN.test(rawContact) &&
    digitsOnly.length >= 7 &&
    digitsOnly.length <= 15;

  return { isEmail, isPhone };
}

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        { success: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    if (body?.botcheck) {
      return Response.json(
        { success: true, message: "Message received." },
        { status: 200 }
      );
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const contact = typeof body?.contact === "string" ? body.contact.trim() : "";
    const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !contact || !subject || !message) {
      return Response.json(
        { success: false, message: "Please fill in all fields." },
        { status: 400 }
      );
    }

    if (
      name.length > 120 ||
      contact.length > 160 ||
      subject.length > 200 ||
      message.length > 5000
    ) {
      return Response.json(
        { success: false, message: "Input exceeds allowed character length." },
        { status: 400 }
      );
    }

    const { isEmail, isPhone } = validateContactInput(contact);
    if (!isEmail && !isPhone) {
      return Response.json(
        {
          success: false,
          message: "Please enter a valid email address or phone number.",
        },
        { status: 400 }
      );
    }

    const smtpUser = (
      process.env.SMTP_USER || "kartikborade8010@gmail.com"
    ).trim();
    const smtpPass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
    const receiverEmail = (
      process.env.CONTACT_RECEIVER_EMAIL || "kartikborade80@gmail.com"
    ).trim();

    if (!smtpPass) {
      console.error("SMTP_PASS environment variable is not configured.");
      return Response.json(
        {
          success: false,
          message:
            "Email service is not configured on the server yet. Please add SMTP_PASS in Vercel Environment Variables.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submittedAt = formatIstTimestamp();
    const safeNameForHeader = name.replace(/[\r\n"]/g, "");
    const safeSubjectForHeader = subject.replace(/[\r\n]/g, " ");

    const textBody = [
      "New Portfolio Enquiry",
      "=====================",
      `Name: ${name}`,
      `Email / Phone: ${contact}`,
      `Subject: ${subject}`,
      `Submitted At (IST): ${submittedAt}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #0f172a; color: #e2e8f0; border-radius: 12px;">
        <h2 style="color: #38bdf8; margin-top: 0;">New Portfolio Enquiry</h2>
        <p style="color: #94a3b8; font-size: 14px;">Submitted on ${escapeHtml(submittedAt)} (IST)</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #1e293b; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #38bdf8; border-bottom: 1px solid #334155; width: 140px;">Name</td>
            <td style="padding: 10px 14px; color: #f8fafc; border-bottom: 1px solid #334155;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #38bdf8; border-bottom: 1px solid #334155;">Email / Phone</td>
            <td style="padding: 10px 14px; color: #f8fafc; border-bottom: 1px solid #334155;">${escapeHtml(contact)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #38bdf8; border-bottom: 1px solid #334155;">Subject</td>
            <td style="padding: 10px 14px; color: #f8fafc; border-bottom: 1px solid #334155;">${escapeHtml(subject)}</td>
          </tr>
        </table>
        <div style="background: #1e293b; padding: 14px; border-radius: 8px; line-height: 1.6; color: #f8fafc; white-space: pre-wrap;">
          <strong style="color: #38bdf8; display: block; margin-bottom: 6px;">Message:</strong>
          ${escapeHtml(message)}
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${safeNameForHeader} (Portfolio Enquiry)" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: isEmail ? contact : undefined,
      subject: `[Portfolio Enquiry] ${safeSubjectForHeader}`,
      text: textBody,
      html: htmlBody,
    });

    return Response.json(
      {
        success: true,
        message: "✅ Message sent successfully! Thank you for reaching out.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send portfolio enquiry email:", error);
    return Response.json(
      {
        success: false,
        message: "❌ Failed to send message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
