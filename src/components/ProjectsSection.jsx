import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiMaximize2 } from "react-icons/fi";
import { projects } from "../data";
import ProjectVisual from "./ProjectVisual";
import { playUiTickSound } from "../utils/sound";

const ROLE_LENSES = [
  {
    id: "all",
    label: "All Roles",
    preferredDomains: [],
    matchKeywords: []
  },
  {
    id: "swe",
    label: "Software Engineer",
    badge: "SWE FIT",
    preferredDomains: ["frontend", "fullstack-ml", "database"],
    matchKeywords: ["react", "typescript", "vite", "tailwind", "javascript", "node", "express", "flask", "mongodb", "jwt", "rest api", "html", "css", "router"]
  },
  {
    id: "data",
    label: "Data & ML Analyst",
    badge: "DATA & ML FIT",
    preferredDomains: ["analytics", "fullstack-ml", "vision", "database"],
    matchKeywords: ["python", "pandas", "numpy", "scikit-learn", "random forest", "sql", "plotly", "streamlit", "nlp", "opencv"]
  }
];

const PROJECT_CATEGORIES = [
  { id: "all", label: "All Builds", match: () => true },
  { id: "ai-ml", label: "AI & ML", match: p => p.domain === "fullstack-ml" || p.domain === "vision" },
  { id: "web", label: "Web & React", match: p => p.domain === "frontend" },
  { id: "data-iot", label: "Data & IoT", match: p => p.domain === "analytics" || p.domain === "database" }
];

