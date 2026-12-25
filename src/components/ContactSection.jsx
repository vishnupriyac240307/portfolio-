import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiMail,
  FiDownload,
  FiMessageSquare
} from "react-icons/fi";
import { profile } from "../data";

export default function ContactSection({ onOpenEnquiry }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures on insecure origins
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="section-container">
        <motion.div
          className="contact-editorial-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="mono-eyebrow">10 · COLLABORATION &amp; OPPORTUNITIES</span>
            <h2 className="contact-headline">
              LET&apos;S BUILD{" "}
              <span className="serif-italic">something meaningful.</span>
            </h2>
            <p
              style={{
                margin: "0 0 26px",
                color: "var(--ink-soft)",
                maxWidth: "48ch",
                fontSize: "1.02rem"
              }}
            >
              {profile.availability}. Reach out for Software Developer or Data
              Analyst internships, entry-level roles, or collaborative builds.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <button
                type="button"
                className="btn-primary"
                onClick={onOpenEnquiry}
                data-cursor="CONTACT"
              >
                <FiMessageSquare aria-hidden="true" />
                <span>Send a Message</span>
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="btn-secondary"
              >
                <FiMail aria-hidden="true" />
                <span>Email Directly</span>
              </a>

              <button
                type="button"
                className="btn-ghost"
                onClick={handleCopyEmail}
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <span>{copied ? "Email Copied" : "Copy Email"}</span>
              </button>
            </div>
          </div>

          <div className="contact-channels">
            <a
              href={`mailto:${profile.email}`}
              className="contact-channel-item"
            >
              <div>
                <span className="mono-eyebrow">EMAIL</span>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>{profile.email}</div>
              </div>
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-channel-item"
            >
              <div>
                <span className="mono-eyebrow">LINKEDIN</span>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>
                  in/vishnupriyachinnasamy
                </div>
              </div>
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="contact-channel-item"
            >
              <div>
                <span className="mono-eyebrow">GITHUB</span>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>
                  github.com/vishnupriyac240307
                </div>
              </div>
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <a
              href={profile.resumeUrl}
              download
              className="contact-channel-item"
            >
              <div>
                <span className="mono-eyebrow">CURRICULUM VITAE</span>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>
                  Download Resume (PDF)
                </div>
              </div>
              <FiDownload aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
