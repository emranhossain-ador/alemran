/**
 * Resume configuration.
 *
 * The CV lives on Google Drive so it can be updated without redeploying the
 * site. It is surfaced in two ways:
 *
 *  1. VIEW   -> the Drive preview endpoint, embedded in an <iframe>.
 *  2. DOWNLOAD -> /api/resume, a small server route that proxies the file and
 *                 re-emits it with `Content-Disposition: attachment`, which
 *                 guarantees a real PDF download instead of a Drive interstitial.
 */

/** File id taken from the share link: drive.google.com/file/d/<id>/view */
export const RESUME_FILE_ID = "1WRgjSwDF8MlMw-8R7jPh_WvUPjCx3tF0";

/** Human readable file name used for the download. */
export const RESUME_FILE_NAME = "Emran-Hossain-Full-Stack-Developer-Resume.pdf";

/** Embeddable Google Drive viewer (requires "anyone with the link" access). */
export const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_FILE_ID}/preview`;

/** Original share link, used as a "open in Drive" fallback. */
export const RESUME_SHARE_URL = `https://drive.google.com/file/d/${RESUME_FILE_ID}/view?usp=drive_link`;

/** Direct-to-browser download served by our own route (preferred). */
export const RESUME_DOWNLOAD_URL = "/api/resume";

/** Last-resort download URL if the proxy route is unavailable. */
export const RESUME_FALLBACK_DOWNLOAD_URL = `https://drive.usercontent.google.com/download?id=${RESUME_FILE_ID}&export=download`;

/** Sections a reviewer will find inside the PDF. */
export const RESUME_HIGHLIGHTS = [
  { title: "Professional Summary", detail: "Full-stack focus with a product mindset." },
  { title: "Technical Skills", detail: "Frontend, backend, databases, auth & payments." },
  { title: "Selected Projects", detail: "Production apps with live links and source." },
  { title: "Education & Certifications", detail: "Academic background and coursework." },
  { title: "Contact & References", detail: "Direct channels for follow-up." },
] as const;

/** Quick contact facts rendered beside the viewer. */
export const RESUME_FACTS = [
  { label: "Role", value: "Full Stack Developer" },
  { label: "Location", value: "Dhaka, Bangladesh" },
  { label: "Email", value: "emranhossain.ador@gmail.com", href: "mailto:emranhossain.ador@gmail.com" },
  { label: "Phone", value: "+880 1851-384660", href: "tel:+8801851384660" },
  { label: "Languages", value: "Bengali (native), English (professional)" },
  { label: "Status", value: "Open to opportunities" },
] as const;
