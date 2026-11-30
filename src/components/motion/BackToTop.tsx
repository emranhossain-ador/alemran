"use client";

import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "../../hooks/useScrollProgress";

/**
 * Floating "back to top" button that fades in after scrolling and shows
 * a live ring of the page's scroll progress.
 */
const BackToTop = () => {
    const { progress, scrollY } = useScrollProgress();
    const isVisible = scrollY > 600;

    const radius = 20;
    const circumference = 2 * Math.PI * radius;

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            tabIndex={isVisible ? 0 : -1}
            className={`group fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-card text-primary shadow-xl shadow-black/20 ring-1 ring-border transition-all duration-500 ease-out hover:bg-primary hover:text-primary-foreground hover:ring-primary ${
                isVisible
                    ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none translate-y-4 scale-75 opacity-0"
            }`}
        >
            <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 48 48"
                aria-hidden="true"
            >
                <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.15"
                    strokeWidth="2.5"
                />
                <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - progress)}
                    className="transition-[stroke-dashoffset] duration-200"
                />
            </svg>
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
    );
};

export default BackToTop;
