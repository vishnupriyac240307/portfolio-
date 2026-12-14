import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiFileText,
  FiShield
} from "react-icons/fi";
import {
  certificationCategories,
  certifications,
  publications,
  membership,
  achievements
} from "../data";
import {
  playModalCloseSound,
  playModalOpenSound,
  playUiTickSound
} from "../utils/sound";
import PublicationDetailsModal from "./PublicationDetailsModal";

const applyFoilTilt = event => {
  if (
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return;
  }
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (event.clientX - rect.left) / Math.max(rect.width, 1);
  const py = (event.clientY - rect.top) / Math.max(rect.height, 1);
  const tiltY = (px - 0.5) * 4.5;
  const tiltX = (0.5 - py) * 3.5;

  el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
  el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
  el.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
  el.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);
  el.style.setProperty("--sheen-alpha", "1");
};

const resetFoilTilt = event => {
  const el = event.currentTarget;
  el.style.setProperty("--tilt-x", "0deg");
  el.style.setProperty("--tilt-y", "0deg");
  el.style.setProperty("--sheen-alpha", "0");
};

export default function RecognitionSection({ onOpenDocument, soundEnabled }) {
  const [certFilter, setCertFilter] = useState("All");
  const [selectedPublication, setSelectedPublication] = useState(null);

  const filteredCerts =
    certFilter === "All"
      ? certifications
      : certifications.filter(c => c.category === certFilter);

  const countByCategory = cat =>
    cat === "All"
      ? certifications.length
      : certifications.filter(c => c.category === cat).length;

  return (
    <>
      {/* ====================================================================
          SECTION 06A — VERIFIED CERTIFICATIONS (Category-Filtered Gallery)
          ==================================================================== */}
      <section id="certifications" className="section-block">
        <div className="section-container">
          <div className="cert-gallery-shell">
            <div className="cert-gallery-header">
              <div>
                <span className="cert-kicker">
                  VERIFIED CREDENTIALS · INDUSTRY &amp; ACADEMIC TRAINING
                </span>
                <div className="cert-heading-row">
                  <h2 className="cert-main-heading">VERIFIED CERTIFICATIONS</h2>
                  <span
                    className="cert-count-badge"
                    aria-label={`${filteredCerts.length} certificates displayed`}
                  >
                    {filteredCerts.length}
                  </span>
                </div>
              </div>

              <p className="cert-header-summary">
                Showing <strong>{filteredCerts.length}</strong> of{" "}
                <strong>{certifications.length}</strong> verified credentials across cloud, AI,
                data analytics, full-stack engineering, and responsible AI.
              </p>
            </div>

            {/* Category Filter Navigation */}
            <div
              className="cert-filter-scroll"
              role="tablist"
              aria-label="Certification categories"
            >
              <div className="cert-filter-row">
                {certificationCategories.map(category => {
                  const isActive = certFilter === category;
                  const categoryCount = countByCategory(category);
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`cert-filter-pill ${isActive ? "is-active" : ""}`}
                      onClick={() => {
                        playUiTickSound(soundEnabled);
                        setCertFilter(category);
                      }}
                    >
                      <span>{category}</span>
                      <span className="cert-pill-count">{categoryCount}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtered Certificate Gallery */}
            <motion.div layout className="cert-cards-grid">
              <AnimatePresence mode="popLayout">
                {filteredCerts.map(cert => (
                  <motion.article
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`cert-card-dark ${cert.priority ? "is-priority" : ""}`}
                  >
                    <div className="cert-card-top">
                      <div className="cert-card-meta-row">
                        <span className="cert-issuer-label">{cert.provider}</span>
                        {cert.priority && (
                          <span className="cert-priority-tag">
                            <FiShield aria-hidden="true" />
                            <span>Foundational</span>
                          </span>
                        )}
                      </div>

                      <h3 className="cert-card-title">{cert.title}</h3>

                      <div className="cert-card-type-row">
                        <span>{cert.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.issueDate || cert.year}</span>
                      </div>

                      {cert.credentialId && (
                        <div className="cert-credential-id" title={`Credential ID: ${cert.credentialId}`}>
                          ID: {cert.credentialId}
                        </div>
                      )}

                      <div className="cert-skills-list">
                        {cert.skills.slice(0, 4).map(skill => (
                          <span key={skill} className="cert-skill-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="cert-card-footer">
                      <span className="cert-verified-note">
                        <FiCheckCircle aria-hidden="true" />
                        <span>Verified PDF</span>
                      </span>

                      <button
                        type="button"
                        className="cert-view-btn"
                        onClick={() => onOpenDocument?.(cert)}
                      >
                        <FiFileText aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 06B — ACHIEVEMENTS & RESEARCH (Separate Outside Filters)
          ==================================================================== */}
      <section id="achievements" className="section-block">
        <div className="section-container">
          <div className="section-header-editorial">
            <div>
              <span className="mono-eyebrow">COMPETITIVE RANKINGS, HONORS &amp; SCHOLARLY WORK</span>
              <h2>ACHIEVEMENTS &amp; RESEARCH</h2>
            </div>
            <p>
              National coding recognition, academic distinctions, peer-reviewed research
              publications, and active IEEE Student Membership.
            </p>
          </div>

          {/* 1. Competitive & Academic Achievements */}
          <div style={{ marginBottom: "16px" }}>
            <span className="mono-eyebrow">ACHIEVEMENTS &amp; ACADEMIC HONORS</span>
          </div>
          <div className="achievements-research-grid">
            {achievements.map((item, idx) => (
              <motion.article
                key={item.title}
                className={`achievement-feature-card ${item.featured ? "is-featured" : ""}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div>
                  <div className="achievement-card-head">
                    <span className="achievement-metric-badge">
                      <FiAward aria-hidden="true" />
                      <span>{item.metric}</span>
                    </span>
                    {item.year && <span className="achievement-year-tag">{item.year}</span>}
                  </div>

                  {item.context && (
                    <p className="achievement-context-line">{item.context}</p>
                  )}

                  <h3 className="achievement-card-title">{item.title}</h3>

                  {item.provider && (
                    <p className="achievement-provider-line">{item.provider}</p>
                  )}

                  <p className="achievement-card-desc">{item.description}</p>
                </div>

                {item.file && (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ alignSelf: "flex-start" }}
                    onClick={() => onOpenDocument?.(item)}
                  >
                    <span>View Certificate</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </button>
                )}
              </motion.article>
            ))}
          </div>

          {/* 2. Research Publications */}
          <div style={{ marginBottom: "16px" }}>
            <span className="mono-eyebrow">RESEARCH PUBLICATIONS &amp; BOOK CHAPTERS</span>
          </div>
          <div className="research-cards-grid">
            {publications.map(pub => {
              const isSpecimen = Boolean(pub.featured || pub.chapterFeatured);
              return (
              <article
                key={pub.title}
                className={`research-card ${pub.featured ? "is-featured" : ""} ${
                  pub.chapterFeatured ? "is-featured is-chapter" : ""
                } ${isSpecimen ? "is-foil-specimen" : ""}`}
                onMouseMove={isSpecimen ? applyFoilTilt : undefined}
                onMouseLeave={isSpecimen ? resetFoilTilt : undefined}
              >
                <div>
                  <div className="research-card-top">
                    <div className="research-type-badges">
                      <span className="mono-eyebrow">
                        <FiBookOpen aria-hidden="true" /> {pub.type}
                      </span>
                      {pub.chapterNumber && (
                        <span className="research-chapter-badge">
                          CHAPTER {pub.chapterNumber}
                        </span>
                      )}
                    </div>
                    <span className="achievement-year-tag">
                      {pub.publishedDate || pub.year}
                      {pub.edition ? ` · ${pub.edition}` : ""}
                    </span>
                  </div>

                  <h3 className="research-card-title">{pub.title}</h3>

                  {pub.author && (
                    <div className="research-author-line">
                      <strong>{pub.author}</strong>
                      {pub.institution ? <span> · {pub.institution}</span> : null}
                    </div>
                  )}

                  <p className="research-org-line">
                    {pub.organization}
                    {pub.isbn ? ` · ISBN ${pub.isbn}` : ""}
                    {pub.issn ? ` · ${pub.issn}` : ""}
                    {pub.impactFactor ? ` · Impact Factor ${pub.impactFactor}` : ""}
                  </p>

                  {pub.doi && (
                    <div className="research-doi-pill">
                      <span>DOI: {pub.doi}</span>
                    </div>
                  )}

                  {!pub.doi && pub.isbn && (
                    <div className="research-doi-pill">
                      <span>ISBN: {pub.isbn}</span>
                    </div>
                  )}

                  {pub.bookTitle && (
                    <p className="research-booktitle">
                      Book: {pub.bookTitle}
                    </p>
                  )}

                  <p className="research-desc">{pub.description}</p>

                  {pub.areas && (
                    <div className="tech-chip-row" style={{ marginTop: "14px" }}>
                      {pub.areas.map(area => (
                        <span key={area} className="tech-chip">
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {(pub.paperFile || pub.file || pub.hasDetailsModal) && (
                  <div className="research-actions-row">
                    {pub.paperFile && (
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ padding: "10px 18px", fontSize: "0.82rem" }}
                        onClick={() =>
                          onOpenDocument?.({
                            provider: pub.organization,
                            title: pub.title,
                            type: "Published Research Paper",
                            issueDate: pub.publishedDate || pub.year,
                            credentialId: pub.doi ? `DOI ${pub.doi}` : undefined,
                            verifyUrl: pub.paperExternalUrl,
                            verifyLabel: "IARJSET Source PDF",
                            file: pub.paperFile
                          })
                        }
                      >
                        <FiBookOpen aria-hidden="true" />
                        <span>Read Paper (DOI)</span>
                      </button>
                    )}
                    {pub.file && (
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ padding: "10px 16px", fontSize: "0.82rem" }}
                        onClick={() => onOpenDocument?.(pub)}
                      >
                        <FiFileText aria-hidden="true" />
                        <span>Publication Certificate</span>
                      </button>
                    )}
                    {pub.hasDetailsModal && (
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ padding: "10px 18px", fontSize: "0.82rem" }}
                        onClick={() => {
                          playModalOpenSound(soundEnabled);
                          setSelectedPublication(pub);
                        }}
                      >
                        <FiBookOpen aria-hidden="true" />
                        <span>View Publication Details</span>
                      </button>
                    )}
                  </div>
                )}
              </article>
              );
            })}
          </div>

          {/* 3. IEEE Professional Membership Banner */}
          <div className="ieee-banner" style={{ marginBottom: 0 }}>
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
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  onOpenDocument?.({
                    provider: `${membership.organization} · ${membership.subsection}`,
                    title: `${membership.title} Card (#${membership.memberNumber})`,
                    type: "Membership Credential",
                    year: membership.year,
                    file: membership.card
                  })
                }
              >
                Membership Card <FiArrowUpRight aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  onOpenDocument?.({
                    provider: `${membership.organization} · ${membership.subsection}`,
                    title: `${membership.title} Certificate`,
                    type: "Membership Certificate",
                    year: membership.year,
                    file: membership.certificate
                  })
                }
              >
                Certificate <FiArrowUpRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <PublicationDetailsModal
        publication={selectedPublication}
        onClose={() => {
          playModalCloseSound(soundEnabled);
          setSelectedPublication(null);
        }}
      />
    </>
  );
}
