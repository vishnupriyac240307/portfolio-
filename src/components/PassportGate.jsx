import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiCompass,
  FiNavigation,
  FiRefreshCw,
  FiShield,
  FiUserCheck
} from "react-icons/fi";
import portraitPhoto from "../assets/vishnu-priya.webp";
import { profile } from "../data";
import { sendPassportFormspreeAlert } from "../lib/formspree";
import { recordPassportVisit } from "../lib/supabaseClient";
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
  savedVisitor,
  onEnterPortfolio,
  onSoftReturn,
  onGuestBrowse,
  soundEnabled
}) {
  // stage: "returning" | "cover" | "form" | "boarding" | "flight"
  const [stage, setStage] = useState(() => (savedVisitor ? "returning" : "cover"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedRole, setSelectedRole] = useState(VISITOR_ROLES[0]);
  const [customRole, setCustomRole] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [stamped, setStamped] = useState(false);
  const [visitorData, setVisitorData] = useState(null);
  const [altitude, setAltitude] = useState(0);

  useEffect(() => {
    if (!visible) {
      setStage(savedVisitor ? "returning" : "cover");
      setSubmitting(false);
      setStamped(false);
      setErrors({});
      setVisitorData(null);
      setAltitude(0);
    } else if (savedVisitor && stage === "cover") {
      setStage("returning");
    }
  }, [visible, savedVisitor]);

  useEffect(() => {
    if (stage !== "flight" || !visitorData) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      onEnterPortfolio(visitorData);
      return undefined;
    }

    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = now => {
      const progress = Math.min(1, (now - start) / duration);
      setAltitude(Math.round(progress * 32000));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => onEnterPortfolio(visitorData), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [stage, visitorData, onEnterPortfolio]);

  const handleOpenCover = () => {
    playDoorOpenSound(soundEnabled);
    setStage("form");
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (submitting || stamped) return;

    const nextErrors = {};

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanCompany = company.trim();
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
    setSubmitting(true);

    const visitorEntry = {
      name: cleanName,
      email: cleanEmail,
      role: resolvedRole,
      company: cleanCompany
    };

    const [dbResult, mailResult] = await Promise.allSettled([
      recordPassportVisit(visitorEntry),
      sendPassportFormspreeAlert(visitorEntry)
    ]);

    if (dbResult.status === "rejected" && mailResult.status === "rejected") {
      setSubmitting(false);
      setErrors({
        submit:
          dbResult.reason?.message ||
          mailResult.reason?.message ||
          "Unable to save your visitor pass right now. Please try again."
      });
      return;
    }

    const payload = {
      name: cleanName,
      email: cleanEmail,
      role: resolvedRole,
      company: cleanCompany,
      visitCount: 1,
      enteredAt: new Date().toISOString()
    };

    setSubmitting(false);
    setStamped(true);
    setVisitorData(payload);

    if (soundEnabled) {
      playSoundOnChime();
    }

    const stampDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 80
      : 520;

    setTimeout(() => {
      setStage("boarding");
    }, stampDelay);
  };

  const handleLaunchFlight = () => {
    playDoorOpenSound(soundEnabled);
    setStage("flight");
  };

  const nextVisitNumber = (savedVisitor?.visitCount || 1) + 1;
  const savedFirstName = savedVisitor?.name?.trim()?.split(/\s+/)[0] || "Guest";

  const handleContinueReturning = () => {
    if (!savedVisitor) return;
    playUiTickSound(soundEnabled);
    onEnterPortfolio({
      ...savedVisitor,
      visitCount: nextVisitNumber,
      lastEnteredAt: new Date().toISOString()
    });
  };

  const handleSwitchVisitor = () => {
    playUiTickSound(soundEnabled);
    setName("");
    setEmail("");
    setCompany("");
    setCustomRole("");
    setErrors({});
    setStage("form");
  };

  const issueCode = visitorData
    ? `VP-${visitorData.name.slice(0, 2).toUpperCase().replace(/[^A-Z]/g, "V")}26`
    : "VP-2026";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="passport-gate-backdrop modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Visitor Passport and Boarding Pass"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="passport-stage-wrap">
            {onSoftReturn && stage !== "returning" && (
              <button
                type="button"
                className="passport-soft-return"
                onClick={onSoftReturn}
              >
                Back to Portfolio →
              </button>
            )}
            <AnimatePresence mode="wait">
              {stage === "returning" && savedVisitor && (
                /* RETURNING VISITOR RECOGNITION PASS */
                <motion.div
                  key="passport-returning"
                  className="passport-open-book passport-returning-book"
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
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
                          <small>HOST / CREATOR</small>
                          <strong>VISHNU PRIYA CHINNASAMY</strong>
                        </div>
                        <div>
                          <small>DISCIPLINE</small>
                          <strong>{profile.role}</strong>
                        </div>
                        <div>
                          <small>STUDIO &amp; ACADEMIC</small>
                          <strong>Coimbatore, India · 90.5% Aggregate</strong>
                        </div>
                      </div>
                    </div>

                    <div className="passport-recognized-box">
                      <div className="passport-recognized-seal" aria-hidden="true">
                        <FiUserCheck />
                        <span>VISITOR PASS</span>
                      </div>
                      <p className="passport-welcome-copy">
                        Recognized visitor pass on file for{" "}
                        <strong>{savedVisitor.name}</strong>. Tap once opposite to
                        enter.
                      </p>
                    </div>
                  </div>

                  <div className="passport-spine-fold" aria-hidden="true" />

                  <div className="passport-page passport-page-right passport-returning-right">
                    <div className="passport-doc-top">
                      <span className="passport-doc-code is-accent">RETURNING VISITOR PASS</span>
                      <span className="passport-visit-badge">
                        <FiCheckCircle aria-hidden="true" />
                        <span>VISIT #{nextVisitNumber}</span>
                      </span>
                    </div>

                    <div className="passport-returning-intro">
                      <h2 className="passport-returning-heading">
                        Welcome back,{" "}
                        <span className="serif-italic">{savedFirstName}</span>
                      </h2>
                      <p className="passport-returning-sub">
                        Your visitor pass is remembered from your earlier visit—no
                        need to re-enter your details.
                      </p>
                    </div>

                    <div className="passport-returning-card">
                      <div className="passport-returning-card-top">
                        <span>ACTIVE VISITOR CARD</span>
                        <span className="passport-returning-role-pill">
                          {savedVisitor.role}
                        </span>
                      </div>

                      <div className="passport-returning-grid">
                        <div>
                          <small>NAME</small>
                          <strong>{savedVisitor.name}</strong>
                        </div>
                        <div>
                          <small>EMAIL</small>
                          <strong>{savedVisitor.email}</strong>
                        </div>
                      </div>

                      <div className="passport-returning-org">
                        <small>
                          {savedVisitor.company ? "COMPANY / ORGANISATION" : "PORTFOLIO ACCESS"}
                        </small>
                        <strong>
                          {savedVisitor.company || "Verified One-Tap Returning Pass"}
                        </strong>
                      </div>
                    </div>

                    <div className="passport-returning-actions">
                      <button
                        type="button"
                        className="passport-submit-btn passport-continue-btn"
                        onClick={handleContinueReturning}
                      >
                        <span>CONTINUE AS {savedVisitor.name.toUpperCase()}</span>
                        <FiArrowRight aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        className="passport-switch-btn"
                        onClick={handleSwitchVisitor}
                      >
                        <FiRefreshCw aria-hidden="true" />
                        <span>NOT {savedFirstName.toUpperCase()}? SWITCH VISITOR</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {stage === "cover" && (
                /* STAGE 1: CLOSED LUXURY FRONT PASSPORT COVER */
                <motion.div
                  key="passport-cover-wrap"
                  className="passport-cover-stack"
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.button
                    key="passport-cover"
                    type="button"
                    className="passport-cover-book"
                    onClick={handleOpenCover}
                    initial={{ rotateY: -10 }}
                    animate={{ rotateY: 0 }}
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

                  {onGuestBrowse && (
                    <button
                      type="button"
                      className="passport-guest-link"
                      onClick={() => {
                        playUiTickSound(soundEnabled);
                        onGuestBrowse();
                      }}
                    >
                      In a hurry? Preview Portfolio First →
                    </button>
                  )}
                </motion.div>
              )}

              {stage === "form" && (
                /* STAGE 2: OPEN TWO-PAGE PASSPORT BOOKLET */
                <motion.div
                  key="passport-spread"
                  className="passport-open-book"
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.94, rotateX: 6 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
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
                        Fill your name, email ID, and role opposite to receive
                        your custom Boarding Pass and take off into my portfolio.
                      </p>
                    </div>

                    <div className="passport-mrz" aria-hidden="true">
                      <div>P&lt;INDCHINNASAMY&lt;&lt;VISHNU&lt;PRIYA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
                      <div>VP2026CSDA&lt;9IND0703240F2612319&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;06</div>
                    </div>
                  </div>

                  <div className="passport-spine-fold" aria-hidden="true" />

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
                        <label htmlFor="passport-visitor-company">
                          Company / Organisation (Optional)
                        </label>
                        <input
                          id="passport-visitor-company"
                          type="text"
                          placeholder="e.g., Organization or College (Optional)"
                          value={company}
                          onChange={e => setCompany(e.target.value)}
                          autoComplete="organization"
                        />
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

                      {errors.submit && (
                        <span className="passport-error" role="alert">
                          {errors.submit}
                        </span>
                      )}

                      <button
                        type="submit"
                        className="passport-submit-btn"
                        disabled={submitting || stamped}
                      >
                        <span>
                          {submitting
                            ? "Issuing Boarding Pass..."
                            : "Visit Portfolio of VISHNU PRIYA CHINNASAMY"}
                        </span>
                        {stamped ? <FiCheck aria-hidden="true" /> : <FiArrowRight aria-hidden="true" />}
                      </button>

                      {onGuestBrowse && (
                        <button
                          type="button"
                          className="passport-guest-form-link"
                          onClick={() => {
                            playUiTickSound(soundEnabled);
                            onGuestBrowse();
                          }}
                        >
                          Skip for now · Preview Portfolio as Guest →
                        </button>
                      )}
                    </form>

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

              {stage === "boarding" && visitorData && (
                /* STAGE 3: BESPOKE BOARDING PASS TICKET */
                <motion.div
                  key="boarding-pass"
                  className="boarding-pass-card"
                  data-lenis-prevent
                  initial={{ opacity: 0, y: 26, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 0.96 }}
                  transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Main Left Boarding Ticket */}
                  <div className="boarding-main">
                    <div className="boarding-topbar">
                      <div className="boarding-airline">
                        <span className="boarding-airline-mark">VP</span>
                        <div>
                          <strong>VP CREATIVE AIRWAYS</strong>
                          <span>FIRST CLASS · PORTFOLIO EXPRESS</span>
                        </div>
                      </div>
                      <span className="boarding-status-pill">BOARDING PASS · GATE 01</span>
                    </div>

                    {/* Departure -> Arrival Airport Codes */}
                    <div className="boarding-route-row">
                      <div className="boarding-airport">
                        <span>VISITOR ORIGIN</span>
                        <strong>CBE</strong>
                        <small>Studio Check-In</small>
                      </div>

                      <div className="boarding-flight-path" aria-hidden="true">
                        <span className="boarding-path-line" />
                        <span className="boarding-plane-badge">
                          <FiNavigation />
                        </span>
                        <span className="boarding-path-line" />
                      </div>

                      <div className="boarding-airport is-dest">
                        <span>DESTINATION</span>
                        <strong>VPW</strong>
                        <small>Vishnu Priya Portfolio</small>
                      </div>
                    </div>

                    {/* Passenger Verification Grid */}
                    <div className="boarding-details-grid">
                      <div>
                        <span>PASSENGER NAME</span>
                        <strong>{visitorData.name}</strong>
                      </div>
                      <div>
                        <span>VISITOR EMAIL</span>
                        <strong>{visitorData.email}</strong>
                      </div>
                      <div>
                        <span>ROLE / CLASS</span>
                        <strong>{visitorData.role}</strong>
                      </div>
                      <div>
                        <span>FLIGHT / SEAT</span>
                        <strong>{issueCode} · 01A</strong>
                      </div>
                    </div>

                    <div className="boarding-actions">
                      <button
                        type="button"
                        className="boarding-launch-btn"
                        onClick={handleLaunchFlight}
                      >
                        <FiNavigation aria-hidden="true" />
                        <span>Board Flight to VISHNU PRIYA CHINNASAMY&apos;s Portfolio</span>
                        <FiArrowRight aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Perforated Tear Divider */}
                  <div className="boarding-perforation" aria-hidden="true">
                    <span className="perf-notch top" />
                    <span className="perf-line" />
                    <span className="perf-notch bottom" />
                  </div>

                  {/* Right Tear-Off Stub */}
                  <div className="boarding-stub">
                    <div className="boarding-stub-head">
                      <span>BOARDING STUB</span>
                      <strong>{issueCode}</strong>
                    </div>

                    <div className="boarding-stub-meta">
                      <div>
                        <small>PASSENGER</small>
                        <strong>{visitorData.name}</strong>
                      </div>
                      <div>
                        <small>CABIN</small>
                        <strong>{visitorData.role}</strong>
                      </div>
                      <div>
                        <small>GATE / SEAT</small>
                        <strong>G-01 · 01A</strong>
                      </div>
                    </div>

                    <div className="boarding-barcode" aria-hidden="true">
                      <div className="barcode-bars" />
                      <span>{issueCode} · {visitorData.email.toUpperCase()}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {stage === "flight" && visitorData && (
                /* STAGE 4: CINEMATIC FLIGHT TAKEOFF SEQUENCE */
                <motion.div
                  key="flight-takeoff"
                  className="flight-takeoff-stage"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flight-hud-top">
                    <span>FLIGHT {issueCode} · CBE → VPW</span>
                    <strong>ALT {altitude.toLocaleString()} FT</strong>
                  </div>

                  <div className="flight-sky-canvas">
                    <svg viewBox="0 0 640 240" className="flight-arc-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="contrailGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="rgba(82,133,255,0.1)" />
                          <stop offset="100%" stopColor="#8eb2ff" />
                        </linearGradient>
                      </defs>

                      {/* Horizon & Runway Grid */}
                      <line x1="20" y1="208" x2="620" y2="208" stroke="rgba(244,241,234,0.18)" strokeDasharray="6 6" />
                      <circle cx="58" cy="208" r="5" fill="#e6c98c" />
                      <circle cx="582" cy="42" r="6" fill="#5b8cff" />

                      {/* Curved Flight Trajectory */}
                      <motion.path
                        d="M 58 208 Q 270 198, 582 42"
                        fill="none"
                        stroke="url(#contrailGrad)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>

                    {/* Flying Jet Gliding Up Along Trajectory */}
                    <motion.div
                      className="flight-plane-craft"
                      initial={{ left: "7%", bottom: "11%", rotate: -6, scale: 0.9 }}
                      animate={{
                        left: ["7%", "48%", "89%"],
                        bottom: ["11%", "38%", "79%"],
                        rotate: [-6, -24, -34],
                        scale: [0.9, 1.15, 1.05]
                      }}
                      transition={{ duration: 1.42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <svg viewBox="0 0 36 36" width="38" height="38" aria-hidden="true">
                        <path
                          d="M34 18 L21 15 L11 3 L7 3 L12 15 L4 15 L1.5 11 L0 11 L2 18 L0 25 L1.5 25 L4 21 L12 21 L7 33 L11 33 L21 21 Z"
                          fill="#f6f3ec"
                        />
                      </svg>
                    </motion.div>
                  </div>

                  <div className="flight-caption-bar">
                    <div>
                      <small>PASSENGER {visitorData.name.toUpperCase()}</small>
                      <strong>Taking off to Vishnu Priya Chinnasamy&apos;s Portfolio...</strong>
                    </div>
                    <button
                      type="button"
                      className="flight-skip-btn"
                      onClick={() => onEnterPortfolio(visitorData)}
                    >
                      Land Now →
                    </button>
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
