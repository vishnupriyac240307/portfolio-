import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiBarChart2, FiActivity, FiDatabase } from "react-icons/fi";
import { analyticsStack } from "../data";
import QuerySandbox from "./QuerySandbox";
import ThermalUhiLens from "./ThermalUhiLens";
import { playUiTickSound } from "../utils/sound";

const WORKBENCH_LENSES = [
  {
    id: "ml-scoring",
    label: "ML Readiness Pipeline",
    icon: FiBarChart2,
    project: "AI Career Readiness Analyser",
    summary:
      "Evaluates technical skills, academic aggregate, projects, internships, certifications, and problem-solving using Pandas, NumPy, and a Random Forest classifier in scikit-learn.",
    metrics: [
      { label: "Top Matching Roles", value: "Top 3 Predicted" },
      { label: "Sub-Score Dimensions", value: "Technical · Academic · Project · Profile" },
      { label: "Model Engine", value: "Random Forest (scikit-learn)" }
    ]
  },
  {
    id: "iot-telemetry",
    label: "IoT Anomaly Stream",
    icon: FiActivity,
    project: "Industrial Monitoring System",
    summary:
      "Collects continuous sensor streams, monitors industrial operating parameters, and detects abnormal spikes to trigger early operational warnings.",
    metrics: [
      { label: "Monitoring Mode", value: "Real-Time Sensor Stream" },
      { label: "Detection Focus", value: "Abnormal Pattern Identification" },
      { label: "Core Stack", value: "Python · IoT · Data Monitoring" }
    ]
  },
  {
    id: "sql-reporting",
    label: "Production SQL & BI",
    icon: FiDatabase,
    project: "Garment Production & Inventory System",
    summary:
      "Connects raw-material stock, production line tracking, and automated operational reporting through relational SQL schemas, Power BI, and Excel workflows.",
    metrics: [
      { label: "Operational Scope", value: "Raw Material -> Production -> Stock" },
      { label: "Query Layer", value: "SQL & DBMS Fundamentals" },
      { label: "BI & Diagnostics", value: "Power BI · MS Excel" }
    ]
  }
];

