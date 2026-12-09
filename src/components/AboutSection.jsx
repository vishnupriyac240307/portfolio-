import { useState } from "react";
import { motion } from "framer-motion";
import { profile, journeyChapters } from "../data";

export default function AboutSection() {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const currentChapter = journeyChapters[activeChapterIdx] || journeyChapters[0];

  return (
    <section id="about" className="section-block">
      <div className="section-container">
        <div className="section-header-editorial">
          <div>
            <span className="mono-eyebrow">05 · STORY &amp; EDUCATION</span>
            <h2>
              Grounded in fundamentals,{" "}
              <span className="serif-italic">driven by curiosity.</span>
            </h2>
          </div>
          <p>
            Final-year B.Sc. Computer Science with Data Analytics student in
            Coimbatore—combining full-stack web engineering, Python &amp; SQL
            analytics, and academic rigor.
          </p>
        </div>

        <div className="about-split-layout">
          {/* Sticky Editorial Biography Column */}
          <div className="about-sticky-col">
            <h3 className="about-lead-quote">
              &ldquo;{profile.editorialStatement}&rdquo;
            </h3>

            <div className="about-prose">
              <p>
                I am a final-year B.Sc. Computer Science with Data Analytics
                student at KPR College of Arts, Science and Research,
                Coimbatore, maintaining a 90.5% academic aggregate. My core
                interests span software development, data analysis, computer
                vision, and cybersecurity trends.
              </p>
              <p>
                My technical foundation spans Python, SQL, React.js, JavaScript,
                HTML, CSS, Power BI, MS Excel, GitHub, and OpenCV. Whether
                designing a machine-learning career readiness platform in Flask
                and scikit-learn or tracking garment manufacturing inventory in
                SQL, I approach problems by structuring data cleanly first and
                building intuitive interfaces around it.
              </p>
              <p>
                I enjoy building practical digital solutions—from real-time
                driver drowsiness alerts to responsive study planners—and I am
                actively seeking internships and entry-level roles as a Software
                Developer or Data Analyst.
              </p>
            </div>

            <div className="about-stats-grid">
              <div className="about-stat-box">
                <strong>90.5%</strong>
                <span>B.Sc. Aggregate</span>
              </div>
              <div className="about-stat-box">
                <strong>8</strong>
                <span>Real Projects</span>
              </div>
              <div className="about-stat-box">
                <strong>3</strong>
                <span>Publications</span>
              </div>
              <div className="about-stat-box">
                <strong>10</strong>
                <span>Certifications</span>
              </div>
            </div>
          </div>

          {/* Interactive Journey Timeline Column */}
          <div>
            <div className="journey-header-bar">
              <div>
                <span className="mono-eyebrow">ACADEMIC &amp; PRACTICAL TIMELINE</span>
                <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "var(--ink-soft)" }}>
                  Hover or select any chapter to inspect
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="journey-odometer">{currentChapter.year}</div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: "var(--ink-muted)"
                  }}
                >
                  0{activeChapterIdx + 1}/0{journeyChapters.length}
                </span>
              </div>
            </div>

            <div className="journey-cards-stack">
              {journeyChapters.map((chapter, idx) => {
                const isCurrent = activeChapterIdx === idx;
                return (
                  <motion.article
                    key={chapter.title}
                    className={`journey-card ${isCurrent ? "is-current" : ""}`}
                    onMouseEnter={() => setActiveChapterIdx(idx)}
                    onClick={() => setActiveChapterIdx(idx)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                  >
                    <div className="journey-dot" aria-hidden="true" />
                    <div className="journey-card-meta">
                      <span className="mono-eyebrow">
                        {chapter.badge} · {chapter.period}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background: "var(--accent-blue-soft)",
                          color: "var(--accent-blue)",
                          fontWeight: 600
                        }}
                      >
                        {chapter.metric}
                      </span>
                    </div>

                    <h3>{chapter.title}</h3>
                    <p className="journey-inst">{chapter.institution}</p>
                    <p>{chapter.description}</p>

                    {chapter.highlights && (
                      <ul className="journey-bullets">
                        {chapter.highlights.map(bullet => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    <div className="tech-chip-row" style={{ marginTop: "14px" }}>
                      {chapter.tech.map(t => (
                        <span key={t} className="tech-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
