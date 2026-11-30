"use client";

import { useEffect, useRef, useState } from "react";

interface SkillBarProps {
    name: string;
    percent: number;
    /** Stagger delay before the bar starts filling, in milliseconds. */
    delay?: number;
}

/**
 * Skill progress bar that fills (and counts its percentage up) the first
 * time it scrolls into view.
 */
const SkillBar = ({ name, percent, delay = 0 }: SkillBarProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [value, setValue] = useState(0);
    const hasStarted = useRef(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        if (typeof IntersectionObserver === "undefined") {
            queueMicrotask(() => setValue(percent));
            return;
        }

        let rafId = 0;
        let timeoutId = 0;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting || hasStarted.current) continue;
                    hasStarted.current = true;
                    observer.unobserve(entry.target);

                    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                        setValue(percent);
                        return;
                    }

                    const duration = 1300;
                    let startTime = 0;
                    const tick = (now: number) => {
                        if (!startTime) startTime = now;
                        const progress = Math.min((now - startTime) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setValue(Math.round(percent * eased));
                        if (progress < 1) rafId = requestAnimationFrame(tick);
                    };

                    timeoutId = window.setTimeout(() => {
                        rafId = requestAnimationFrame(tick);
                    }, delay);
                    return;
                }
            },
            { threshold: 0.35 },
        );

        observer.observe(node);

        return () => {
            observer.disconnect();
            window.clearTimeout(timeoutId);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [percent, delay]);

    return (
        <div ref={ref} className="group cursor-default">
            <div className="flex items-center justify-between text-sm font-medium">
                <span className="transition-colors duration-300 group-hover:text-primary">{name}</span>
                <span className="tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                    {value}%
                </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                <div
                    className="h-full rounded-full bg-linear-to-r from-primary to-accent shadow-[0_0_10px_-2px_var(--primary)]"
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
};

export default SkillBar;
