import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiAward, FiBookOpen, FiFileText, FiX } from "react-icons/fi";
import {
  publications,
  certifications,
  membership,
  achievements
} from "../data";

const CERT_FILTERS = ["All", "Analytics", "AI & Development", "Security & Cloud"];

export default function RecognitionSection() {
  const [certFilter, setCertFilter] = useState("All");
  const [previewImage, setPreviewImage] = useState(null);

  const filteredCerts =
    certFilter === "All"
      ? certifications
      : certifications.filter(c => c.category === certFilter);

  return (
    <section id="achievements" className="section-block">
      <div className="section-container">
        <div className="section-header-editorial">
          <div>
            <span className="mono-eyebrow">HONORS, PUBLICATIONS &amp; CREDENTIALS</span>
            <h2>
              Achievements &amp;{" "}
              <span className="serif-italic">verified milestones.</span>
            </h2>
          </div>
          <p>
            Academic distinctions, peer-reviewed publications, IEEE Student
            Membership, and 10 verified industry &amp; skill certifications.
          </p>
        </div>

        {/* 1. Honors & Achievements — Always Prominently Visible */}
        <div style={{ marginBottom: "18px" }}>
          <span className="mono-eyebrow">ACADEMIC HONORS &amp; ACHIEVEMENTS</span>
        </div>
        <div className="achievements-grid">
          {achievements.map((item, idx) => (
            <motion.article
              key={item.title}
              className="achievement-highlight-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
            >
              <div>
                <div className="achievement-metric-badge">
                  <FiAward aria-hidden="true" />
                  <span>{item.metric}</span>
                </div>
                <h3
                  style={{
                    margin: "16px 0 8px",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.28rem"
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.93rem" }}>
                  {item.description}
                </p>
              </div>

              {item.file && (
                <a
                  href={item.file}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                  style={{ alignSelf: "flex-start" }}
                >
                  <span>View Achievement Certificate</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </motion.article>
          ))}
        </div>

        {/* 2. IEEE Membership Banner */}
        <div className="ieee-banner">
          <div className="ieee-emblem" aria-hidden="true">
            {membership.organization}
          </div>
          <div>
            <span className="mono-eyebrow">
              PROFESSIONAL MEMBERSHIP · {membership.subsection}
            </span>
            <h3
              style={{
                margin: "6px 0",
                fontFamily: "var(--font-display)",
                fontSize: "1.35rem"
              }}
            >
              {membership.title} — Member #{membership.memberNumber}
            </h3>
            <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.92rem" }}>
              {membership.description} ({membership.validity})
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a
              className="btn-ghost"
              href={membership.card}
              target="_blank"
              rel="noreferrer"
            >
              Membership Card <FiArrowUpRight aria-hidden="true" />
            </a>
            <a
              className="btn-ghost"
              href={membership.certificate}
              target="_blank"
              rel="noreferrer"
            >
              Certificate <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3. Research & Publications — Always Visible */}
        <div style={{ marginBottom: "18px" }}>
          <span className="mono-eyebrow">RESEARCH &amp; PUBLICATIONS</span>
        </div>
        <div className="publications-split">
          {publications.map(pub => (
            <article key={pub.title} className="cred-card">
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <span className="mono-eyebrow">
                    <FiBookOpen aria-hidden="true" /> {pub.type}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>
                    {pub.year}
                  </span>
                </div>
                <h4>{pub.title}</h4>
                <p
                  style={{
                    margin: "0 0 6px",
                    fontSize: "0.86rem",
                    color: "var(--accent-lavender)",
                    fontWeight: 500
                  }}
                >
                  {pub.organization}
                  {pub.isbn ? ` · ISBN ${pub.isbn}` : ""}
                </p>
                {pub.bookTitle && (
                  <p
                    style={{
                      margin: "0 0 8px",
                      fontSize: "0.82rem",
                      fontStyle: "italic",
                      color: "var(--ink-muted)"
                    }}
                  >
                    {pub.bookTitle}
                  </p>
                )}
                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                  {pub.description}
                </p>
                {pub.areas && (
                  <div className="tech-chip-row" style={{ marginTop: "12px" }}>
                    {pub.areas.map(area => (
                      <span key={area} className="tech-chip">
                        {area}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* 4. Verified Certifications (10) */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "14px",
            marginBottom: "22px"
          }}
        >
          <span className="mono-eyebrow">
            VERIFIED CERTIFICATIONS ({filteredCerts.length})
          </span>
          <div className="tab-pill-row">
            {CERT_FILTERS.map(filter => (
              <button
                key={filter}
                type="button"
                className={`tab-pill ${certFilter === filter ? "is-active" : ""}`}
                onClick={() => setCertFilter(filter)}
                style={{ fontSize: "0.76rem", padding: "7px 13px" }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="cred-grid">
          {filteredCerts.map(cert => {
            const isImage = cert.file.endsWith(".png");
            return (
              <article key={cert.title} className="cred-card">
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px"
                    }}
                  >
                    <span className="mono-eyebrow">{cert.provider}</span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.7rem",
                        color: "var(--ink-muted)"
                      }}
                    >
                      {cert.year}
                    </span>
                  </div>
                  <h4>{cert.title}</h4>
                  <p
                    style={{
                      margin: "0 0 12px",
                      fontSize: "0.84rem",
                      color: "var(--ink-muted)"
                    }}
                  >
                    {cert.type}
                  </p>
                  <div className="tech-chip-row">
                    {cert.skills.map(s => (
                      <span key={s} className="tech-chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "12px",
                    borderTop: "1px solid var(--border)"
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      color: "var(--ink-muted)"
                    }}
                  >
                    <FiFileText
                      aria-hidden="true"
                      style={{ verticalAlign: "middle", marginRight: "4px" }}
                    />
                    Verified Credential
                  </span>
                  {isImage ? (
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => setPreviewImage(cert)}
                      style={{ padding: "6px 12px", fontSize: "0.76rem" }}
                    >
                      Preview Certificate
                    </button>
                  ) : (
                    <a
                      href={cert.file}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost"
                      style={{ padding: "6px 12px", fontSize: "0.76rem" }}
                    >
                      View PDF <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Inline Image Preview Modal for PNG Certificates */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            className="modal-backdrop"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={previewImage.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
          >
            <motion.div
              className="modal-panel"
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setPreviewImage(null)}
                aria-label="Close certificate preview"
              >
                <FiX aria-hidden="true" />
              </button>
              <span className="mono-eyebrow">{previewImage.provider}</span>
              <h3 style={{ margin: "6px 0 16px", fontFamily: "var(--font-display)" }}>
                {previewImage.title}
              </h3>
              <img
                src={previewImage.file}
                alt={`${previewImage.title} certificate`}
                style={{ borderRadius: "14px", border: "1px solid var(--border)" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
