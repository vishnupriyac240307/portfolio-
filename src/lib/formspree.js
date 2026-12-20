import { profile } from "../data";

const FORMSPREE_ENDPOINT = `https://formspree.io/f/${profile.formspreeId}`;

/**
 * Sends a structured visitor check-in alert to Vishnu Priya's configured
 * Formspree endpoint (`profile.formspreeId` -> `vishnupriya.c.240307@gmail.com`).
 */
export async function sendPassportFormspreeAlert({ name, email, role, company }) {
  const timestampIst = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date());

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      _subject: `Portfolio Passport Check-In: ${name} (${role})`,
      _replyto: email,
      form_source: "Visitor Passport Gate",
      name,
      email,
      role,
      company: company || "Not specified",
      checked_in_ist: timestampIst
    })
  });

  if (!response.ok) {
    let reason = "Unable to deliver email notification via Formspree.";
    try {
      const payload = await response.json();
      if (payload?.error) reason = payload.error;
    } catch {
      // Ignore JSON parse fallback errors
    }
    throw new Error(reason);
  }
}
