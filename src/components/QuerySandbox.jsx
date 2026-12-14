import { useMemo, useState } from "react";
import { FiArrowUpRight, FiDatabase, FiPlay } from "react-icons/fi";
import { certifications, projects, achievements, publications } from "../data";
import { playUiTickSound } from "../utils/sound";

const PRESETS = [
  {
    id: "pro-certs",
    label: "Oracle & Verified Certs",
    sql: "SELECT title, provider, credentialId FROM certifications WHERE category = 'Professional Certifications';"
  },
  {
    id: "ml-projects",
    label: "ML & AI Builds",
    sql: "SELECT title, category, year FROM projects WHERE domain = 'fullstack-ml';"
  },
  {
    id: "honors",
    label: "Coding & Academic Honors",
    sql: "SELECT metric, title, year FROM achievements;"
  },
  {
    id: "papers",
    label: "Research & DOI",
    sql: "SELECT type, title, year FROM publications;"
  }
];

function executePortfolioQuery(queryText) {
  const normalized = queryText.trim().replace(/;+$/, "");
  const lower = normalized.toLowerCase();

  const tableMap = {
    certifications,
    projects,
    achievements,
    publications
  };

  let tableName = "certifications";
  const fromMatch = lower.match(/\bfrom\s+(certifications|projects|achievements|publications)\b/);
  if (fromMatch) {
    tableName = fromMatch[1];
  } else {
    return {
      error: "Supported tables: certifications, projects, achievements, publications.",
      columns: [],
      rows: [],
      tableName: "certifications"
    };
  }

  let sourceRows = [...tableMap[tableName]];

  // Safe lightweight WHERE filtering (string equality or LIKE)
  const whereMatch = normalized.match(/\bwhere\s+(.+)$/i);
  if (whereMatch) {
    const clause = whereMatch[1].trim();
    const eqMatch = clause.match(/^(\w+)\s*(=|like)\s*['"]?([^'"]+)['"]?$/i);
    if (eqMatch) {
      const [, field, op, rawVal] = eqMatch;
      const needle = rawVal.replace(/%/g, "").toLowerCase();
      sourceRows = sourceRows.filter(row => {
        const val = row[field];
        if (Array.isArray(val)) {
          return val.some(v => String(v).toLowerCase().includes(needle));
        }
        const str = String(val ?? "").toLowerCase();
        return op.toLowerCase() === "like" ? str.includes(needle) : str === needle;
      });
    } else {
      const term = clause.replace(/['"]/g, "").toLowerCase();
      sourceRows = sourceRows.filter(row =>
        JSON.stringify(row).toLowerCase().includes(term)
      );
    }
  }

  // Projection columns
  const defaultCols = {
    certifications: ["title", "provider", "category", "year"],
    projects: ["title", "category", "domain", "year"],
    achievements: ["metric", "title", "year"],
    publications: ["type", "title", "organization", "year"]
  };

  let columns = defaultCols[tableName];
  const selectMatch = normalized.match(/^select\s+(.+?)\s+from\b/i);
  if (selectMatch && selectMatch[1].trim() !== "*") {
    const requested = selectMatch[1]
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    if (requested.length > 0) {
      columns = requested;
    }
  }

  return {
    error: null,
    tableName,
    columns,
    rows: sourceRows
  };
}

export default function QuerySandbox({
  onSelectProject,
  onOpenDocument,
  soundEnabled
}) {
  const [query, setQuery] = useState(PRESETS[0].sql);
  const [activePreset, setActivePreset] = useState(PRESETS[0].id);
  const [executedQuery, setExecutedQuery] = useState(PRESETS[0].sql);

  const result = useMemo(() => executePortfolioQuery(executedQuery), [executedQuery]);

  const handleRun = customSql => {
    const target = typeof customSql === "string" ? customSql : query;
    playUiTickSound(soundEnabled);
    setExecutedQuery(target);
  };

  const handleRowOpen = row => {
    if (result.tableName === "projects") {
      onSelectProject?.(row);
      return;
    }
    if (result.tableName === "publications" && (row.paperFile || row.file)) {
      onOpenDocument?.({
        provider: row.organization,
        title: row.title,
        type: row.type,
        issueDate: row.publishedDate || row.year,
        credentialId: row.doi ? `DOI ${row.doi}` : undefined,
        verifyUrl: row.paperExternalUrl,
        verifyLabel: row.paperExternalUrl ? "IARJSET Source PDF" : undefined,
        file: row.paperFile || row.file
      });
      return;
    }
    if (row.file) {
      onOpenDocument?.(row);
    }
  };

  return (
    <div className="analytics-lab-card">
      <div className="lab-card-head">
        <div>
          <span className="mono-eyebrow">
            <FiDatabase aria-hidden="true" /> PORTFOLIO SQL QUERY CONSOLE
          </span>
          <h3 className="lab-card-title">Query my live portfolio dataset</h3>
        </div>
        <span className="lab-meta-badge">
          {result.error ? "SYNTAX NOTE" : `${result.rows.length} ROWS · 0.3ms`}
        </span>
      </div>

      <div className="lab-preset-row">
        {PRESETS.map(preset => (
          <button
            key={preset.id}
            type="button"
            className={`tab-pill ${activePreset === preset.id ? "is-active" : ""}`}
            onClick={() => {
              setActivePreset(preset.id);
              setQuery(preset.sql);
              handleRun(preset.sql);
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <form
        className="sql-editor-bar"
        onSubmit={e => {
          e.preventDefault();
          setActivePreset("");
          handleRun();
        }}
      >
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="SQL query over portfolio tables"
          spellCheck={false}
        />
        <button type="submit" className="btn-primary sql-run-btn">
          <FiPlay aria-hidden="true" />
          <span>Run</span>
        </button>
      </form>

      {result.error ? (
        <div className="sql-empty-note">{result.error}</div>
      ) : result.rows.length === 0 ? (
        <div className="sql-empty-note">
          0 matching rows returned from <code>{result.tableName}</code>.
        </div>
      ) : (
        <div className="sql-table-wrap" data-lenis-prevent>
          <table className="sql-result-table">
            <thead>
              <tr>
                {result.columns.map(col => (
                  <th key={col}>{col}</th>
                ))}
                <th aria-label="Action" />
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, idx) => {
                const canOpen = Boolean(
                  result.tableName === "projects" || row.file || row.paperFile
                );
                return (
                  <tr
                    key={row.id || row.title || idx}
                    className={canOpen ? "is-clickable" : ""}
                    onClick={canOpen ? () => handleRowOpen(row) : undefined}
                  >
                    {result.columns.map(col => {
                      const val = row[col];
                      const display = Array.isArray(val) ? val.join(", ") : val ?? "—";
                      return <td key={col}>{String(display)}</td>;
                    })}
                    <td className="sql-row-action">
                      {canOpen && (
                        <button
                          type="button"
                          className="sql-open-chip"
                          onClick={e => {
                            e.stopPropagation();
                            handleRowOpen(row);
                          }}
                          aria-label={`Inspect ${row.title || "item"}`}
                        >
                          <span>Open</span>
                          <FiArrowUpRight aria-hidden="true" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
