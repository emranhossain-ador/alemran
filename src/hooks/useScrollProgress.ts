"use client";

import { useEffect, useState } from "react";

interface ScrollState {
    /** Page scroll progress from 0 to 1. */
    progress: number;
    /** True once the page has been scrolled a little. */
    scrolled: boolean;
    /** Current vertical scroll position in pixels. */
    scrollY: number;
}

/**
 * Tracks page scroll position with a rAF-throttled scroll listener.
 */
export function useScrollProgress(): ScrollState {
    const [state, setState] = useState<ScrollState>({
        progress: 0,
        scrolled: false,
        scrollY: 0,
    });

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const scrollY = window.scrollY;
            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0;

            setState({ progress, scrolled: scrollY > 12, scrollY });
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return state;
}
