import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiMaximize2, FiStar } from "react-icons/fi";
import { projects } from "../data";
import ProjectVisual from "./ProjectVisual";
import { playUiTickSound } from "../utils/sound";
import { formatRepoUpdated, useGitHubRepoMap } from "../utils/githubRepos";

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
    matchKeywords: [
      "react",
      "typescript",
      "vite",
      "tailwind",
      "javascript",
      "web development",
      "responsive ui",
      "authentication",
      "node",
      "express",
      "flask",
      "mongodb",
      "jwt",
      "rest api",
      "html",
      "css",
      "router"
    ]
  },
  {
    id: "data",
    label: "Data & ML Analyst",
    badge: "DATA & ML FIT",
    preferredDomains: ["analytics", "fullstack-ml", "vision", "database"],
    matchKeywords: [
      "python",
      "pandas",
      "numpy",
      "scikit-learn",
      "random forest",
      "sql",
      "nlp",
      "opencv"
    ]
  }
];

const PROJECT_CATEGORIES = [
  { id: "all", label: "All Builds", match: () => true },
  {
    id: "ai-ml",
    label: "AI & ML",
    match: p => p.domain === "fullstack-ml" || p.domain === "vision"
  },
  {
    id: "web",
    label: "Web & React",
    match: p => p.domain === "frontend"
  },
  {
    id: "data-iot",
    label: "Data & IoT",
    match: p => p.domain === "analytics" || p.domain === "database"
  }
];

export default function ProjectsSection({
  onSelectProject,
  visitorRole,
  soundEnabled
}) {
  const [roleLens, setRoleLens] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const { getRepoMeta } = useGitHubRepoMap();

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

        {/* Unified Full-Width Editorial Project Showcase */}
        <motion.div layout className="projects-lead-stack">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const matched = isProjectMatch(project);
              const repoMeta = getRepoMeta(project.github);
              const updatedLabel = formatRepoUpdated(repoMeta?.updatedAt);
              const eyebrowText =
                isEditorialDefault && idx === 0
                  ? `FEATURED CASE · ${project.category}`
                  : `${String(idx + 1).padStart(2, "0")} · ${project.category}`;

              return (
                <motion.article
                  key={project.id}
                  layout
                  className={`project-lead-card ${matched ? "is-role-matched" : ""}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: Math.min(idx, 4) * 0.05 }}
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
                    data-cursor="VIEW"
                    style={{ cursor: "pointer" }}
                  >
                    <ProjectVisual project={project} />
                  </div>

                  <div style={{ display: "grid", gap: "16px" }}>
                    <div>
                      <div className="project-filtered-head">
                        <span className="mono-eyebrow">{eyebrowText}</span>
                        <div className="project-status-cluster">
                          {project.demo && (
                            <span className="project-live-pill" title="Deployed live application">
                              <span className="project-live-dot" aria-hidden="true" />
                              <span>LIVE</span>
                            </span>
                          )}
                          {matched ? (
                            <span className="role-fit-badge">{activeLensObj.badge}</span>
                          ) : (
                            <span
                              style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.7rem",
                                color: "var(--ink-muted)"
                              }}
                            >
                              {project.year}
                            </span>
                          )}
                        </div>
                      </div>
                      <h3
                        style={{
                          margin: "10px 0 4px",
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(1.55rem, 2.8vw, 2.25rem)",
                          lineHeight: 1.06
                        }}
                      >
                        {project.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.78rem",
                          color: "var(--ink-muted)"
                        }}
                      >
                        {project.subtitle}
                      </p>
                      {repoMeta && (repoMeta.language || updatedLabel || repoMeta.stars > 0) && (
                        <div className="project-repo-meta">
                          {repoMeta.language && <span>{repoMeta.language}</span>}
                          {updatedLabel && <span>Updated {updatedLabel}</span>}
                          {repoMeta.stars > 0 && (
                            <span>
                              <FiStar aria-hidden="true" /> {repoMeta.stars}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.66 }}>
                      {project.description}
                    </p>

                    <div className="tech-chip-row">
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
                        className="btn-ghost"
                        onClick={() => onSelectProject(project)}
                        data-cursor="VIEW"
                      >
                        <FiMaximize2 aria-hidden="true" />
                        <span>View Project</span>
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
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
