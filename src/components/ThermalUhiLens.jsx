import { useState } from "react";
import { FiBookOpen, FiLayers } from "react-icons/fi";
import { publications } from "../data";
import { playUiTickSound } from "../utils/sound";

const PIPELINE_LAYERS = [
  { id: "thermal", label: "Landsat Thermal" },
  { id: "ndvi", label: "Cloud Mask + NDVI" },
  { id: "rf", label: "Spatial RF Output" },
  { id: "hotspot", label: "Hotspot Mask" }
];

// Synthetic conceptual demonstration grid matching the paper's pipeline stages
const SYNTHETIC_CELLS = [
  { id: "R1C1", zone: "Water Buffer", cover: "Reservoir", ndvi: 0.42, lst: 29.4, risk: "Cool" },
  { id: "R1C2", zone: "Urban Canopy", cover: "Parkland", ndvi: 0.64, lst: 30.1, risk: "Cool" },
  { id: "R1C3", zone: "Residential N", cover: "Mid-Density", ndvi: 0.31, lst: 33.8, risk: "Moderate" },
  { id: "R1C4", zone: "Residential NE", cover: "Mid-Density", ndvi: 0.28, lst: 34.5, risk: "Moderate" },
  { id: "R1C5", zone: "Transit Link", cover: "Paved Arterial", ndvi: 0.14, lst: 37.9, risk: "Elevated" },
  { id: "R1C6", zone: "Industrial W", cover: "Metal Roofs", ndvi: 0.08, lst: 40.6, risk: "Hotspot" },

  { id: "R2C1", zone: "Green Corridor", cover: "Riparian", ndvi: 0.58, lst: 30.8, risk: "Cool" },
  { id: "R2C2", zone: "Campus Block", cover: "Mixed Trees", ndvi: 0.45, lst: 32.1, risk: "Baseline" },
  { id: "R2C3", zone: "Dense Market", cover: "Concrete Core", ndvi: 0.09, lst: 39.8, risk: "Hotspot" },
  { id: "R2C4", zone: "CBD Core", cover: "High-Density", ndvi: 0.06, lst: 41.2, risk: "Hotspot" },
  { id: "R2C5", zone: "Commercial E", cover: "Asphalt & Glass", ndvi: 0.11, lst: 38.9, risk: "Hotspot" },
  { id: "R2C6", zone: "Logistics Yard", cover: "Freight Terminal", ndvi: 0.12, lst: 38.4, risk: "Elevated" },

  { id: "R3C1", zone: "Botanical Edge", cover: "Tree Canopy", ndvi: 0.69, lst: 29.1, risk: "Cool" },
  { id: "R3C2", zone: "Suburban SW", cover: "Tree-lined", ndvi: 0.39, lst: 32.9, risk: "Moderate" },
  { id: "R3C3", zone: "Rail Junction", cover: "Track + Paved", ndvi: 0.15, lst: 37.6, risk: "Elevated" },
  { id: "R3C4", zone: "Old Town", cover: "Tight Rooftops", ndvi: 0.1, lst: 39.4, risk: "Hotspot" },
  { id: "R3C5", zone: "Tech Park", cover: "Mixed Impervious", ndvi: 0.22, lst: 35.8, risk: "Moderate" },
  { id: "R3C6", zone: "Greenbelt SE", cover: "Shrub & Trees", ndvi: 0.51, lst: 31.4, risk: "Cool" }
];

function getCellTint(cell, layerId) {
  if (layerId === "ndvi") {
    if (cell.ndvi >= 0.5) return "rgba(34, 197, 94, 0.36)";
    if (cell.ndvi >= 0.25) return "rgba(132, 204, 22, 0.24)";
    return "rgba(148, 163, 184, 0.18)";
  }
  if (layerId === "hotspot") {
    if (cell.risk === "Hotspot") return "rgba(239, 68, 68, 0.48)";
    if (cell.risk === "Elevated") return "rgba(249, 115, 22, 0.3)";
    return "rgba(36, 91, 255, 0.1)";
  }
  if (layerId === "rf") {
    const ratio = Math.max(0, Math.min(1, (cell.lst - 29) / 13));
    return `rgba(82, 133, 255, ${(0.14 + ratio * 0.42).toFixed(2)})`;
  }
  // Thermal default
  if (cell.lst >= 39) return "rgba(239, 68, 68, 0.4)";
  if (cell.lst >= 36) return "rgba(249, 115, 22, 0.32)";
  if (cell.lst >= 33) return "rgba(234, 179, 8, 0.24)";
  return "rgba(56, 189, 248, 0.24)";
}

