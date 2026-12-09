/**
 * Renders genuine project screenshots when available, or bespoke technical
 * architecture/telemetry visualizations for Python/OpenCV/IoT/SQL systems
 * (never misleading stock photos).
 */
export default function ProjectVisual({ project }) {
  if (project.visualType === "screenshot" && project.screenshot) {
    return (
      <div className="project-media-frame">
        <img
          src={project.screenshot}
          alt={project.screenshotAlt || project.title}
          loading="lazy"
        />
      </div>
    );
  }

  if (project.visualType === "ml-schematic") {
    return (
      <div className="project-schematic-box">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#7ca4ff" }}>
            FLASK · SCIKIT-LEARN · RANDOM FOREST
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#a698f8" }}>
            ML PIPELINE
          </span>
        </div>

        <svg viewBox="0 0 380 150" style={{ width: "100%", height: "auto" }} aria-hidden="true">
          <defs>
            <linearGradient id="mlFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5285ff" />
              <stop offset="100%" stopColor="#a698f8" />
            </linearGradient>
          </defs>
          <rect x="8" y="22" width="96" height="106" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
          <text x="18" y="44" fill="#989fb3" fontSize="8" fontFamily="monospace">PROFILE INPUT</text>
          <text x="18" y="64" fill="#f3f0e8" fontSize="9" fontFamily="sans-serif">Skills &amp; Academics</text>
          <text x="18" y="82" fill="#f3f0e8" fontSize="9" fontFamily="sans-serif">Projects &amp; Certs</text>
          <text x="18" y="100" fill="#f3f0e8" fontSize="9" fontFamily="sans-serif">Career Interests</text>

          <path d="M104 75 L142 75" stroke="url(#mlFlowGrad)" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="142" y="34" width="102" height="82" rx="12" fill="rgba(82,133,255,0.14)" stroke="#5285ff" />
          <text x="155" y="58" fill="#7ca4ff" fontSize="8" fontFamily="monospace">RANDOM FOREST</text>
          <text x="155" y="76" fill="#f3f0e8" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Role Classifier</text>
          <text x="155" y="94" fill="#b8bece" fontSize="8" fontFamily="monospace">+ Readiness Score</text>

          <path d="M244 75 L278 44 M244 75 L278 75 M244 75 L278 106" stroke="#a698f8" strokeWidth="1.5" />
          <rect x="278" y="22" width="94" height="30" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
          <text x="288" y="40" fill="#f3f0e8" fontSize="8.5" fontFamily="sans-serif">Top 3 Tech Roles</text>
          <rect x="278" y="60" width="94" height="30" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
          <text x="288" y="78" fill="#f3f0e8" fontSize="8.5" fontFamily="sans-serif">Skill Gap Matrix</text>
          <rect x="278" y="98" width="94" height="30" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
          <text x="288" y="116" fill="#f3f0e8" fontSize="8.5" fontFamily="sans-serif">Learning Roadmap</text>
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "#989fb3" }}>
          <span>REST API ARCHITECTURE</span>
          <span>PANDAS · NUMPY · REACT</span>
        </div>
      </div>
    );
  }

  if (project.visualType === "resumeiq-schematic") {
    return (
      <div className="project-schematic-box">
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#7ca4ff" }}>
          PYTHON · FLASK · NLP · VERCEL
        </span>
        <svg viewBox="0 0 260 110" style={{ width: "100%", height: "auto" }} aria-hidden="true">
          <rect x="14" y="20" width="70" height="70" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
          <text x="24" y="46" fill="#f3f0e8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Resume</text>
          <text x="24" y="62" fill="#989fb3" fontSize="7.5" fontFamily="monospace">NLP PARSER</text>
          <path d="M84 55 L108 55" stroke="#5285ff" strokeWidth="1.6" />
          <rect x="108" y="24" width="138" height="62" rx="10" fill="rgba(82,133,255,0.14)" stroke="#5285ff" />
          <text x="120" y="47" fill="#7ca4ff" fontSize="8" fontFamily="monospace">RESUMEIQ MATCH</text>
          <text x="120" y="64" fill="#f3f0e8" fontSize="9" fontFamily="sans-serif">Score &amp; Keyword Fit</text>
          <text x="120" y="78" fill="#b8bece" fontSize="7.5" fontFamily="monospace">Role Alignment</text>
        </svg>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#989fb3" }}>
          INTELLIGENT RESUME ANALYZER
        </span>
      </div>
    );
  }

  if (project.visualType === "weatherwise-schematic") {
    return (
      <div className="project-schematic-box">
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#a698f8" }}>
          STREAMLIT · PANDAS · PLOTLY · OPEN-METEO
        </span>
        <svg viewBox="0 0 260 110" style={{ width: "100%", height: "auto" }} aria-hidden="true">
          <polyline
            fill="none"
            stroke="#5285ff"
            strokeWidth="2.2"
            points="16,74 48,58 80,62 112,42 144,48 176,34 208,45 244,30"
          />
          <polyline
            fill="none"
            stroke="#a698f8"
            strokeWidth="1.6"
            strokeDasharray="3 3"
            points="16,86 48,80 80,72 112,76 144,64 176,68 208,58 244,62"
          />
          <text x="16" y="24" fill="#f3f0e8" fontSize="8.5" fontFamily="monospace">16-DAY FORECAST &amp; HISTORY</text>
          <text x="16" y="100" fill="#989fb3" fontSize="7.5" fontFamily="monospace">INTERACTIVE CHARTS · CSV EXPORT</text>
        </svg>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#989fb3" }}>
          LIVE WEATHER ANALYTICS
        </span>
      </div>
    );
  }

  if (project.visualType === "vision-schematic") {
    return (
      <div className="project-schematic-box">
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#7ca4ff" }}>
          OPENCV · DLIB · 68-POINT LANDMARKS
        </span>
        <svg viewBox="0 0 260 110" style={{ width: "100%", height: "auto" }} aria-hidden="true">
          <ellipse cx="82" cy="56" rx="44" ry="22" fill="none" stroke="#5285ff" strokeWidth="1.5" />
          <circle cx="82" cy="56" r="9" fill="rgba(82,133,255,0.35)" stroke="#f3f0e8" strokeWidth="1.2" />
          <circle cx="38" cy="56" r="2.2" fill="#a698f8" />
          <circle cx="126" cy="56" r="2.2" fill="#a698f8" />
          <circle cx="82" cy="34" r="2.2" fill="#a698f8" />
          <circle cx="82" cy="78" r="2.2" fill="#a698f8" />
          <path d="M150 38 L244 38 M150 56 L228 56 M150 74 L244 74" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <text x="150" y="33" fill="#b8bece" fontSize="8" fontFamily="monospace">EAR THRESHOLD CHECK</text>
          <text x="150" y="51" fill="#7ca4ff" fontSize="8" fontFamily="monospace">EYE CLOSURE STREAM</text>
          <text x="150" y="69" fill="#ffb86b" fontSize="8" fontFamily="monospace">FATIGUE ALERT TRIGGER</text>
        </svg>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#989fb3" }}>
          REAL-TIME FRAME PROCESSING
        </span>
      </div>
    );
  }

  if (project.visualType === "iot-schematic") {
    return (
      <div className="project-schematic-box">
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#a698f8" }}>
          IOT TELEMETRY · ANOMALY DETECTION
        </span>
        <svg viewBox="0 0 260 110" style={{ width: "100%", height: "auto" }} aria-hidden="true">
          <line x1="16" y1="36" x2="244" y2="36" stroke="#ff7a7a" strokeDasharray="4 4" strokeWidth="1" />
          <polyline
            fill="none"
            stroke="#5285ff"
            strokeWidth="2"
            points="16,78 44,72 72,76 100,66 128,74 156,28 184,70 212,75 244,68"
          />
          <circle cx="156" cy="28" r="5" fill="#ff7a7a" />
          <text x="166" y="29" fill="#ff9e9e" fontSize="8" fontFamily="monospace">ANOMALY SPIKE</text>
          <text x="16" y="98" fill="#989fb3" fontSize="8" fontFamily="monospace">CONTINUOUS SENSOR STREAM</text>
        </svg>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#989fb3" }}>
          EARLY WARNING ENGINE
        </span>
      </div>
    );
  }

  return (
    <div className="project-schematic-box">
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#c9bca8" }}>
        SQL · PYTHON · GARMENT CAPSTONE
      </span>
      <svg viewBox="0 0 260 110" style={{ width: "100%", height: "auto" }} aria-hidden="true">
        <rect x="14" y="24" width="68" height="54" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
        <text x="22" y="47" fill="#f3f0e8" fontSize="8.5" fontFamily="sans-serif">Raw Stock</text>
        <text x="22" y="61" fill="#989fb3" fontSize="7.5" fontFamily="monospace">TRACKING</text>
        <path d="M82 51 L96 51" stroke="#c9bca8" strokeWidth="1.5" />
        <rect x="96" y="24" width="68" height="54" rx="8" fill="rgba(82,133,255,0.14)" stroke="#5285ff" />
        <text x="105" y="47" fill="#f3f0e8" fontSize="8.5" fontFamily="sans-serif">Production</text>
        <text x="105" y="61" fill="#7ca4ff" fontSize="7.5" fontFamily="monospace">LINE FLOW</text>
        <path d="M164 51 L178 51" stroke="#c9bca8" strokeWidth="1.5" />
        <rect x="178" y="24" width="68" height="54" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
        <text x="187" y="47" fill="#f3f0e8" fontSize="8.5" fontFamily="sans-serif">Reporting</text>
        <text x="187" y="61" fill="#989fb3" fontSize="7.5" fontFamily="monospace">AUTOMATED</text>
      </svg>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#989fb3" }}>
        INVENTORY ANALYTICS SYSTEM
      </span>
    </div>
  );
}
