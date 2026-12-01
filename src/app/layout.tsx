import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer } from "react-toastify";

export const metadata: Metadata = {
  title: "alemran",
  description:
    "I engineer high-performance full-stack applications with a focus on clean architecture, scalable infrastructure, and seamless user experiences.",
  // Icons come from the file conventions in this directory (no metadata
  // entry needed): src/app/favicon.ico and src/app/icon.png are picked up
  // automatically and emitted as <link rel="icon"> tags.
};

// Same Google Fonts request as the original src/index.css @import.
// Turbopack's production CSS pipeline drops external @import rules, so the
// stylesheet is loaded via <link> instead (React hoists it into <head>).
const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Space+Grotesk:wght@300..700&display=swap";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        <ToastContainer />
        {children}
      </body>
    </html>
  );
}
