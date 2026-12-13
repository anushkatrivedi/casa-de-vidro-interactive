// Supabase Edge Function: notify-viewing
// Triggered by a database webhook on INSERT into public.viewing_requests.
// Secrets: RESEND_API_KEY, RESEND_FROM_EMAIL, NOTIFICATION_EMAILS, WEBHOOK_SECRET (optional).

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ViewingRecord = {
  id?: string;
  created_at?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  user_agent?: string | null;
};

type WebhookPayload = {
  type?: string;
  table?: string;
  record?: ViewingRecord;
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

Deno.serve(async (request) => {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const secret = Deno.env.get("WEBHOOK_SECRET");
  if (secret && request.headers.get("x-webhook-secret") !== secret) {
    return json({ error: "Unauthorized" }, 401);
  }

  let payload: WebhookPayload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  if (payload.type !== "INSERT" || payload.table !== "viewing_requests") {
    return json({ ok: true, skipped: true });
  }

  const record = payload.record ?? {};
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const phone = typeof record.phone === "string" ? record.phone.trim() : "";
  const role = record.role === "broker" || record.role === "client" ? record.role : null;

  if (!name || !EMAIL_RE.test(email) || !phone || !role) {
    console.error("notify-viewing: invalid record", record.id ?? "unknown");
    return json({ error: "Invalid record" }, 400);
  }

  const apiKey = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("RESEND_FROM_EMAIL");
  const recipients = (Deno.env.get("NOTIFICATION_EMAILS") ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  if (!apiKey || !from || recipients.length === 0) {
    console.error("notify-viewing: email is not configured");
    return json({ error: "Email is not configured" }, 500);
  }

  const roleLabel = role === "broker" ? "Broker / Consultant" : "Direct Client";
  const submittedRaw = record.created_at ? new Date(record.created_at) : new Date();
  const submitted = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(submittedRaw);

  const subject = `New viewing request — ${name} (${roleLabel})`;

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Interested as: ${roleLabel}`,
    `Submitted: ${submitted} IST`,
  ] as const;

  const text = `A new private viewing request was submitted.\n\n${lines.join("\n")}\n`;

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Interested as", roleLabel],
    ["Submitted", `${submitted} IST`],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#8a8178;white-space:nowrap">${escapeHtml(
          label
        )}</td><td style="padding:6px 0;color:#1d1916">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.6;color:#1d1916">
      <p style="margin:0 0 16px">A new private viewing request was submitted.</p>
      <table style="border-collapse:collapse;margin:0 0 20px">${rows}</table>
      <p style="margin:0;color:#8a8178;font-size:13px">Reply directly to this email to reach the sender.</p>
    </div>
  `.trim();

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: recipients,
      subject,
      html,
      text,
      reply_to: email,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("notify-viewing: Resend failed", response.status, detail);
    return json({ error: "Failed to send notification" }, 502);
  }

  return json({ ok: true });
});
