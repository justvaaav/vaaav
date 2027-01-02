import { NextResponse } from "next/server";
import tls from "node:tls";

export const runtime = "nodejs";

const HOST = "smtp.zoho.in";
const PORT = 465;
const MAILBOX = "info@vaaavnaturalfpcl.com";

function clean(value: FormDataEntryValue | null, max = 4000) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

function cleanMessage(value: FormDataEntryValue | null, max = 12000) {
  return String(value ?? "").replace(/\r/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}

async function sendSmtp(subject: string, body: string, replyTo: string) {
  const password = process.env.ZOHO_SMTP_PASSWORD;
  if (!password) throw new Error("Email service is not configured.");

  const socket = tls.connect({ host: HOST, port: PORT, servername: HOST });
  socket.setEncoding("utf8");
  let buffer = "";
  let waiting: ((value: string) => void) | undefined;
  const replies: string[] = [];

  socket.on("data", (chunk: string) => {
    buffer += chunk;
    const lines = buffer.split("\r\n");
    buffer = lines.pop() ?? "";
    let response = "";
    for (const line of lines) {
      response += line + "\r\n";
      if (/^\d{3} /.test(line)) {
        if (waiting) {
          const resolve = waiting;
          waiting = undefined;
          resolve(response);
        } else replies.push(response);
        response = "";
      }
    }
  });

  const readReply = () => new Promise<string>((resolve, reject) => {
    if (replies.length) return resolve(replies.shift()!);
    waiting = resolve;
    socket.once("error", reject);
    socket.setTimeout(15000, () => reject(new Error("SMTP connection timed out.")));
  });

  const command = async (value: string, expected: number[]) => {
    socket.write(value + "\r\n");
    const reply = await readReply();
    const code = Number(reply.slice(0, 3));
    if (!expected.includes(code)) throw new Error("SMTP server rejected a command: " + reply.slice(0, 300));
  };

  try {
    await readReply();
    await command("EHLO vaaavnaturalfpcl.com", [250]);
    await command("AUTH LOGIN", [334]);
    await command(Buffer.from(MAILBOX).toString("base64"), [334]);
    await command(Buffer.from(password).toString("base64"), [235]);
    await command(`MAIL FROM:<${MAILBOX}>`, [250]);
    await command(`RCPT TO:<${MAILBOX}>`, [250, 251]);
    await command("DATA", [354]);

    const safeSubject = subject.replace(/[\r\n]+/g, " ").slice(0, 160);
    const message = [
      `From: VAAAV NATURAL Website <${MAILBOX}>`,
      `To: ${MAILBOX}`,
      `Reply-To: ${replyTo || MAILBOX}`,
      `Subject: ${safeSubject}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      body.replace(/\r?\n/g, "\r\n").replace(/^\./gm, ".."),
      ".",
    ].join("\r\n");
    socket.write(message + "\r\n");
    const accepted = await readReply();
    if (!accepted.startsWith("250")) throw new Error("SMTP could not accept the enquiry.");
    console.info("Zoho SMTP accepted website enquiry message.", accepted.trim().slice(0, 120));
    await command("QUIT", [221]);
  } finally {
    socket.end();
  }
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    if (clean(form.get("_honey"), 200)) {
      console.warn("Website enquiry ignored: honeypot field was populated.");
      return NextResponse.redirect(new URL("/thank-you", request.url), 303);
    }

    const formType = clean(form.get("form_type"), 30);
    const name = clean(form.get("name"), 120);
    const email = clean(form.get("email"), 254);
    const type = clean(form.get("enquiry_type"), 100);
    const product = clean(form.get("product"), 300);
    const phone = clean(form.get("phone"), 40);
    const message = cleanMessage(form.get("message"), 12000);

    if (formType === "feedback") {
      const digits = phone.replace(/[^0-9]/g, "");
      if (!name || !phone || digits.length < 7 || digits.length > 15) {
        return NextResponse.json({ error: "Please provide your name and a valid phone number." }, { status: 400 });
      }
      const feedbackBody = [
        "New feedback received from vaaavnaturalfpcl.com",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Feedback category: ${type || "General feedback"}`,
        "",
        "Feedback:",
        message || "No additional comments provided.",
      ].join("\n");
      await sendSmtp("New website feedback - VAAAV NATURAL", feedbackBody, email);
      return NextResponse.redirect(new URL("/thank-you", request.url), 303);
    }

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please provide your name, a valid email and enquiry details." }, { status: 400 });
    }

    const body = [
      "New enquiry received from vaaavnaturalfpcl.com",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone (provided by sender): ${phone || "Not provided"}`,
      `Enquiry type: ${type || "Not specified"}`,
      `Product: ${product || "Not specified"}`,
      "",
      "Requirement / registration details:",
      message,
    ].join("\n");

    await sendSmtp("New website enquiry - VAAAV NATURAL", body, email);
    return NextResponse.redirect(new URL("/thank-you", request.url), 303);
  } catch (error) {
    console.error("Website enquiry email failed:", error);
    return NextResponse.json(
      { error: "We could not submit your enquiry right now. Please try again later." },
      { status: 500 },
    );
  }
}
