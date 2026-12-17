import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { FiX, FiSend, FiCheckCircle } from "react-icons/fi";
import { profile } from "../data";

export default function EnquiryModal({ open, onClose, visitorPass }) {
  const [formState, formspreeSubmit] = useForm(profile.formspreeId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [clientErrors, setClientErrors] = useState({});

  useEffect(() => {
    if (!open || !visitorPass) return;
    if (!name.trim() && visitorPass.name) setName(visitorPass.name);
    if (!email.trim() && visitorPass.email) setEmail(visitorPass.email);
  }, [open, visitorPass]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleSubmit = async event => {
    event.preventDefault();
    const errors = {};

    if (!name.trim() || name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
      return;
    }

    setClientErrors({});
    await formspreeSubmit(event);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Contact Form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            data-lenis-prevent
            style={{ padding: "clamp(20px, 3vw, 30px)" }}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close contact form"
            >
              <FiX aria-hidden="true" />
            </button>

            <span className="mono-eyebrow">CONTACT</span>
            <h3
              style={{
                margin: "8px 0 6px",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 3vw, 2.1rem)"
              }}
            >
              Get in touch
            </h3>
            <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.94rem" }}>
              Send a message about an internship, entry-level role, or collaboration.
              Messages are delivered directly via Formspree.
            </p>

            {formState.succeeded ? (
              <div
                role="status"
                style={{
                  marginTop: "24px",
                  padding: "24px",
                  borderRadius: "18px",
                  border: "1px solid rgba(34, 197, 94, 0.35)",
                  background: "rgba(34, 197, 94, 0.08)",
                  display: "grid",
                  gap: "10px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: 700 }}>
                  <FiCheckCircle aria-hidden="true" style={{ color: "#16a34a", fontSize: "1.3rem" }} />
                  <span>Message sent successfully</span>
                </div>
                <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.92rem" }}>
                  Thank you, {name || "there"}. Your message has been sent to{" "}
                  {profile.email}.
                </p>
                <div>
                  <button type="button" className="btn-primary" onClick={onClose}>
                    Return to Portfolio
                  </button>
                </div>
              </div>
            ) : (
              <form className="enquiry-form" style={{ gap: "14px", marginTop: "16px" }} onSubmit={handleSubmit} noValidate>
                <input type="hidden" name="form_source" value="Get In Touch Modal" />
                {visitorPass?.role && (
                  <input type="hidden" name="visitor_role" value={visitorPass.role} />
                )}
                <input
                  type="hidden"
                  name="_subject"
                  value={
                    subject.trim()
                      ? `${subject.trim()} — from ${name || "Visitor"}`
                      : `Portfolio Contact from ${name || "Visitor"}`
                  }
                />

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "14px"
                  }}
                >
                  <div className="enquiry-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                    {clientErrors.name && (
                      <span className="field-error">{clientErrors.name}</span>
                    )}
                    <ValidationError prefix="Name" field="name" errors={formState.errors} />
                  </div>

                  <div className="enquiry-field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                    {clientErrors.email && (
                      <span className="field-error">{clientErrors.email}</span>
                    )}
                    <ValidationError prefix="Email" field="email" errors={formState.errors} />
                  </div>
                </div>

                <div className="enquiry-field">
                  <label htmlFor="contact-subject">Subject (Optional)</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Internship opportunity, role, or quick question"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                  />
                </div>

                <div className="enquiry-field">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Write your message..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    required
                  />
                  {clientErrors.message && (
                    <span className="field-error">{clientErrors.message}</span>
                  )}
                  <ValidationError prefix="Message" field="message" errors={formState.errors} />
                </div>

                <ValidationError errors={formState.errors} />

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    paddingTop: "8px"
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      color: "var(--ink-muted)"
                    }}
                  >
                    Direct email: {profile.email}
                  </span>

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={formState.submitting}
                  >
                    <FiSend aria-hidden="true" />
                    <span>{formState.submitting ? "Sending..." : "Send Message"}</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
