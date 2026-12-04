"use client";

import { useState } from "react";
import { Check, Download, ExternalLink, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import {
    RESUME_DOWNLOAD_URL,
    RESUME_FALLBACK_DOWNLOAD_URL,
    RESUME_FILE_NAME,
} from "../../data/resume";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface DownloadResumeButtonProps {
    variant?: Variant;
    size?: Size;
    className?: string;
    /** Overrides the default "Download CV" label. */
    label?: string;
    /** Hides the text and renders a square icon-only button. */
    iconOnly?: boolean;
    ariaLabel?: string;
}

const sizeStyles: Record<Size, string> = {
    sm: "gap-2 rounded-lg px-4 py-2 text-xs",
    md: "gap-2.5 rounded-xl px-5 py-3 text-sm",
    lg: "gap-3 rounded-xl px-7 py-4 text-sm",
};

const variantStyles: Record<Variant, string> = {
    primary:
        "bg-primary text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)] hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_34px_-6px_var(--primary)]",
    outline:
        "border border-border bg-card/60 text-foreground backdrop-blur-md hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10",
    ghost:
        "text-muted-foreground hover:text-primary",
};

/**
 * Downloads the Google Drive resume as a real PDF.
 *
 * The file is pulled through `/api/resume` so the browser receives an
 * attachment with a proper filename. If that route ever fails (offline, Drive
 * hiccup) it falls back to the direct Drive download URL.
 */
const DownloadResumeButton = ({
    variant = "primary",
    size = "md",
    className = "",
    label = "Download CV",
    iconOnly = false,
    ariaLabel,
}: DownloadResumeButtonProps) => {
    const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

    const handleDownload = async () => {
        if (status === "loading") return;
        setStatus("loading");

        try {
            const res = await fetch(RESUME_DOWNLOAD_URL, { cache: "no-store" });
            if (!res.ok) throw new Error(`Request failed: ${res.status}`);

            const blob = await res.blob();
            if (!blob.size) throw new Error("Empty resume payload");

            const url = URL.createObjectURL(blob);
            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download = RESUME_FILE_NAME;
            anchor.rel = "noopener";
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);

            setStatus("done");
            toast.success("Resume downloaded — check your downloads.");
            window.setTimeout(() => setStatus("idle"), 2200);
        } catch {
            // Graceful fallback: hand the browser straight to Google Drive.
            const anchor = document.createElement("a");
            anchor.href = RESUME_FALLBACK_DOWNLOAD_URL;
            anchor.download = RESUME_FILE_NAME;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();

            toast.info("Opening the direct download link.");
            setStatus("idle");
        }
    };

    const content = {
        idle: (
            <>
                <Download className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
                {!iconOnly && <span>{label}</span>}
            </>
        ),
        loading: (
            <>
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                {!iconOnly && <span>Preparing PDF…</span>}
            </>
        ),
        done: (
            <>
                <Check className="h-4 w-4 shrink-0" />
                {!iconOnly && <span>Downloaded</span>}
            </>
        ),
    }[status];

    return (
        <button
            type="button"
            onClick={handleDownload}
            disabled={status === "loading"}
            aria-busy={status === "loading"}
            aria-label={ariaLabel ?? (iconOnly ? "Download resume as PDF" : undefined)}
            title={iconOnly ? "Download resume (PDF)" : undefined}
            className={`group btn-sheen inline-flex cursor-pointer items-center justify-center font-semibold tracking-wide transition-all duration-300 active:translate-y-0 active:scale-95 disabled:cursor-wait ${sizeStyles[size]} ${variantStyles[variant]} ${
                iconOnly ? "aspect-square !px-0 !py-0" : ""
            } ${className}`}
        >
            {content}
        </button>
    );
};

/** Secondary link that opens the resume in a new tab (Drive or proxy). */
export const OpenResumeLink = ({
    href,
    children = "Open in new tab",
    className = "",
}: {
    href: string;
    children?: React.ReactNode;
    className?: string;
}) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:text-primary ${className}`}
    >
        {children}
        <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
);

export default DownloadResumeButton;
