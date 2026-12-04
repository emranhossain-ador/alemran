import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { site } from "../data/site";

export const metadata: Metadata = {
  // NOTE: add `metadataBase: new URL("https://your-domain.com")` once the
  // production domain is known so Open Graph URLs resolve absolutely.
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.tagline,
  keywords: [
    "AL Emran",
    "Emran Hossain",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Laravel Developer",
    "Node.js Developer",
    "Web Developer Dhaka",
    "Bangladesh Freelance Developer",
    "Portfolio",
  ],
  authors: [{ name: site.fullName, url: "https://github.com/emranhossain-ador" }],
  creator: site.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${site.name} — ${site.role}`,
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
    creator: "@emranhossainzx",
  },
  robots: { index: true, follow: true },
  // Icons come from the file conventions in this directory (no metadata
  // entry needed): src/app/favicon.ico and src/app/icon.png are picked up
  // automatically and emitted as <link rel="icon"> tags.
};

// Same Google Fonts request as the original src/index.css @import.
// Turbopack's production CSS pipeline drops external @import rules, so the
// stylesheet is loaded via <link> instead (React hoists it into <head>).
const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Space+Grotesk:wght@300..700&family=JetBrains+Mono:wght@400..700&display=swap";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        <ToastContainer
          position="bottom-right"
          autoClose={3500}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="dark"
          toastClassName="!rounded-xl !border !border-border !bg-card !text-foreground !font-sans"
        />
        {children}
      </body>
    </html>
  );
}
