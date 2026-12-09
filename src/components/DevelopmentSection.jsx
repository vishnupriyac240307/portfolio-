import { useState } from "react";
import { motion } from "framer-motion";
import { FiCode, FiLayers, FiServer, FiDatabase } from "react-icons/fi";
import { developmentPillars } from "../data";

const PILLAR_ICONS = {
  languages: FiCode,
  frontend: FiLayers,
  backend: FiServer,
  databases: FiDatabase
};

export default function DevelopmentSection({ onNavigate }) {
  const [activePillarId, setActivePillarId] = useState(developmentPillars[0].id);
  const currentPillar =
    developmentPillars.find(p => p.id === activePillarId) || developmentPillars[0];

  return (
    <section id="development" className="section-block dev-showcase-band">
      <div className="section-container">
        <div className="section-header-editorial">
          <div>
            <span className="mono-eyebrow">07 · DEVELOPMENT ENGINEERING</span>
            <h2>
              Structured code across{" "}
              <span className="serif-italic">interfaces &amp; APIs.</span>
            </h2>
          </div>
          <p>
            Select any engineering layer below to inspect the real languages,
            frameworks, databases, and computer science foundations applied
            across my repositories.
          </p>
        </div>

        <div className="dev-wall-grid">
          <div className="dev-pillar-list" role="tablist" aria-label="Development layers">
            {developmentPillars.map(pillar => {
              const Icon = PILLAR_ICONS[pillar.id] || FiCode;
              const isActive = pillar.id === activePillarId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`dev-pillar-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setActivePillarId(pillar.id)}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "6px"
                    }}
                  >
                    <Icon aria-hidden="true" style={{ color: "#7ca4ff" }} />
                    <h3 style={{ margin: 0 }}>{pillar.label}</h3>
                  </div>
                  <p>{pillar.summary}</p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentPillar.id}
            className="dev-node-board"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                paddingBottom: "14px",
                borderBottom: "1px solid var(--border-on-dark)"
              }}
            >
              <div>
                <span className="mono-eyebrow">{currentPillar.label}</span>
                <p
                  style={{
                    margin: "6px 0 0",
                    color: "var(--ink-on-dark-muted)",
                    fontSize: "0.9rem"
                  }}
                >
                  {currentPillar.summary}
                </p>
              </div>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onNavigate("projects")}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#f3f0e8",
                  borderColor: "var(--border-on-dark)"
                }}
              >
                See Builds →
              </button>
            </div>

            <div className="dev-node-grid">
              {currentPillar.items.map(item => (
                <div key={item.name} className="dev-tech-node">
                  <strong>{item.name}</strong>
                  <span>Applied in: {item.usedIn.join(", ")}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
