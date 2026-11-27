import app from "vinext/server/fetch-handler";

type WorkerEnv = {
  RESEND_API_KEY?: string;
};

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

const recipient = "ryan.clancy@ironclad-services.com";
const sender = "Ironclad Website <contact@ironclad-services.com>";

function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

async function handleContact(request: Request, env: WorkerEnv) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Please complete the form and try again." }, { status: 400 });
  }

  const name = text(payload.name, 120);
  const email = text(payload.email, 254);
  const phone = text(payload.phone, 50);
  const message = text(payload.message, 5_000);

  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: "Please provide your name, a valid email address, and a message." }, { status: 400 });
  }

  if (!env.RESEND_API_KEY) {
    console.error(JSON.stringify({ message: "Contact form is missing RESEND_API_KEY." }));
    return Response.json({ error: "Message delivery is not configured yet. Please try again shortly." }, { status: 503 });
  }

  const emailText = `New message from the Ironclad website\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}`;
  const emailHtml = `<h1>New message from the Ironclad website</h1><p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(email)}<br/><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Website message from ${name}`,
        text: emailText,
        html: emailHtml,
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      console.error(JSON.stringify({ message: "Resend rejected contact-form email.", status: response.status, details }));
      return Response.json({ error: "We couldn’t send your message. Please try again." }, { status: 502 });
    }
  } catch (error) {
    console.error(JSON.stringify({ message: "Contact-form email request failed.", error: error instanceof Error ? error.message : String(error) }));
    return Response.json({ error: "We couldn’t send your message. Please try again." }, { status: 502 });
  }

  return Response.json({ ok: true });
}

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: ExecutionContext) {
    if (new URL(request.url).pathname === "/api/contact") {
      return handleContact(request, env);
    }

    return app.fetch(request, env, ctx);
  },
};