export default function ThermalUhiLens({ onOpenDocument, soundEnabled }) {
  const [layer, setLayer] = useState("thermal");
  const [selectedCell, setSelectedCell] = useState(SYNTHETIC_CELLS[9]); // CBD Core

  const uhiPaper = publications[0];

  const handleOpenPaper = () => {
    if (!uhiPaper?.paperFile) return;
    onOpenDocument?.({
      provider: uhiPaper.organization,
      title: uhiPaper.title,
      type: "Published Research Paper",
      issueDate: uhiPaper.publishedDate,
      credentialId: uhiPaper.doi ? `DOI ${uhiPaper.doi}` : undefined,
      verifyUrl: uhiPaper.paperExternalUrl,
      verifyLabel: "IARJSET Source PDF",
      file: uhiPaper.paperFile
    });
  };

  return (
    <div className="analytics-lab-card">
      <div className="lab-card-head">
        <div>
          <span className="mono-eyebrow">
            <FiLayers aria-hidden="true" /> GEOSPATIAL UHI THERMAL LENS
          </span>
          <h3 className="lab-card-title">Urban Heat Island inspection model</h3>
        </div>
        <button
          type="button"
          className="btn-ghost"
          style={{ padding: "7px 12px", fontSize: "0.74rem" }}
          onClick={handleOpenPaper}
        >
          <FiBookOpen aria-hidden="true" />
          <span>Read 5-Page Paper</span>
        </button>
      </div>

      <p className="uhi-disclaimer">
        Conceptual demonstration grid illustrating my IARJSET Fig. 1 Spatial Random Forest pipeline
        (synthetic values shown for pipeline visualization).
      </p>

      <div className="lab-preset-row">
        {PIPELINE_LAYERS.map(item => (
          <button
            key={item.id}
            type="button"
            className={`tab-pill ${layer === item.id ? "is-active" : ""}`}
            onClick={() => {
              playUiTickSound(soundEnabled);
              setLayer(item.id);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="uhi-grid" role="grid" aria-label="Synthetic Urban Heat Island spatial grid">
        {SYNTHETIC_CELLS.map(cell => {
          const isSelected = selectedCell.id === cell.id;
          return (
            <button
              key={cell.id}
              type="button"
              className={`uhi-cell ${isSelected ? "is-focused" : ""}`}
              style={{ background: getCellTint(cell, layer) }}
              onMouseEnter={() => setSelectedCell(cell)}
              onClick={() => {
                playUiTickSound(soundEnabled);
                setSelectedCell(cell);
              }}
              aria-label={`${cell.zone}, ${cell.lst} degrees Celsius, NDVI ${cell.ndvi}`}
            >
              <span className="uhi-cell-id">{cell.id}</span>
              <strong className="uhi-cell-val">
                {layer === "ndvi" ? `NDVI ${cell.ndvi}` : `${cell.lst}°C`}
              </strong>
            </button>
          );
        })}
      </div>

      <div className="uhi-telemetry-bar">
        <div>
          <span>SECTOR</span>
          <strong>{selectedCell.zone}</strong>
        </div>
        <div>
          <span>LAND COVER</span>
          <strong>{selectedCell.cover}</strong>
        </div>
        <div>
          <span>NDVI</span>
          <strong>{selectedCell.ndvi.toFixed(2)}</strong>
        </div>
        <div>
          <span>TEMP (SYNTH)</span>
          <strong>{selectedCell.lst}°C · {selectedCell.risk}</strong>
        </div>
      </div>
    </div>
  );
}
