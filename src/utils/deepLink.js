import { certifications, profile, projects, publications } from "../data";

export function slugifyValue(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\.pdf$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getDocumentDeepLinkInfo(doc) {
  if (!doc) return null;
  if (doc.file === profile.resumeUrl || doc.id === "resume") {
    return { param: "doc", value: "resume" };
  }
  if (doc.id) {
    return { param: "cert", value: doc.id };
  }
  if (doc.file) {
    const base = doc.file.split("/").pop() || "";
    const slug = slugifyValue(base);
    if (slug) return { param: "cert", value: slug };
  }
  const titleSlug = slugifyValue(doc.title);
  return titleSlug ? { param: "cert", value: titleSlug } : null;
}

export function buildDeepLinkUrl(param, value) {
  if (typeof window === "undefined") return "";
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set(param, value);
  return url.toString();
}

export function resolveDeepLinkFromSearch(search) {
  const params = new URLSearchParams(search || "");
  const projectSlug = (params.get("project") || "").trim();
  if (projectSlug) {
    const matchedProject = projects.find(
      p => p.id === projectSlug || slugifyValue(p.title) === slugifyValue(projectSlug)
    );
    if (matchedProject) {
      return { type: "project", item: matchedProject };
    }
  }

  const docSlug = (params.get("doc") || params.get("cert") || "").trim();
  if (!docSlug) return null;

  if (docSlug.toLowerCase() === "resume" || docSlug.toLowerCase() === "cv") {
    return {
      type: "document",
      item: {
        id: "resume",
        provider: profile.name,
        title: "Curriculum Vitae / Resume",
        type: "PDF Document",
        year: "2026",
        file: profile.resumeUrl
      }
    };
  }

  const targetNorm = slugifyValue(docSlug);
  const matchedCert = certifications.find(c => {
    if (c.id === docSlug) return true;
    const fileSlug = slugifyValue((c.file || "").split("/").pop() || "");
    return fileSlug === targetNorm || slugifyValue(c.title) === targetNorm;
  });
  if (matchedCert) {
    return { type: "document", item: matchedCert };
  }

  const matchedPub = publications.find(p => {
    if (!p.file && !p.paperFile) return false;
    if (p.id === docSlug) return true;
    const certSlug = slugifyValue((p.file || "").split("/").pop() || "");
    const paperSlug = slugifyValue((p.paperFile || "").split("/").pop() || "");
    return (
      (certSlug && certSlug === targetNorm) ||
      (paperSlug && paperSlug === targetNorm) ||
      slugifyValue(p.title) === targetNorm
    );
  });
  if (matchedPub) {
    const usePaper =
      matchedPub.paperFile &&
      slugifyValue((matchedPub.paperFile || "").split("/").pop() || "") === targetNorm;
    const targetFile = usePaper ? matchedPub.paperFile : matchedPub.file || matchedPub.paperFile;
    return {
      type: "document",
      item: {
        id: matchedPub.id || slugifyValue((targetFile || "").split("/").pop() || matchedPub.title),
        provider: matchedPub.organization || "RESEARCH PUBLICATION",
        title: matchedPub.title,
        type: usePaper ? "Published Research Paper" : matchedPub.type || "Publication PDF",
        year: matchedPub.publishedDate || matchedPub.year || "",
        file: targetFile,
        verifyUrl: matchedPub.paperExternalUrl || undefined,
        verifyLabel: "View Publication"
      }
    };
  }

  return null;
}
