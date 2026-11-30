"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
    /** Final value to count up to. */
    end: number;
    /** Animation duration in milliseconds. */
    duration?: number;
    prefix?: string;
    suffix?: string;
    /** Pads the number with leading zeros, e.g. 3 -> "03". */
    pad?: number;
    className?: string;
}

/**
 * Animates a number from 0 to `end` the first time it scrolls into view.
 */
const CountUp = ({
    end,
    duration = 1600,
    prefix = "",
    suffix = "",
    pad = 0,
    className = "",
}: CountUpProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    const [value, setValue] = useState(0);
    const hasStarted = useRef(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const finish = () => setValue(end);

        if (typeof IntersectionObserver === "undefined") {
            finish();
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting || hasStarted.current) continue;
                    hasStarted.current = true;
                    observer.unobserve(entry.target);

                    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                        finish();
                        return;
                    }

                    const start = performance.now();
                    const tick = (now: number) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setValue(Math.round(end * eased));
                        if (progress < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                    return;
                }
            },
            { threshold: 0.4 },
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [end, duration]);

    const display = pad > 0 ? String(value).padStart(pad, "0") : String(value);

    return (
        <span ref={ref} className={className}>
            {prefix}
            {display}
            {suffix}
        </span>
    );
};

export default CountUp;
