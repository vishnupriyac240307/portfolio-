import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiBookOpen, FiCheck, FiCopy, FiX } from "react-icons/fi";

export default function PublicationDetailsModal({ publication, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [publication]);

  useEffect(() => {
    if (!publication) return undefined;
    const onKeyDown = event => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [publication, onClose]);

  const handleCopyCitation = async () => {
    if (!publication) return;
    const citationParts = [
      publication.author ? `${publication.author}.` : "",
      `(${publication.year}).`,
      publication.chapterNumber
        ? `Chapter ${publication.chapterNumber}: ${publication.title}.`
        : `${publication.title}.`,
      publication.bookTitle ? `In ${publication.bookTitle}` : "",
      publication.edition ? `(${publication.edition}).` : "",
      publication.organization ? `${publication.organization}.` : "",
      publication.isbn ? `ISBN ${publication.isbn}.` : ""
    ]
      .filter(Boolean)
      .join(" ");

    try {
      await navigator.clipboard.writeText(citationParts);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard permission denials
    }
  };

  return (
    <AnimatePresence>
      {publication && (
        <motion.div
          className="modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={`Publication details: ${publication.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel pub-details-panel"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <div className="pub-modal-head">
              <div>
                <div className="pub-modal-badges">
                  <span className="cert-viewer-issuer" style={{ marginBottom: 0 }}>
                    <FiBookOpen aria-hidden="true" style={{ marginRight: "6px", verticalAlign: "middle" }} />
                    {publication.type}
                  </span>
                  {publication.chapterNumber && (
                    <span className="research-chapter-badge">
                      CHAPTER {publication.chapterNumber}
                    </span>
                  )}
                </div>
                <h3 className="pub-modal-title">{publication.title}</h3>
                {publication.bookTitle && (
                  <p className="pub-modal-book">
                    In <em>{publication.bookTitle}</em>
                  </p>
                )}
              </div>

              <button
                type="button"
                className="cert-viewer-close"
                onClick={onClose}
                aria-label="Close publication details"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className="pub-meta-grid">
              {publication.author && (
                <div className="pub-meta-item">
                  <span>Author</span>
                  <strong>{publication.author}</strong>
                </div>
              )}
              {publication.institution && (
                <div className="pub-meta-item">
                  <span>Institution</span>
                  <strong>{publication.institution}</strong>
                </div>
              )}
              <div className="pub-meta-item">
                <span>Publisher</span>
                <strong>{publication.organization}</strong>
              </div>
              {publication.chapterNumber && (
                <div className="pub-meta-item">
                  <span>Chapter</span>
                  <strong>Chapter {publication.chapterNumber}</strong>
                </div>
              )}
              {publication.edition && (
                <div className="pub-meta-item">
                  <span>Edition</span>
                  <strong>{publication.edition}</strong>
                </div>
              )}
              <div className="pub-meta-item">
                <span>Publication Year</span>
                <strong>{publication.year}</strong>
              </div>
              {publication.isbn && (
                <div className="pub-meta-item is-mono">
                  <span>ISBN</span>
                  <strong>{publication.isbn}</strong>
                </div>
              )}
            </div>

            <div className="pub-abstract-box">
              <span className="mono-eyebrow" style={{ marginBottom: "8px" }}>
                CHAPTER SUMMARY
              </span>
              <p>{publication.description}</p>
            </div>

            {publication.areas && publication.areas.length > 0 && (
              <div className="tech-chip-row" style={{ marginTop: "14px" }}>
                {publication.areas.map(area => (
                  <span key={area} className="tech-chip">
                    {area}
                  </span>
                ))}
              </div>
            )}

            <div className="pub-modal-footer">
              <button
                type="button"
                className="btn-ghost"
                onClick={handleCopyCitation}
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <span>{copied ? "Citation Copied" : "Copy Reference"}</span>
              </button>
              <button type="button" className="btn-primary" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
