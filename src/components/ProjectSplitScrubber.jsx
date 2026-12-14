import { useRef, useState } from "react";
import { FiCode, FiEye, FiLayers } from "react-icons/fi";
import ProjectVisual from "./ProjectVisual";

export default function ProjectSplitScrubber({ project }) {
  const [splitPct, setSplitPct] = useState(52);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = clientX => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    setSplitPct(Math.round(Math.max(8, Math.min(92, raw))));
  };

  const handlePointerDown = event => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = event => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSplitPct(p => Math.max(8, p - 8));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSplitPct(p => Math.min(92, p + 8));
    }
  };

  const interfaceTech = project.tech.slice(0, Math.min(3, project.tech.length));
  const engineTech = project.tech.slice(3, Math.min(7, project.tech.length));
  const dataTech = project.tech.slice(7);

  return (
    <div className="project-scrubber-wrap">
      <div className="project-scrubber-toolbar">
        <span className="mono-eyebrow">
          <FiLayers aria-hidden="true" /> X-RAY SCRUBBER · DRAG TO COMPARE
        </span>

        <div className="project-scrubber-presets">
          <button
            type="button"
            className={`scrubber-preset-btn ${splitPct >= 86 ? "is-active" : ""}`}
            onClick={() => setSplitPct(92)}
          >
            <FiEye aria-hidden="true" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            className={`scrubber-preset-btn ${splitPct > 20 && splitPct < 86 ? "is-active" : ""}`}
            onClick={() => setSplitPct(52)}
          >
            <span>Split {splitPct}%</span>
          </button>
          <button
            type="button"
            className={`scrubber-preset-btn ${splitPct <= 20 ? "is-active" : ""}`}
            onClick={() => setSplitPct(8)}
          >
            <FiCode aria-hidden="true" />
            <span>Architecture</span>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="project-scrubber-stage"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Underlay: Architectural Blueprint Breakdown */}
        <div className="scrubber-arch-layer" aria-hidden={splitPct > 85}>
          <div className="scrubber-arch-head">
            <span>SYSTEM ARCHITECTURE · {project.category}</span>
            <span>{project.year}</span>
          </div>

          <div className="scrubber-arch-nodes">
            <div className="scrubber-arch-node">
              <small>01 · INTERFACE LAYER</small>
              <strong>{interfaceTech.join(" · ") || "Web Interface"}</strong>
            </div>
            <div className="scrubber-arch-node is-accent">
              <small>02 · CORE LOGIC &amp; ENGINE</small>
              <strong>
                {engineTech.length > 0
                  ? engineTech.join(" · ")
                  : project.subtitle || project.category}
              </strong>
            </div>
            <div className="scrubber-arch-node">
              <small>03 · DATA &amp; CAPABILITIES</small>
              <strong>
                {dataTech.length > 0
                  ? dataTech.join(" · ")
                  : project.features.slice(0, 2).join(" · ")}
              </strong>
            </div>
          </div>

          <div className="scrubber-arch-foot">
            <span>VERIFIED MODULES: {project.features.slice(0, 3).join(" / ")}</span>
          </div>
        </div>

        {/* Overlay: Clipped Live Screenshot / Diagram Preview */}
        <div
          className="scrubber-visual-layer"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <ProjectVisual project={project} />
        </div>

        {/* Draggable Split Handle */}
        <button
          type="button"
          className="scrubber-divider-handle"
          style={{ left: `${splitPct}%` }}
          role="slider"
          aria-label="Compare visual preview and system architecture"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={splitPct}
          onPointerDown={handlePointerDown}
          onKeyDown={handleKeyDown}
        >
          <span className="scrubber-handle-knob" aria-hidden="true">
            &#8596;
          </span>
        </button>
      </div>
    </div>
  );
}