export default function AnalyticsSection({
  onSelectProject,
  onOpenDocument,
  soundEnabled
}) {
  const [activeLens, setActiveLens] = useState("ml-scoring");
  const current =
    WORKBENCH_LENSES.find(l => l.id === activeLens) || WORKBENCH_LENSES[0];

  return (
    <section id="analytics" className="section-block">
      <div className="section-container">
        <div className="section-header-editorial">
          <div>
            <span className="mono-eyebrow">08 · DATA ANALYTICS WORKBENCH</span>
            <h2>
              From raw records to{" "}
              <span className="serif-italic">interpretable insight.</span>
            </h2>
          </div>
          <p>
            Grounded in my B.Sc. Computer Science with Data Analytics curriculum,
            Deloitte &amp; Power BI certifications, and hands-on Python &amp; SQL
            analytical projects.
          </p>
        </div>

        <div className="analytics-workbench">
          {/* Interactive Analytical Lens Visual */}
          <div className="analytics-panel">
            <div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "18px"
                }}
              >
                <span className="mono-eyebrow">SYSTEM ARCHITECTURE PREVIEW</span>
                <div className="analytics-lens-tabs">
                  {WORKBENCH_LENSES.map(lens => {
                    const Icon = lens.icon;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        className={`tab-pill ${activeLens === lens.id ? "is-active" : ""}`}
                        onClick={() => {
                          playUiTickSound(soundEnabled);
                          setActiveLens(lens.id);
                        }}
                        style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                      >
                        <Icon aria-hidden="true" />
                        <span>{lens.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem"
                  }}
                >
                  {current.project}
                </h3>
                <p style={{ margin: "0 0 20px", color: "var(--ink-soft)", fontSize: "0.94rem" }}>
                  {current.summary}
                </p>

                {/* Architectural Data Visualization Diagram */}
                <div
                  style={{
                    padding: "20px",
                    borderRadius: "18px",
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    marginBottom: "18px"
                  }}
                >
                  {current.id === "ml-scoring" && (
                    <svg viewBox="0 0 460 150" style={{ width: "100%", height: "auto" }} role="img" aria-label="Diagram of Career Readiness sub-score dimensions">
                      <text x="8" y="18" fill="currentColor" fontSize="10" fontFamily="monospace" opacity="0.7">
                        CAREER READINESS FEATURE PIPELINE (PANDAS · NUMPY · SCIKIT-LEARN)
                      </text>
                      {[
                        { label: "Technical Skills", y: 42, w: 320, fill: "var(--accent-blue)" },
                        { label: "Academic Profile", y: 70, w: 290, fill: "var(--accent-lavender)" },
                        { label: "Projects & Certs", y: 98, w: 270, fill: "var(--accent-blue)" },
                        { label: "Problem Solving", y: 126, w: 255, fill: "var(--accent-lavender)" }
                      ].map(row => (
                        <g key={row.label}>
                          <text x="8" y={row.y + 4} fill="currentColor" fontSize="10" fontFamily="sans-serif" opacity="0.85">
                            {row.label}
                          </text>
                          <rect x="128" y={row.y - 6} width="310" height="12" rx="6" fill="var(--bg-muted)" />
                          <rect x="128" y={row.y - 6} width={row.w} height="12" rx="6" fill={row.fill} />
                        </g>
                      ))}
                    </svg>
                  )}

                  {current.id === "iot-telemetry" && (
                    <svg viewBox="0 0 460 150" style={{ width: "100%", height: "auto" }} role="img" aria-label="Diagram of IoT sensor stream anomaly threshold">
                      <text x="8" y="18" fill="currentColor" fontSize="10" fontFamily="monospace" opacity="0.7">
                        SENSOR TELEMETRY &amp; ANOMALY BOUNDARY (PYTHON · IOT)
                      </text>
                      <line x1="12" y1="52" x2="448" y2="52" stroke="#e11d48" strokeDasharray="5 5" strokeWidth="1.2" />
                      <text x="310" y="45" fill="#e11d48" fontSize="9" fontFamily="monospace">
                        UPPER ANOMALY THRESHOLD
                      </text>
                      <polyline
                        fill="none"
                        stroke="var(--accent-blue)"
                        strokeWidth="2.5"
                        points="12,110 56,104 100,108 144,96 188,105 232,98 276,36 320,99 364,106 408,95 448,101"
                      />
                      <circle cx="276" cy="36" r="6" fill="#e11d48" />
                      <text x="288" y="39" fill="#e11d48" fontSize="9.5" fontFamily="monospace">
                        EARLY WARNING TRIGGER
                      </text>
                    </svg>
                  )}

                  {current.id === "sql-reporting" && (
                    <svg viewBox="0 0 460 150" style={{ width: "100%", height: "auto" }} role="img" aria-label="Diagram of SQL production and inventory reporting pipeline">
                      <text x="8" y="18" fill="currentColor" fontSize="10" fontFamily="monospace" opacity="0.7">
                        GARMENT MANUFACTURING ANALYTICS FLOW (SQL · POWER BI · EXCEL)
                      </text>
                      {[
                        { x: 12, title: "Raw Material", sub: "Inventory Tables" },
                        { x: 162, title: "Production Line", sub: "SQL Monitoring" },
                        { x: 312, title: "BI & Reports", sub: "Automated Insights" }
                      ].map((box, i) => (
                        <g key={box.title}>
                          <rect
                            x={box.x}
                            y="44"
                            width="132"
                            height="74"
                            rx="14"
                            fill="var(--bg-elevated)"
                            stroke={i === 1 ? "var(--accent-blue)" : "var(--border-strong)"}
                            strokeWidth="1.5"
                          />
                          <text x={box.x + 14} y="76" fill="currentColor" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
                            {box.title}
                          </text>
                          <text x={box.x + 14} y="96" fill="currentColor" fontSize="9.5" fontFamily="monospace" opacity="0.7">
                            {box.sub}
                          </text>
                        </g>
                      ))}
                    </svg>
                  )}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                    gap: "10px"
                  }}
                >
                  {current.metrics.map(m => (
                    <div
                      key={m.label}
                      style={{
                        padding: "12px 14px",
                        borderRadius: "14px",
                        border: "1px solid var(--border)",
                        background: "var(--bg)"
                      }}
                    >
                      <span
                        style={{
                          display: "block",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.64rem",
                          color: "var(--ink-muted)",
                          textTransform: "uppercase"
                        }}
                      >
                        {m.label}
                      </span>
                      <strong style={{ fontSize: "0.86rem", display: "block", marginTop: "4px" }}>
                        {m.value}
                      </strong>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Verified Data Analytics Tools & Credentials Column */}
          <div className="analytics-panel">
            <div>
              <span className="mono-eyebrow">VERIFIED ANALYTICS STACK</span>
              <h3
                style={{
                  margin: "10px 0 14px",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem"
                }}
              >
                Tools &amp; Analytical Methods
              </h3>
              <div className="analytics-stack-list">
                {analyticsStack.map(item => (
                  <div key={item.name} className="analytics-stack-item">
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                paddingTop: "16px",
                borderTop: "1px solid var(--border)",
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--ink-muted)"
                }}
              >
                DELOITTE · POWER BI · EXCEL CERTIFIED
              </span>
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  onOpenDocument?.({
                    provider: "Deloitte · Forage",
                    title: "Deloitte Data Analytics Job Simulation",
                    type: "Job Simulation",
                    issueDate: "Mar 2026",
                    credentialId: "pRh76dr4u3Ny9mJQ3",
                    file: "/certificates/deloitte-data-analytics.pdf"
                  })
                }
              >
                <span>Deloitte Analytics PDF</span>
                <FiArrowUpRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive SQL Console & Geospatial UHI Thermal Lens */}
        <div className="analytics-labs-grid">
          <QuerySandbox
            onSelectProject={onSelectProject}
            onOpenDocument={onOpenDocument}
            soundEnabled={soundEnabled}
          />
          <ThermalUhiLens
            onOpenDocument={onOpenDocument}
            soundEnabled={soundEnabled}
          />
        </div>
      </div>
    </section>
  );
}
