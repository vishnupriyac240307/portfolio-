import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiCheck, FiCompass, FiShield } from "react-icons/fi";
import portraitPhoto from "../assets/vishnu-priya.png";
import { profile } from "../data";
import { playDoorOpenSound, playSoundOnChime, playUiTickSound } from "../utils/sound";

const VISITOR_ROLES = [
  "Recruiter / Hiring Manager",
  "Software Engineer",
  "Data & ML Analyst",
  "Founder / Tech Lead",
  "Student / Collaborator",
  "Other"
];

export default function PassportGate({
  visible,
  onEnterPortfolio,
  soundEnabled
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedRole, setSelectedRole] = useState(VISITOR_ROLES[0]);
  const [customRole, setCustomRole] = useState("");
  const [errors, setErrors] = useState({});
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    if (!visible) {
      setIsOpen(false);
      setStamped(false);
      setErrors({});
    }
  }, [visible]);

  const handleOpenCover = () => {
    playDoorOpenSound(soundEnabled);
    setIsOpen(true);
  };

  const handleSubmit = event => {
    event.preventDefault();
    const nextErrors = {};

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const resolvedRole =
      selectedRole === "Other" ? customRole.trim() : selectedRole;

    if (cleanName.length < 2) {
      nextErrors.name = "Please enter your full name (min 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!resolvedRole) {
      nextErrors.role = "Please select or enter your role.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStamped(true);
    if (soundEnabled) {
      playSoundOnChime();
    }

    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 60
      : 540;

    setTimeout(() => {
      onEnterPortfolio({
        name: cleanName,
        email: cleanEmail,
        role: resolvedRole,
        enteredAt: new Date().toISOString()
      });
    }, delay);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="passport-gate-backdrop modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Visitor Passport"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="passport-stage-wrap">
            <AnimatePresence mode="wait">
              {!isOpen ? (
                /* STAGE 1: CLOSED LUXURY FRONT PASSPORT COVER */
                <motion.button
                  key="passport-cover"
                  type="button"
                  className="passport-cover-book"
                  onClick={handleOpenCover}
                  initial={{ opacity: 0, y: 24, rotateY: -12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    rotateY: -78,
                    scale: 0.96,
                    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                  }}
                  whileHover={{ y: -6, rotateY: -5 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  aria-label="Open Vishnu Priya Chinnasamy Portfolio Passport"
                >
                  <div className="passport-spine-groove" aria-hidden="true" />
                  <div className="passport-cover-frame">
                    <div className="passport-cover-top">
                      <span className="passport-foil-kicker">
                        CREATIVE STUDIO · ENTRY CREDENTIAL
                      </span>
                      <div className="passport-foil-divider" aria-hidden="true" />
                    </div>

                    <div className="passport-emblem-center">
                      <div className="passport-crest-ring">
                        <div className="passport-crest-inner">
                          <span className="passport-crest-mono">VP</span>
                        </div>
                      </div>
                      <h1 className="passport-cover-heading">PORTFOLIO PASSPORT</h1>
                      <p className="passport-cover-owner">{profile.name}</p>
                      <p className="passport-cover-role">
                        Software Developer · Data Analyst
                      </p>
                    </div>

                    <div className="passport-cover-bottom">
                      {/* Metallic Biometric e-Passport Chip Mark */}
                      <div className="passport-echip" aria-hidden="true">
                        <span />
                        <i />
                        <span />
                      </div>
                      <span className="passport-tap-cta">
                        <span>Click Cover to Open Passport</span>
                        <FiArrowRight aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              ) : (
                /* STAGE 2: OPEN TWO-PAGE PASSPORT BOOKLET */
                <motion.div
                  key="passport-spread"
                  className="passport-open-book"
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.94, rotateX: 6 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Left Identity Page */}
                  <div className="passport-page passport-page-left">
                    <div className="passport-page-watermark" aria-hidden="true" />

                    <div className="passport-doc-top">
                      <span className="passport-doc-code">PORTFOLIO PASS · VP-2026</span>
                      <span className="passport-doc-country">IND · CBE</span>
                    </div>

                    <div className="passport-holder-row">
                      <div className="passport-photo-box">
                        <img
                          src={portraitPhoto}
                          alt="Vishnu Priya Chinnasamy passport portrait"
                        />
                        <span className="passport-photo-tag">VP · 2026</span>
                      </div>

                      <div className="passport-holder-meta">
                        <div>
                          <small>GIVEN NAMES / SURNAME</small>
                          <strong>VISHNU PRIYA CHINNASAMY</strong>
                        </div>
                        <div>
                          <small>DISCIPLINE</small>
                          <strong>{profile.role}</strong>
                        </div>
                        <div>
                          <small>ISSUING STUDIO</small>
                          <strong>Coimbatore, India · IST</strong>
                        </div>
                        <div>
                          <small>STATUS</small>
                          <strong>{profile.availability}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="passport-visa-seal-area">
                      <div className="passport-ink-ring" aria-hidden="true">
                        <FiCompass />
                        <span>PORTFOLIO ACCESS</span>
                        <small>VERIFIED 2026</small>
                      </div>
                      <p className="passport-welcome-copy">
                        Complete the visitor entry page opposite with your name,
                        email ID, and role to stamp your pass and step inside.
                      </p>
                    </div>

                    <div className="passport-mrz" aria-hidden="true">
                      <div>P&lt;INDCHINNASAMY&lt;&lt;VISHNU&lt;PRIYA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
                      <div>VP2026CSDA&lt;9IND0703240F2612319&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;06</div>
                    </div>
                  </div>

                  {/* Book Spine Fold */}
                  <div className="passport-spine-fold" aria-hidden="true" />

                  {/* Right Entry Registration Form Page */}
                  <div className="passport-page passport-page-right">
                    <div className="passport-doc-top">
                      <span className="passport-doc-code">VISITOR ENTRY VISA</span>
                      <span className="passport-doc-country">
                        <FiShield aria-hidden="true" style={{ verticalAlign: "middle", marginRight: "4px" }} />
                        REQUIRED
                      </span>
                    </div>

                    <h2 className="passport-form-heading">
                      Register Your Visitor Pass
                    </h2>

                    <form className="passport-entry-form" onSubmit={handleSubmit} noValidate>
                      <div className="passport-field">
                        <label htmlFor="passport-visitor-name">Your Name *</label>
                        <input
                          id="passport-visitor-name"
                          type="text"
                          placeholder="Enter your full name"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          autoComplete="name"
                          required
                        />
                        {errors.name && <span className="passport-error">{errors.name}</span>}
                      </div>

                      <div className="passport-field">
                        <label htmlFor="passport-visitor-email">Email ID *</label>
                        <input
                          id="passport-visitor-email"
                          type="email"
                          placeholder="you@company.com"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          autoComplete="email"
                          required
                        />
                        {errors.email && <span className="passport-error">{errors.email}</span>}
                      </div>

                      <div className="passport-field">
                        <label>Your Role *</label>
                        <div className="passport-role-chips" role="group" aria-label="Visitor role">
                          {VISITOR_ROLES.map(role => {
                            const active = selectedRole === role;
                            return (
                              <button
                                key={role}
                                type="button"
                                aria-pressed={active}
                                className={`passport-role-chip ${active ? "is-selected" : ""}`}
                                onClick={() => {
                                  playUiTickSound(soundEnabled);
                                  setSelectedRole(role);
                                }}
                              >
                                {role}
                              </button>
                            );
                          })}
                        </div>

                        {selectedRole === "Other" && (
                          <input
                            type="text"
                            placeholder="Specify your role (e.g., Product Designer)"
                            value={customRole}
                            onChange={e => setCustomRole(e.target.value)}
                            style={{ marginTop: "8px" }}
                            aria-label="Custom role"
                          />
                        )}
                        {errors.role && <span className="passport-error">{errors.role}</span>}
                      </div>

                      <button
                        type="submit"
                        className="passport-submit-btn"
                        disabled={stamped}
                      >
                        <span>Visit Portfolio of VISHNU PRIYA CHINNASAMY</span>
                        {stamped ? <FiCheck aria-hidden="true" /> : <FiArrowRight aria-hidden="true" />}
                      </button>
                    </form>

                    {/* Stamped Visa Ink Seal on Submit */}
                    <AnimatePresence>
                      {stamped && (
                        <motion.div
                          className="passport-admitted-stamp"
                          initial={{ opacity: 0, scale: 1.75, rotate: -18 }}
                          animate={{ opacity: 1, scale: 1, rotate: -10 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          aria-live="polite"
                        >
                          <span>ADMITTED</span>
                          <small>{new Date().toLocaleDateString("en-IN")}</small>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
