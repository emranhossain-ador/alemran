"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Loader2, Maximize2, Minimize2, RotateCw } from "lucide-react";
import { RESUME_FILE_ID, RESUME_SHARE_URL, RESUME_VIEW_URL } from "../../data/resume";
import DownloadResumeButton, { OpenResumeLink } from "./DownloadResumeButton";

/**
 * Embeds the Google Drive PDF viewer inside a styled "paper" frame.
 *
 * Drive renders the document cross-origin, so there is no way to read its
 * load state — a timer guarantees the skeleton clears even if `onload` is
 * never fired. A reload button and an external-link escape hatch cover the
 * case where the embed is blocked by a browser extension or CSP.
 */
const ResumeViewer = () => {
    const [loaded, setLoaded] = useState(false);
    const [frameKey, setFrameKey] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const frameRef = useRef<HTMLDivElement>(null);

    // Reloading the frame must clear the skeleton. Done during render instead
    // of in an effect to avoid a cascading commit.
    const [lastKey, setLastKey] = useState(frameKey);
    if (lastKey !== frameKey) {
        setLastKey(frameKey);
        setLoaded(false);
    }

    // Safety net: never leave the skeleton spinning forever.
    useEffect(() => {
        const timer = window.setTimeout(() => setLoaded(true), 5000);
        return () => window.clearTimeout(timer);
    }, [frameKey]);

    useEffect(() => {
        const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener("fullscreenchange", onChange);
        return () => document.removeEventListener("fullscreenchange", onChange);
    }, []);

    const toggleFullscreen = () => {
        const node = frameRef.current;
        if (!node) return;
        if (document.fullscreenElement) {
            void document.exitFullscreen();
        } else {
            void node.requestFullscreen?.().catch(() => undefined);
        }
    };

    return (
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/25">
            {/* Viewer toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/50 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                        <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold">Emran-Hossain-Resume.pdf</p>
                        <p className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                            {loaded ? "Loaded from Google Drive" : "Fetching document…"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={() => setFrameKey((k) => k + 1)}
                        aria-label="Reload resume preview"
                        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
                    >
                        <RotateCw className={`h-4 w-4${loaded ? "" : " animate-spin"}`} />
                    </button>
                    <button
                        type="button"
                        onClick={toggleFullscreen}
                        aria-label={isFullscreen ? "Exit fullscreen" : "View resume fullscreen"}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
                    >
                        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                    </button>
                    <span className="mx-1 hidden h-6 w-px bg-border sm:block" />
                    <DownloadResumeButton size="sm" variant="primary" className="hidden sm:inline-flex" />
                </div>
            </div>

            {/* Document surface */}
            <div ref={frameRef} className="relative aspect-[3/4] w-full bg-[#1b1f23] sm:aspect-[4/3] lg:aspect-[16/11]">
                <iframe
                    key={frameKey}
                    src={RESUME_VIEW_URL}
                    title="Emran Hossain — Full Stack Developer resume"
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
                    // Drive's viewer paints its own chrome; allow it to fill the frame.
                    allow="clipboard-write"
                />

                {/* Skeleton overlay */}
                <div
                    className={`absolute inset-0 grid place-items-center bg-[#12161a] transition-opacity duration-500 ${
                        loaded ? "pointer-events-none opacity-0" : "opacity-100"
                    }`}
                    aria-hidden={loaded}
                >
                    <div className="flex flex-col items-center gap-4 px-6 text-center">
                        <div className="shimmer h-40 w-32 rounded-lg border border-border sm:h-52 sm:w-40" />
                        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                            Loading resume
                        </p>
                    </div>
                </div>
            </div>

            {/* Viewer footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3.5 sm:px-5">
                <p className="text-xs text-muted-foreground">
                    Hosted on Google Drive · file id{" "}
                    <span className="font-mono text-[11px] text-primary">{RESUME_FILE_ID.slice(0, 10)}…</span>
                </p>
                <div className="flex items-center gap-4">
                    <OpenResumeLink href={RESUME_SHARE_URL}>Open in Drive</OpenResumeLink>
                    <DownloadResumeButton size="sm" variant="outline" className="sm:hidden" />
                </div>
            </div>
        </div>
    );
};

export default ResumeViewer;
