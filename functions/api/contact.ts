interface Env {
  DB?: D1Database;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  FROM_EMAIL?: string;
}

interface ContactBody {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  website?: string;
}

const json = (data: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

async function sendEmail(env: Env, data: Required<Pick<ContactBody, "name" | "email" | "message">> & { company?: string }) {
  if (!env.RESEND_API_KEY) {
  throw new Error("Missing RESEND_API_KEY");
}

if (!env.CONTACT_TO_EMAIL) {
  throw new Error("Missing CONTACT_TO_EMAIL");
}

  const from = env.FROM_EMAIL || "BitFlow Contact <onboarding@resend.dev>";
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeCompany = escapeHtml(data.company || "Not provided");
  const safeMessage = escapeHtml(data.message).replaceAll("\n", "<br />");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: data.email,
      subject: `New BitFlow contact form message from ${data.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
      text: `New Contact Form Submission\n\nName: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "Not provided"}\n\nMessage:\n${data.message}`,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend failed: ${details}`);
  }
}

export async function onRequestPost(context: EventContext<Env, string, unknown>) {
  const { request, env } = context;

  let body: ContactBody;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // Honeypot field. Real visitors never fill this.
  if (body.website) return json({ ok: true });

  const name = body.name?.trim() || "";
  const email = body.email?.trim() || "";
  const company = body.company?.trim() || "";
  const message = body.message?.trim() || "";

  if (!name || !email || !message) {
    return json({ error: "Name, email and message are required." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (message.length > 5000) {
    return json({ error: "Message is too long." }, { status: 400 });
  }

  try {
    if (env.DB) {
      await env.DB.prepare(
        `INSERT INTO contact_submissions (name, email, company, message)
         VALUES (?, ?, ?, ?)`
      )
        .bind(name, email, company || null, message)
        .run();
    }

    await sendEmail(env, { name, email, company, message });

    return json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return json({ error: "Failed to send your message. Please try again." }, { status: 500 });
  }
}
