"use server";

import { works } from "@/content/works";

export type FormState = {
  status: "idle" | "success" | "error" | "fallback";
  message?: string;
  /** Pre-written message the visitor can send via another channel when email isn't configured */
  draft?: string;
  fields?: Record<string, string>;
};

const topics: Record<string, string> = {
  general: "General question",
  commission: "Commission a work",
  exhibition: "Exhibition / gallery",
  press: "Press / collaboration",
};

function topicLabel(topic: string) {
  return works.find((w) => w.slug === topic)?.title ?? topics[topic] ?? "General question";
}

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

async function deliver(subject: string, text: string, replyTo: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  if (!key || !to) return "unconfigured" as const;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: replyTo,
      subject,
      text,
    }),
  });
  return res.ok ? ("sent" as const) : ("failed" as const);
}

export async function submitInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const fields = {
    name: get("name"),
    email: get("email"),
    country: get("country"),
    topic: get("topic") || "general",
    message: get("message"),
  };

  // Honeypot: silently accept bots
  if (get("company")) return { status: "success", message: "Thank you!" };

  if (fields.name.length < 2) return { status: "error", message: "Please add your name.", fields };
  if (!emailOk(fields.email))
    return { status: "error", message: "Please enter a valid email address.", fields };
  if (fields.message.length > 4000)
    return { status: "error", message: "Your message is a little long. Please shorten it.", fields };

  const about = topicLabel(fields.topic);
  const draft = [
    `Hello Femi, I'm ${fields.name}${fields.country ? ` from ${fields.country}` : ""}.`,
    `I'm interested in: ${about}.`,
    fields.message,
    `You can reach me at ${fields.email}.`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const result = await deliver(`New inquiry: ${about}, from ${fields.name}`, draft, fields.email);

  if (result === "sent") {
    return {
      status: "success",
      message: `Thank you, ${fields.name.split(" ")[0]}. Your inquiry about “${about}” has been received. You’ll hear back personally, soon.`,
    };
  }
  return {
    status: "fallback",
    message: "Almost there. Send your message directly using one of the options below.",
    draft,
    fields,
  };
}

export async function joinCollectorsList(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  if (String(formData.get("company") ?? "")) return { status: "success" };
  if (!emailOk(email)) return { status: "error", message: "Please enter a valid email." };

  const result = await deliver(
    "New collector list sign-up",
    `${email} would like first access to new works.`,
    email,
  );
  if (result === "sent")
    return { status: "success", message: "You’re on the list. New works will reach you first." };
  return {
    status: "fallback",
    message: "Follow on Instagram for first looks at new works.",
    draft: `Hello Femi, please add me (${email}) to your collector list for first access to new works.`,
  };
}
