import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUpRight,
  FiAward,
  FiBookOpen,
  FiCode,
  FiLayers,
  FiPrinter
} from "react-icons/fi";
import {
  profile,
  education,
  experience,
  projects,
  publications,
  certifications,
  achievements
} from "../data";

export default function RecruiterSnapshotModal({
  open,
  onClose,
  onOpenEnquiry,
  onOpenDocument
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const liveBuildsCount = projects.filter(p => Boolean(p.demo)).length;
  const primaryDegree = education[0];
  const primaryIntern = experience[0];
  const topLiveProjects = projects.filter(p => Boolean(p.demo)).slice(0, 5);
  const topCredentialNames = certifications.slice(0, 4);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Recruiter Snapshot Dossier"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel snapshot-modal-panel"
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close recruiter snapshot"
            >
              <FiX aria-hidden="true" />
            </button>

            <div className="snapshot-head">
              <span className="mono-eyebrow">EXECUTIVE SUMMARY · RECRUITER SNAPSHOT</span>
              <h3>{profile.name}</h3>
              <p className="snapshot-role-line">
                {profile.role} · {profile.location} · <strong>{profile.availability}</strong>
              </p>
            </div>

            {/* 4-Metric High-Signal Strip */}
            <div className="snapshot-kpi-grid">
              <div className="snapshot-kpi-card">
                <small>ACADEMICS</small>
                <strong>{primaryDegree?.score}</strong>
                <span>{primaryDegree?.title}</span>
              </div>
              <div className="snapshot-kpi-card">
                <small>ENGINEERING BUILDS</small>
                <strong>{projects.length} Projects</strong>
                <span>{liveBuildsCount} Deployed Live</span>
              </div>
              <div className="snapshot-kpi-card">
                <small>PUBLICATIONS</small>
                <strong>{publications.length} Works</strong>
                <span>Papers &amp; Book Chapters</span>
              </div>
              <div className="snapshot-kpi-card">
                <small>VERIFIED CREDENTIALS</small>
                <strong>{certifications.length} Certs</strong>
                <span>Oracle · IBM · Deloitte · AWS</span>
              </div>
            </div>

            {/* Two-Column Scannable Dossier */}
            <div className="snapshot-two-col">
              <div className="snapshot-section-box">
                <div className="snapshot-box-title">
                  <FiCode aria-hidden="true" />
                  <span>LIVE DEPLOYED APPLICATIONS ({liveBuildsCount})</span>
                </div>
                <ul className="snapshot-list">
                  {topLiveProjects.map(p => (
                    <li key={p.id}>
                      <div>
                        <strong>{p.title}</strong>
                        <small>{p.subtitle}</small>
                      </div>
                      <a href={p.demo} target="_blank" rel="noreferrer" className="snapshot-mini-link">
                        Live <FiArrowUpRight aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="snapshot-section-box">
                <div className="snapshot-box-title">
                  <FiAward aria-hidden="true" />
                  <span>EXPERIENCE, RESEARCH &amp; RECOGNITION</span>
                </div>
                <ul className="snapshot-list is-facts">
                  <li>
                    <div>
                      <strong>
                        {primaryIntern?.title} · {primaryIntern?.company} ({primaryIntern?.period})
                      </strong>
                      <small>{primaryIntern?.bullets?.[0]}</small>
                    </div>
                  </li>
                  {achievements.slice(0, 2).map(a => (
                    <li key={a.title}>
                      <div>
                        <strong>
                          {a.title} · {a.metric}
                        </strong>
                        <small>{a.description}</small>
                      </div>
                    </li>
                  ))}
                  {publications.slice(0, 2).map(pub => (
                    <li key={pub.title}>
                      <div>
                        <strong>
                          <FiBookOpen aria-hidden="true" style={{ verticalAlign: "middle", marginRight: "5px" }} />
                          {pub.type}: {pub.title}
                        </strong>
                        <small>
                          {pub.organization} · {pub.year}
                        </small>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verified Credentials & Core Stack */}
            <div className="snapshot-section-box" style={{ marginTop: "14px" }}>
              <div className="snapshot-box-title">
                <FiLayers aria-hidden="true" />
                <span>HIGHLIGHTED VENDOR CERTIFICATIONS</span>
              </div>
              <div className="snapshot-chip-row">
                {topCredentialNames.map(cert => (
                  <span key={cert.id} className="tech-chip">
                    {cert.provider}: {cert.title} ({cert.year})
                  </span>
                ))}
              </div>
            </div>

            {/* Instant Recruiter Actions */}
            <div className="snapshot-actions-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onClose();
                  onOpenDocument?.({
                    provider: profile.name,
                    title: "Curriculum Vitae / Resume",
                    type: "PDF Document",
                    year: "2026",
                    file: profile.resumeUrl
                  });
                }}
              >
                <FiDownload aria-hidden="true" />
                <span>View / Download Resume</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  onClose();
                  onOpenEnquiry?.();
                }}
              >
                <FiMail aria-hidden="true" />
                <span>Get in Touch</span>
              </button>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <FiGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <FiLinkedin aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                className="btn-ghost"
                onClick={() => window.print()}
                style={{ marginLeft: "auto" }}
              >
                <FiPrinter aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
