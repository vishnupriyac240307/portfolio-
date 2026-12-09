import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { FiX, FiSend, FiCheckCircle } from "react-icons/fi";
import { profile } from "../data";

const PROJECT_TYPES = [
  "Web Application",
  "Data Analytics / Power BI",
  "AI / Machine Learning",
  "Internship / Entry-Level Role",
  "Research / Collaboration"
];

const BUDGET_OPTIONS = [
  "Not applicable (Role / Internship)",
  "Academic / Open Source Collaboration",
  "Under ₹25,000 / Starter Scope",
  "₹25,000 – ₹75,000 / Full Build",
  "Custom / To Be Discussed"
];

export default function EnquiryModal({ open, onClose }) {
  const [formState, formspreeSubmit] = useForm(profile.formspreeId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [clientErrors, setClientErrors] = useState({});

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
      errors.message = "Please include at least 10 characters describing your enquiry.";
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
          aria-label="Project Enquiry Form"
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
              aria-label="Close enquiry modal"
            >
              <FiX aria-hidden="true" />
            </button>

            <span className="mono-eyebrow">PROJECT &amp; ROLE ENQUIRY</span>
            <h3
              style={{
                margin: "8px 0 6px",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 3vw, 2.1rem)"
              }}
            >
              Start a conversation
            </h3>
            <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.94rem" }}>
              Share details about an internship, entry-level role, analytics
              project, or web build. Messages are delivered directly via Formspree.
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
                  <span>Enquiry submitted successfully</span>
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
              <form className="enquiry-form" style={{ gap: "12px", marginTop: "14px" }} onSubmit={handleSubmit} noValidate>
                <input
                  type="hidden"
                  name="_subject"
                  value={`Portfolio Enquiry (${projectType}) from ${name || "Visitor"}`}
                />
                <input type="hidden" name="projectType" value={projectType} />

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "14px"
                  }}
                >
                  <div className="enquiry-field">
                    <label htmlFor="enquiry-name">Full Name *</label>
                    <input
                      id="enquiry-name"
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
                    <label htmlFor="enquiry-email">Email Address *</label>
                    <input
                      id="enquiry-email"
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
                  <label>Project / Opportunity Type</label>
                  <div className="enquiry-type-grid">
                    {PROJECT_TYPES.map(type => (
                      <button
                        key={type}
                        type="button"
                        className={`enquiry-type-chip ${
                          projectType === type ? "is-selected" : ""
                        }`}
                        onClick={() => setProjectType(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-budget">
                    Project Budget / Engagement Scope (Optional)
                  </label>
                  <select
                    id="enquiry-budget"
                    name="budget"
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                  >
                    <option value="">Select an optional scope or skip</option>
                    {BUDGET_OPTIONS.map(opt => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-message">Project Description *</label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={3}
                    placeholder="Tell me about the role, dataset, application idea, or timeline..."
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
                    <span>{formState.submitting ? "Sending..." : "Send Enquiry"}</span>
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