export default function ProjectsSection({
  onSelectProject,
  visitorRole,
  soundEnabled
}) {
  const [roleLens, setRoleLens] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    if (!visitorRole) return;
    const lower = visitorRole.toLowerCase();
    if (lower.includes("software")) {
      setRoleLens("swe");
    } else if (lower.includes("data") || lower.includes("ml")) {
      setRoleLens("data");
    }
  }, [visitorRole]);

  const activeLensObj = ROLE_LENSES.find(r => r.id === roleLens) || ROLE_LENSES[0];
  const activeCatObj =
    PROJECT_CATEGORIES.find(c => c.id === categoryFilter) || PROJECT_CATEGORIES[0];

  const isEditorialDefault = roleLens === "all" && categoryFilter === "all";

  const filteredProjects = useMemo(() => {
    const base = projects.filter(activeCatObj.match);
    if (roleLens === "all") return base;
    return [...base].sort((a, b) => {
      const aScore = activeLensObj.preferredDomains.indexOf(a.domain);
      const bScore = activeLensObj.preferredDomains.indexOf(b.domain);
      const normA = aScore === -1 ? 99 : aScore;
      const normB = bScore === -1 ? 99 : bScore;
      return normA - normB;
    });
  }, [activeCatObj, activeLensObj, roleLens]);

  const isTechHighlighted = techLabel => {
    if (roleLens === "all") return false;
    const lower = techLabel.toLowerCase();
    return activeLensObj.matchKeywords.some(k => lower.includes(k));
  };

  const isProjectMatch = project => {
    if (roleLens === "all") return false;
    return activeLensObj.preferredDomains.includes(project.domain);
  };

  const leadProject = projects.find(p => p.layout === "lead");
  const magazineProjects = projects.filter(p => p.layout === "magazine");
  const galleryProjects = projects.filter(p => p.layout === "gallery");

  return (
    <section id="projects" className="section-block">
      <div className="section-container">
        <div className="section-header-editorial">
          <div>
            <span className="mono-eyebrow">06 · SELECTED WORKS</span>
            <h2>
              Nine genuine builds,{" "}
              <span className="serif-italic">crafted to solve real problems.</span>
            </h2>
          </div>
          <p>
            From CareerIQ, ResumeIQ, SkillVerse, and a live CSDA department CGPA
            portal to React web apps, computer vision, and SQL manufacturing
            systems.
          </p>
        </div>

        {/* Role Lens & Category Filter Controls */}
        <div className="projects-control-bar">
          <div className="projects-lens-group" role="group" aria-label="Recruiter role lens">
            <span className="projects-control-label">RECRUITER LENS:</span>
            <div className="tab-pill-row">
              {ROLE_LENSES.map(lens => (
                <button
                  key={lens.id}
                  type="button"
                  aria-pressed={roleLens === lens.id}
                  className={`tab-pill ${roleLens === lens.id ? "is-active" : ""}`}
                  onClick={() => {
                    playUiTickSound(soundEnabled);
                    setRoleLens(lens.id);
                  }}
                >
                  {lens.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-cat-group" role="tablist" aria-label="Project category filters">
            {PROJECT_CATEGORIES.map(cat => {
              const count = projects.filter(cat.match).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === cat.id}
                  className={`tab-pill ${categoryFilter === cat.id ? "is-active" : ""}`}
                  onClick={() => {
                    playUiTickSound(soundEnabled);
                    setCategoryFilter(cat.id);
                  }}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {isEditorialDefault ? (
          <>
            {/* 1. Full-Width Asymmetric Lead Project */}
            {leadProject && (
              <motion.article
                className="project-lead-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55 }}
              >
                <div>
                  <ProjectVisual project={leadProject} />
                </div>

                <div style={{ display: "grid", gap: "16px" }}>
                  <div>
                    <span className="mono-eyebrow">
                      FEATURED CASE · {leadProject.category}
                    </span>
                    <h3
                      style={{
                        margin: "10px 0 4px",
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.6rem, 3vw, 2.35rem)",
                        lineHeight: 1.05
                      }}
                    >
                      {leadProject.title}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        color: "var(--ink-muted)"
                      }}
                    >
                      {leadProject.subtitle}
                    </p>
                  </div>

                  <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.68 }}>
                    {leadProject.description}
                  </p>

                  <div className="tech-chip-row">
                    {leadProject.tech.map(t => (
                      <span key={t} className="tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions-bar">
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => onSelectProject(leadProject)}
                      data-cursor="VIEW"
                    >
                      <FiMaximize2 aria-hidden="true" />
                      <span>View Project</span>
                    </button>
                    {leadProject.github && (
                      <a
                        href={leadProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost"
                      >
                        <FiGithub aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {leadProject.demo && (
                      <a
                        href={leadProject.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                        style={{ marginLeft: "auto", padding: "9px 16px", fontSize: "0.8rem" }}
                      >
                        <span>Live Demo</span>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            )}

            {/* 2. Magazine Dual-Column Showcase with Genuine Live Screenshots */}
            <div className="project-magazine-grid">
              {magazineProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="project-magazine-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <div
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    aria-label={`Preview ${project.title}`}
                    data-cursor="PREVIEW"
                    style={{ cursor: "pointer" }}
                  >
                    <ProjectVisual project={project} />
                  </div>

                  <div className="project-body">
                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        }}
                      >
                        <span className="mono-eyebrow">{project.category}</span>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            color: "var(--ink-muted)"
                          }}
                        >
                          LIVE BUILD · {project.year}
                        </span>
                      </div>

                      <h3
                        style={{
                          margin: "10px 0 4px",
                          fontFamily: "var(--font-display)",
                          fontSize: "1.45rem"
                        }}
                      >
                        {project.title}
                      </h3>
                      <p
                        style={{
                          margin: "0 0 12px",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.76rem",
                          color: "var(--ink-muted)"
                        }}
                      >
                        {project.subtitle}
                      </p>
                      <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.93rem" }}>
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="tech-chip-row" style={{ marginBottom: "14px" }}>
                        {project.tech.map(t => (
                          <span key={t} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions-bar">
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => onSelectProject(project)}
                        >
                          View Project
                        </button>
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-ghost"
                          >
                            <FiGithub aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary"
                            style={{ marginLeft: "auto", padding: "9px 16px", fontSize: "0.8rem" }}
                          >
                            <span>Live Demo</span>
                            <FiArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* 3. Architectural 3-Column Strip for Vision, IoT & SQL Capstone */}
            <div className="project-gallery-strip">
              {galleryProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="project-compact-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.48, delay: idx * 0.08 }}
                >
                  <div
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    aria-label={`Inspect ${project.title}`}
                    data-cursor="INSPECT"
                    style={{ cursor: "pointer" }}
                  >
                    <ProjectVisual project={project} />
                  </div>

                  <div className="project-body">
                    <div>
                      <span className="mono-eyebrow">{project.category}</span>
                      <h3
                        style={{
                          margin: "8px 0 4px",
                          fontFamily: "var(--font-display)",
                          fontSize: "1.22rem"
                        }}
                      >
                        {project.title}
                      </h3>
                      <p
                        style={{
                          margin: "0 0 10px",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          color: "var(--ink-muted)"
                        }}
                      >
                        {project.subtitle}
                      </p>
                      <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-soft)" }}>
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="tech-chip-row" style={{ marginBottom: "14px" }}>
                        {project.tech.map(t => (
                          <span key={t} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="project-actions-bar">
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => onSelectProject(project)}
                        >
                          {project.screenshot ? "View Project" : "Inspect Architecture →"}
                        </button>
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-ghost"
                          >
                            <FiGithub aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary"
                            style={{ marginLeft: "auto", padding: "8px 14px", fontSize: "0.78rem" }}
                          >
                            <span>Live Demo</span>
                            <FiArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        ) : (
          /* Filtered / Role-Prioritized Grid View */
          <motion.div layout className="projects-filtered-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map(project => {
                const matched = isProjectMatch(project);
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28 }}
                    className={`project-compact-card ${matched ? "is-role-matched" : ""}`}
                  >
                    <div
                      onClick={() => onSelectProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectProject(project);
                        }
                      }}
                      aria-label={`Inspect ${project.title}`}
                      style={{ cursor: "pointer" }}
                    >
                      <ProjectVisual project={project} />
                    </div>

                    <div className="project-body">
                      <div>
                        <div className="project-filtered-head">
                          <span className="mono-eyebrow">{project.category}</span>
                          {matched && (
                            <span className="role-fit-badge">{activeLensObj.badge}</span>
                          )}
                        </div>
                        <h3
                          style={{
                            margin: "8px 0 4px",
                            fontFamily: "var(--font-display)",
                            fontSize: "1.26rem"
                          }}
                        >
                          {project.title}
                        </h3>
                        <p
                          style={{
                            margin: "0 0 10px",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.72rem",
                            color: "var(--ink-muted)"
                          }}
                        >
                          {project.subtitle} · {project.year}
                        </p>
                        <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-soft)" }}>
                          {project.description}
                        </p>
                      </div>

                      <div>
                        <div className="tech-chip-row" style={{ marginBottom: "14px" }}>
                          {project.tech.map(t => (
                            <span
                              key={t}
                              className={`tech-chip ${
                                isTechHighlighted(t) ? "is-lens-highlight" : ""
                              }`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="project-actions-bar">
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ padding: "8px 14px", fontSize: "0.78rem" }}
                            onClick={() => onSelectProject(project)}
                          >
                            View Project
                          </button>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-ghost"
                            >
                              <FiGithub aria-hidden="true" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-secondary"
                              style={{ padding: "8px 14px", fontSize: "0.78rem" }}
                            >
                              <span>Demo</span>
                              <FiArrowUpRight aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
