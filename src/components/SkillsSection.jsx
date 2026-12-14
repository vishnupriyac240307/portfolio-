import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiAward,
  FiBarChart2,
  FiCode,
  FiCpu,
  FiDatabase,
  FiFileText,
  FiFolder,
  FiMonitor
} from "react-icons/fi";
import {
  achievements,
  certifications,
  projects,
  publications,
  skillCategories
} from "../data";
import { playUiTickSound } from "../utils/sound";

const CATEGORY_ICONS = {
  programming: FiCode,
  analytics: FiBarChart2,
  web: FiMonitor,
  databases: FiDatabase,
  tools: FiCpu
};

function getSkillTokens(skill) {
  const s = skill.toLowerCase();
  if (s.includes("react")) return ["react"];
  if (s.includes("html") || s.includes("css")) return ["html", "css", "front-end", "frontend"];
  if (s.includes("sql")) return ["sql", "database"];
  if (s.includes("excel")) return ["excel", "analytics"];
  if (s.includes("power bi")) return ["power bi", "visualization", "analytics"];
  if (s.includes("git")) return ["git", "github"];
  if (s.includes("data structures")) return ["algorithms", "codesprint", "coding"];
  if (s.includes("statistics")) return ["statistics", "analytics", "forecasting"];
  if (s.includes("data cleaning") || s.includes("visualization")) return ["analytics", "visualization", "plotly", "pandas"];
  if (s.includes("dbms") || s.includes("mysql") || s.includes("sqlite") || s.includes("mongo")) {
    return [s, "database", "sql", "mern"];
  }
  return [s.replace(/\.js$/, "")];
}

function matchesTokens(haystack, tokens) {
  const lower = haystack.toLowerCase();
  return tokens.some(tok => lower.includes(tok));
}

