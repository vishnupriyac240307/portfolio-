import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiTerminal, FiX } from "react-icons/fi";
import {
  profile,
  projects,
  certifications,
  publications,
  achievements,
  skillCategories
} from "../data";
import { playUiTickSound } from "../utils/sound";

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "verify oracle",
  "projects --ml",
  "open paper",
  "blueprint",
  "contact"
];

export default function TerminalDrawer({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onOpenDocument,
  onOpenEnquiry,
  theme,
  onToggleTheme,
  blueprintMode,
  onToggleBlueprint,
  soundEnabled,
  onToggleSound
}) {
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [entries, setEntries] = useState([
    {
      id: "boot",
      kind: "system",
      lines: [
        "vp-shell v2.6 · Interactive Recruiter CLI. Type `help` or tap a command below."
      ]
    }
  ]);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = event => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries, open]);

  const appendEntry = (kind, lines, action = null) => {
    setEntries(prev => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        kind,
        lines: Array.isArray(lines) ? lines : [lines],
        action
      }
    ]);
  };

  const runCommand = raw => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    playUiTickSound(soundEnabled);
    setCmdHistory(prev => [trimmed, ...prev.slice(0, 24)]);
    setHistoryCursor(-1);
    appendEntry("input", `vishnupriya@portfolio:~$ ${trimmed}`);

    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(" ");

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    if (cmd === "help") {
      appendEntry("output", [
        "Available commands:",
        "  whoami                 Show profile summary, location & availability",
        "  projects [--ml|--web]  List portfolio builds",
        "  verify [keyword]       Filter verified certifications (e.g. `verify oracle`)",
        "  research / open paper  Show IARJSET DOI & open 5-page research paper PDF",
        "  achievements           List coding ranks, 90.5% academic honor & olympiad",
        "  skills [dev|data]      Inspect programming & analytics stack",
        "  goto <section>         Jump to section (doors, certifications, analytics, ...)",
        "  blueprint [on|off]     Toggle architectural CAD grid overlay",
        "  theme [light|dark]     Switch Ivory Light / Charcoal Dark theme",
        "  sound [on|off]         Toggle synthesized UI micro-sounds",
        "  enquire / open resume  Open enquiry modal or inline resume PDF"
      ]);
      return;
    }

    if (cmd === "whoami") {
      appendEntry("output", [
        `${profile.name} — ${profile.role}`,
        `Location: ${profile.location} (IST)`,
        `Status: ${profile.availability}`,
        profile.tagline
      ]);
      return;
    }

    if (cmd === "projects") {
      const filtered = projects.filter(p => {
        if (!arg || arg === "--all") return true;
        if (arg === "--ml") return p.domain === "fullstack-ml";
        if (arg === "--web") return p.domain === "frontend";
        return p.title.toLowerCase().includes(arg) || p.tech.some(t => t.toLowerCase().includes(arg));
      });
      if (filtered.length === 0) {
        appendEntry("output", `No matching projects for "${arg}". Try \`projects --ml\` or \`projects\`.`);
        return;
      }
      filtered.forEach(proj => {
        appendEntry(
          "output",
          `[${proj.year}] ${proj.title} (${proj.category}) — ${proj.tech.slice(0, 5).join(", ")}`,
          {
            label: `Inspect ${proj.title}`,
            run: () => onSelectProject(proj)
          }
        );
      });
      return;
    }

    if (cmd === "verify" || cmd === "certs") {
      const matched =
        !arg || arg === "all"
          ? certifications
          : certifications.filter(
              c =>
                c.provider.toLowerCase().includes(arg) ||
                c.title.toLowerCase().includes(arg) ||
                c.category.toLowerCase().includes(arg)
            );
      if (matched.length === 0) {
        appendEntry("output", `No verified certificate found matching "${arg}".`);
        return;
      }
      matched.slice(0, 6).forEach(cert => {
        appendEntry(
          "output",
          `[${cert.category}] ${cert.title} — ${cert.provider}${
            cert.credentialId ? ` (ID: ${cert.credentialId})` : ""
          }`,
          {
            label: "Open Certificate PDF",
            run: () => onOpenDocument(cert)
          }
        );
      });
      if (matched.length > 6) {
        appendEntry("output", `...and ${matched.length - 6} more. Jump to #certifications to inspect all.`, {
          label: "Go to Verified Certifications",
          run: () => {
            onClose();
            onNavigate("certifications");
          }
        });
      }
      return;
    }

    if (cmd === "research" || lower === "open paper") {
      const lead = publications[0];
      appendEntry(
        "output",
        [
          `${lead.title}`,
          `${lead.organization} · ${lead.publishedDate} · DOI: ${lead.doi}`,
          "Opening 5-page paper in the inline PDF viewer..."
        ],
        {
          label: "Open IARJSET 5-Page Paper",
          run: () =>
            onOpenDocument({
              provider: lead.organization,
              title: lead.title,
              type: "Published Research Paper",
              issueDate: lead.publishedDate,
              credentialId: `DOI ${lead.doi}`,
              verifyUrl: lead.paperExternalUrl,
              verifyLabel: "IARJSET Source PDF",
              file: lead.paperFile
            })
        }
      );
      if (lower === "open paper" && lead.paperFile) {
        onOpenDocument({
          provider: lead.organization,
          title: lead.title,
          type: "Published Research Paper",
          issueDate: lead.publishedDate,
          credentialId: `DOI ${lead.doi}`,
          verifyUrl: lead.paperExternalUrl,
          verifyLabel: "IARJSET Source PDF",
          file: lead.paperFile
        });
      }
      return;
    }

    if (lower === "open resume" || cmd === "resume") {
      appendEntry("output", "Opening Resume PDF viewer...", {
        label: "View Resume PDF",
        run: () =>
          onOpenDocument({
            provider: profile.name,
            title: "Curriculum Vitae / Resume",
            type: "PDF Document",
            year: "2026",
            file: profile.resumeUrl
          })
      });
      onOpenDocument({
        provider: profile.name,
        title: "Curriculum Vitae / Resume",
        type: "PDF Document",
        year: "2026",
        file: profile.resumeUrl
      });
      return;
    }

    if (cmd === "achievements") {
      achievements.forEach(item => {
        appendEntry(
          "output",
          `${item.metric} — ${item.title} (${item.year || ""})`,
          item.file
            ? {
                label: "Open Certificate",
                run: () => onOpenDocument(item)
              }
            : null
        );
      });
      return;
    }

    if (cmd === "skills") {
      const list = !arg
        ? skillCategories
        : skillCategories.filter(s => s.title.toLowerCase().includes(arg) || s.id.includes(arg));
      list.forEach(cat => {
        appendEntry("output", `${cat.title}: ${cat.skills.join(" · ")}`);
      });
      return;
    }

    if (cmd === "blueprint") {
      const next = arg === "on" ? true : arg === "off" ? false : !blueprintMode;
      if (next !== blueprintMode) onToggleBlueprint();
      appendEntry("output", `Architectural Blueprint overlay: ${next ? "ENABLED" : "DISABLED"}.`);
      return;
    }

    if (cmd === "theme") {
      const target = arg === "dark" ? "dark" : arg === "light" ? "light" : theme === "light" ? "dark" : "light";
      if (target !== theme) onToggleTheme();
      appendEntry("output", `Theme switched to ${target.toUpperCase()}.`);
      return;
    }

    if (cmd === "sound") {
      const next = arg === "on" ? true : arg === "off" ? false : !soundEnabled;
      if (next !== soundEnabled) onToggleSound();
      appendEntry("output", `Synthesized micro-sound: ${next ? "ON" : "OFF"}.`);
      return;
    }

    if (cmd === "goto" && arg) {
      const valid = ["home", "doors", "about", "certifications", "achievements", "projects", "development", "analytics", "skills", "contact"];
      const match = valid.find(s => s.startsWith(arg) || s === arg);
      if (match) {
        appendEntry("output", `Scrolling smoothly to #${match}...`);
        onClose();
        setTimeout(() => onNavigate(match), 120);
      } else {
        appendEntry("output", `Unknown section "${arg}". Valid: ${valid.join(", ")}`);
      }
      return;
    }

    if (cmd === "contact") {
      appendEntry(
        "output",
        [
          `Email: ${profile.email}`,
          `GitHub: ${profile.github}`,
          `LinkedIn: ${profile.linkedin}`
        ],
        {
          label: "Open Project Enquiry Modal",
          run: () => {
            onClose();
            onOpenEnquiry();
          }
        }
      );
      return;
    }

    if (cmd === "enquire") {
      onClose();
      onOpenEnquiry();
      return;
    }

    if (cmd === "sql") {
      onClose();
      onNavigate("analytics");
      return;
    }

    appendEntry("output", `Command not recognized: "${trimmed}". Type \`help\` to see available commands.`);
  };

  const handleSubmit = event => {
    event.preventDefault();
    if (!input.trim()) return;
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = event => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyCursor + 1, cmdHistory.length - 1);
      setHistoryCursor(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
      } else {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          className="cli-drawer"
          data-lenis-prevent
          role="dialog"
          aria-modal="false"
          aria-label="Interactive Portfolio CLI Terminal"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cli-header">
            <div className="cli-title-group">
              <span className="cli-status-dot" aria-hidden="true" />
              <FiTerminal aria-hidden="true" />
              <span>vp-shell · Recruiter &amp; Dev CLI</span>
            </div>

            <button
              type="button"
              className="cli-close-btn"
              onClick={onClose}
              aria-label="Close terminal drawer"
            >
              <FiX aria-hidden="true" />
            </button>
          </div>

          <div className="cli-quick-row">
            {QUICK_COMMANDS.map(cmd => (
              <button
                key={cmd}
                type="button"
                className="cli-quick-chip"
                onClick={() => runCommand(cmd)}
              >
                {cmd}
              </button>
            ))}
          </div>

          <div ref={bodyRef} className="cli-output" data-lenis-prevent>
            {entries.map(entry => (
              <div key={entry.id} className={`cli-entry is-${entry.kind}`}>
                {entry.lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
                {entry.action && (
                  <button
                    type="button"
                    className="cli-action-link"
                    onClick={entry.action.run}
                  >
                    <span>{entry.action.label}</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <form className="cli-input-row" onSubmit={handleSubmit}>
            <span className="cli-prompt" aria-hidden="true">
              &gt;_
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type `help`, `open paper`, `verify oracle`, or `goto analytics`..."
              aria-label="Terminal command input"
            />
            <button type="submit" className="cli-run-btn">
              Run
            </button>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
