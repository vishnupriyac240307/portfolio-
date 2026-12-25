import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiLink,
  FiShield,
  FiX,
  FiZoomIn,
  FiZoomOut
} from "react-icons/fi";
import { buildDeepLinkUrl, getDocumentDeepLinkInfo } from "../utils/deepLink";

const ZOOM_STEPS = [75, 100, 125, 150, 175, 200];

export default function CertificateViewerModal({ documentItem, onClose }) {
  const [zoom, setZoom] = useState(100);
  const [status, setStatus] = useState("idle"); // idle | loading | ready | error
  const [pageCount, setPageCount] = useState(0);
  const [containerWidth, setContainerWidth] = useState(760);
  const [copiedLink, setCopiedLink] = useState(false);

  const stageRef = useRef(null);
  const scrollRef = useRef(null);
  const canvasHostRef = useRef(null);

  const fileUrl = documentItem?.file || "";
  const isImage = /\.(png|jpe?g|webp)$/i.test(fileUrl);
  const fileName = fileUrl.split("/").pop() || "certificate.pdf";

  useEffect(() => {
    setZoom(100);
    setPageCount(0);
    setStatus("idle");
    setCopiedLink(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
      scrollRef.current.scrollLeft = 0;
    }
  }, [fileUrl]);

  const deepLinkInfo = getDocumentDeepLinkInfo(documentItem);
  const handleCopyDirectLink = async () => {
    if (!deepLinkInfo) return;
    const shareUrl = buildDeepLinkUrl(deepLinkInfo.param, deepLinkInfo.value);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  useEffect(() => {
    if (!documentItem) return undefined;
    const onKeyDown = event => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [documentItem, onClose]);

  useEffect(() => {
    if (!documentItem || !stageRef.current) return undefined;
    const measure = () => {
      if (!stageRef.current) return;
      const w = stageRef.current.clientWidth;
      if (w > 100) setContainerWidth(w);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [documentItem]);

  // Render original PDF via PDF.js directly onto crisp high-DPI canvas(es)
  useEffect(() => {
    if (!documentItem || !fileUrl || isImage) return undefined;

    let cancelled = false;
    let loadingTask = null;

    const renderPdf = async () => {
      try {
        setStatus("loading");
        const [{ getDocument, GlobalWorkerOptions }, workerMod] = await Promise.all([
          import("pdfjs-dist"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url")
        ]);
        GlobalWorkerOptions.workerSrc = workerMod.default;

        loadingTask = getDocument({ url: fileUrl });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        setPageCount(pdfDoc.numPages);
        const host = canvasHostRef.current;
        if (!host) return;
        host.innerHTML = "";

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const usableWidth = Math.max(containerWidth - 36, 260);
        const zoomFactor = zoom / 100;

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) return;

          const unscaledViewport = page.getViewport({ scale: 1 });
          const fitScale = usableWidth / unscaledViewport.width;
          const displayScale = fitScale * zoomFactor;
          const displayViewport = page.getViewport({ scale: displayScale });
          const renderViewport = page.getViewport({ scale: displayScale * dpr });

          const pageWrap = document.createElement("div");
          pageWrap.className = "cert-canvas-page";

          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(renderViewport.width);
          canvas.height = Math.ceil(renderViewport.height);
          canvas.style.width = `${Math.floor(displayViewport.width)}px`;
          canvas.style.height = `${Math.floor(displayViewport.height)}px`;

          const ctx = canvas.getContext("2d");
          pageWrap.appendChild(canvas);
          host.appendChild(pageWrap);

          await page.render({ canvasContext: ctx, canvas, viewport: renderViewport }).promise;
          if (cancelled) return;
        }

        setStatus("ready");
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      if (loadingTask && typeof loadingTask.destroy === "function") {
        loadingTask.destroy();
      }
    };
  }, [documentItem, fileUrl, isImage, zoom, containerWidth]);

  const handleZoomOut = () => {
    const idx = ZOOM_STEPS.indexOf(zoom);
    if (idx > 0) setZoom(ZOOM_STEPS[idx - 1]);
  };

  const handleZoomIn = () => {
    const idx = ZOOM_STEPS.indexOf(zoom);
    if (idx < ZOOM_STEPS.length - 1) setZoom(ZOOM_STEPS[idx + 1]);
  };

  return (
    <AnimatePresence>
      {documentItem && (
        <motion.div
          className="modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={documentItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel cert-viewer-panel"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header & Close */}
            <div className="cert-viewer-header">
              <div style={{ minWidth: 0 }}>
                <span className="cert-viewer-issuer">
                  {documentItem.provider || documentItem.organization || "VERIFIED CREDENTIAL"}
                </span>
                <h3 className="cert-viewer-title">{documentItem.title}</h3>
                <div className="cert-viewer-meta">
                  {documentItem.type && <span>{documentItem.type}</span>}
                  {(documentItem.issueDate || documentItem.year) && (
                    <span>Issued {documentItem.issueDate || documentItem.year}</span>
                  )}
                  {pageCount > 0 && (
                    <span>{pageCount === 1 ? "1 Page" : `${pageCount} Pages`}</span>
                  )}
                  {documentItem.credentialId && (
                    <span className="cert-viewer-id">
                      <FiShield aria-hidden="true" /> ID: {documentItem.credentialId}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="cert-viewer-close"
                onClick={onClose}
                aria-label="Close certificate viewer"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Toolbar */}
            <div className="cert-viewer-toolbar">
              <div className="cert-zoom-controls" aria-label="Zoom controls">
                <button
                  type="button"
                  className="cert-tool-btn"
                  onClick={handleZoomOut}
                  disabled={zoom <= ZOOM_STEPS[0]}
                  aria-label="Zoom out"
                >
                  <FiZoomOut aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cert-tool-btn is-readout"
                  onClick={() => setZoom(100)}
                  title="Reset zoom to 100%"
                >
                  {zoom}%
                </button>
                <button
                  type="button"
                  className="cert-tool-btn"
                  onClick={handleZoomIn}
                  disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                  aria-label="Zoom in"
                >
                  <FiZoomIn aria-hidden="true" />
                </button>
              </div>

              <div className="cert-viewer-actions">
                {deepLinkInfo && (
                  <button
                    type="button"
                    onClick={handleCopyDirectLink}
                    className="cert-action-btn"
                    title="Copy sharable direct link"
                  >
                    {copiedLink ? <FiCheck aria-hidden="true" /> : <FiLink aria-hidden="true" />}
                    <span>{copiedLink ? "Copied Link!" : "Copy Link"}</span>
                  </button>
                )}
                {documentItem.verifyUrl && (
                  <a
                    href={documentItem.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cert-action-btn"
                  >
                    <span>{documentItem.verifyLabel || "Verify Credential"}</span>
                    <FiExternalLink aria-hidden="true" />
                  </a>
                )}
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-action-btn"
                >
                  <span>Open in New Tab</span>
                  <FiExternalLink aria-hidden="true" />
                </a>
                <a
                  href={fileUrl}
                  download={fileName}
                  className="cert-action-btn is-primary"
                >
                  <FiDownload aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

            {/* Original Quality Document Stage */}
            <div ref={stageRef} className="cert-viewer-stage" data-lenis-prevent>
              {isImage ? (
                <div ref={scrollRef} className="cert-pdf-scroll" data-lenis-prevent tabIndex={0}>
                  <div style={{ width: `${zoom}%`, minWidth: "100%" }}>
                    <img
                      src={fileUrl}
                      alt={`${documentItem.title} certificate`}
                      className="cert-stage-img"
                    />
                  </div>
                </div>
              ) : (
                <div ref={scrollRef} className="cert-pdf-scroll" data-lenis-prevent tabIndex={0}>
                  {status === "loading" && (
                    <div className="cert-stage-status">
                      <FiFileText aria-hidden="true" />
                      <span>Rendering original PDF...</span>
                    </div>
                  )}

                  {status === "error" && (
                    <div className="cert-stage-status is-error">
                      <FiFileText aria-hidden="true" />
                      <div>
                        <p style={{ margin: "0 0 10px" }}>
                          Unable to render inline preview in this browser. Open or download the original PDF below.
                        </p>
                        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cert-action-btn"
                          >
                            <span>Open PDF</span>
                            <FiExternalLink aria-hidden="true" />
                          </a>
                          <a
                            href={fileUrl}
                            download={fileName}
                            className="cert-action-btn is-primary"
                          >
                            <FiDownload aria-hidden="true" />
                            <span>Download PDF</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <div
                    ref={canvasHostRef}
                    className="cert-canvas-host"
                    style={{ display: status === "error" ? "none" : "flex" }}
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