export default function SkillsSection({
  onSelectProject,
  onOpenDocument,
  onNavigate,
  soundEnabled
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeSkill, setActiveSkill] = useState("Python");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter(c => c.id === selectedCategory);

  const proofMatches = useMemo(() => {
    const tokens = getSkillTokens(activeSkill);
    const isGit = activeSkill.toLowerCase().includes("git");

    const matchedProjects = projects.filter(p => {
      if (isGit && p.github) return true;
      return matchesTokens(
        `${p.title} ${p.subtitle} ${p.description} ${p.tech.join(" ")}`,
        tokens
      );
    });

    const matchedCerts = certifications.filter(c =>
      matchesTokens(
        `${c.title} ${c.provider} ${c.skills.join(" ")}`,
        tokens
      )
    );

    const matchedScholarly = [
      ...publications.filter(pub =>
        matchesTokens(
          `${pub.title} ${pub.description} ${(pub.areas || []).join(" ")}`,
          tokens
        )
      ),
      ...achievements.filter(ach =>
        matchesTokens(`${ach.title} ${ach.description}`, tokens)
      )
    ];

    return {
      projects: matchedProjects,
      certs: matchedCerts,
      scholarly: matchedScholarly,
      total: matchedProjects.length + matchedCerts.length + matchedScholarly.length
    };
  }, [activeSkill]);

  const handleSelectSkill = skill => {
    playUiTickSound(soundEnabled);
    setActiveSkill(skill);
  };

  return (
    <section id="skills" className="section-block">
      <div className="section-container">
        <div className="section-header-editorial">
          <div>
            <span className="mono-eyebrow">09 · CAPABILITIES &amp; PROOF MATRIX</span>
            <h2>
              Technical toolkit,{" "}
              <span className="serif-italic">linked directly to proof.</span>
            </h2>
          </div>
          <p>
            Filter by discipline or click any skill badge below to trace every
            project, verified certificate, and publication backed by that skill.
          </p>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Skill category filters">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            className={`tab-pill ${selectedCategory === "all" ? "is-active" : ""}`}
            onClick={() => {
              playUiTickSound(soundEnabled);
              setSelectedCategory("all");
            }}
          >
            All Categories
          </button>
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`tab-pill ${selectedCategory === cat.id ? "is-active" : ""}`}
              onClick={() => {
                playUiTickSound(soundEnabled);
                setSelectedCategory(cat.id);
              }}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="skills-cluster-grid">
          {visibleCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || FiCpu;
            return (
              <motion.article
                key={cat.id}
                layout
                className="skills-cluster-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      border: "1px solid var(--border-strong)",
                      background: "var(--accent-blue-soft)",
                      color: "var(--accent-blue)",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "1.1rem"
                    }}
                  >
                    <Icon aria-hidden="true" />
                  </motion.div>
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-display)",
                        fontSize: "1.16rem"
                      }}
                    >
                      {cat.title}
                    </h3>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-soft)" }}>
                  {cat.description}
                </p>

                <div className="skills-pill-cloud">
                  {cat.skills.map(skill => {
                    const isSelected = activeSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        aria-pressed={isSelected}
                        className={`magnetic-skill-pill is-interactive ${
                          isSelected ? "is-selected" : ""
                        }`}
                        onClick={() => handleSelectSkill(skill)}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Connected Skill-to-Proof Constellation Panel */}
        <div className="constellation-shell" aria-live="polite">
          <div className="constellation-header">
            <div>
              <span className="cert-kicker" style={{ marginBottom: "6px" }}>
                SKILL → PROOF CONSTELLATION
              </span>
              <h3 className="constellation-hub-title">
                <span>Selected Skill Node:</span>{" "}
                <strong>{activeSkill}</strong>
              </h3>
            </div>
            <span className="cert-count-badge">
              {proofMatches.total} {proofMatches.total === 1 ? "Proof" : "Proofs"}
            </span>
          </div>

          {/* Animated Fiber-Optic Connector Lines */}
          <svg
            key={activeSkill}
            className="constellation-wires"
            viewBox="0 0 900 54"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <circle cx="450" cy="8" r="5" fill="#5b8cff" />
            {[
              { d: "M450 8 C 450 32, 150 22, 150 50", active: proofMatches.projects.length > 0 },
              { d: "M450 8 L 450 50", active: proofMatches.certs.length > 0 },
              { d: "M450 8 C 450 32, 750 22, 750 50", active: proofMatches.scholarly.length > 0 }
            ].map((wire, i) => (
              <motion.path
                key={i}
                d={wire.d}
                fill="none"
                stroke={wire.active ? "#5b8cff" : "rgba(244, 241, 234, 0.14)"}
                strokeWidth={wire.active ? "2" : "1"}
                strokeDasharray={wire.active ? "0" : "4 4"}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </svg>

          <div className="constellation-columns">
            {/* Column 1: Matching Projects */}
            <div className="constellation-col">
              <div className="constellation-col-head">
                <FiFolder aria-hidden="true" />
                <span>PROJECTS BUILT ({proofMatches.projects.length})</span>
              </div>
              {proofMatches.projects.length === 0 ? (
                <p className="constellation-empty">Applied across core CS / coursework modules.</p>
              ) : (
                <div className="constellation-items">
                  {proofMatches.projects.map(proj => (
                    <button
                      key={proj.id}
                      type="button"
                      className="constellation-proof-item"
                      onClick={() => onSelectProject?.(proj)}
                    >
                      <div>
                        <strong>{proj.title}</strong>
                        <span>{proj.category} · {proj.year}</span>
                      </div>
                      <FiArrowUpRight aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Column 2: Matching Verified Certifications */}
            <div className="constellation-col">
              <div className="constellation-col-head">
                <FiFileText aria-hidden="true" />
                <span>VERIFIED CERTIFICATES ({proofMatches.certs.length})</span>
              </div>
              {proofMatches.certs.length === 0 ? (
                <p className="constellation-empty">Reinforced through hands-on project execution.</p>
              ) : (
                <div className="constellation-items">
                  {proofMatches.certs.map(cert => (
                    <button
                      key={cert.id}
                      type="button"
                      className="constellation-proof-item"
                      onClick={() => onOpenDocument?.(cert)}
                    >
                      <div>
                        <strong>{cert.title}</strong>
                        <span>{cert.provider} · {cert.issueDate || cert.year}</span>
                      </div>
                      <FiArrowUpRight aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Column 3: Matching Research & Achievements */}
            <div className="constellation-col">
              <div className="constellation-col-head">
                <FiAward aria-hidden="true" />
                <span>RESEARCH &amp; HONORS ({proofMatches.scholarly.length})</span>
              </div>
              {proofMatches.scholarly.length === 0 ? (
                <p className="constellation-empty">Practiced across academic &amp; lab work.</p>
              ) : (
                <div className="constellation-items">
                  {proofMatches.scholarly.map(item => (
                    <button
                      key={item.title}
                      type="button"
                      className="constellation-proof-item"
                      onClick={() => {
                        if (item.paperFile || item.file) {
                          onOpenDocument?.(
                            item.paperFile
                              ? {
                                  provider: item.organization,
                                  title: item.title,
                                  type: item.type,
                                  issueDate: item.publishedDate || item.year,
                                  credentialId: item.doi ? `DOI ${item.doi}` : undefined,
                                  verifyUrl: item.paperExternalUrl,
                                  verifyLabel: "IARJSET Source PDF",
                                  file: item.paperFile
                                }
                              : item
                          );
                        } else {
                          onNavigate?.("achievements");
                        }
                      }}
                    >
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.organization || item.metric || item.year}</span>
                      </div>
                      <FiArrowUpRight aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
