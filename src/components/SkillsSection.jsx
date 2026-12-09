import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCode,
  FiBarChart2,
  FiMonitor,
  FiDatabase,
  FiCpu
} from "react-icons/fi";
import { skillCategories } from "../data";

const CATEGORY_ICONS = {
  programming: FiCode,
  analytics: FiBarChart2,
  web: FiMonitor,
  databases: FiDatabase,
  tools: FiCpu
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter(c => c.id === selectedCategory);

  return (
    <section id="skills" className="section-block">
      <div className="section-container">
        <div className="section-header-editorial">
          <div>
            <span className="mono-eyebrow">09 · CAPABILITIES MATRIX</span>
            <h2>
              Technical toolkit,{" "}
              <span className="serif-italic">organized by discipline.</span>
            </h2>
          </div>
          <p>
            Filter by category to inspect the exact languages, analytics
            platforms, web technologies, databases, and tools in my portfolio.
          </p>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Skill category filters">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            className={`tab-pill ${selectedCategory === "all" ? "is-active" : ""}`}
            onClick={() => setSelectedCategory("all")}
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
              onClick={() => setSelectedCategory(cat.id)}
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
                  {cat.skills.map(skill => (
                    <span key={skill} className="magnetic-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
