import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiMaximize2 } from "react-icons/fi";
import { projects } from "../data";
import ProjectVisual from "./ProjectVisual";

export default function ProjectsSection({ onSelectProject }) {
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
              Eight genuine builds,{" "}
              <span className="serif-italic">crafted to solve real problems.</span>
            </h2>
          </div>
          <p>
            From full-stack machine learning career predictors, ResumeIQ, and
            WeatherWise analytics to live React web apps, computer vision, and
            SQL manufacturing systems.
          </p>
        </div>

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
                  className="btn-primary"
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
                    className="btn-secondary"
                  >
                    <FiGithub aria-hidden="true" />
                    <span>GitHub</span>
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
                      Inspect Architecture →
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
