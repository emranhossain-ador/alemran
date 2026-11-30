"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealDirection = "up" | "down" | "left" | "right" | "zoom";

interface RevealProps {
    children: ReactNode;
    /** Direction the content slides in from. */
    direction?: RevealDirection;
    /** Delay before the animation starts, in milliseconds. */
    delay?: number;
    /** Animation duration, in milliseconds. */
    duration?: number;
    className?: string;
    /** How much of the element must be visible before revealing. */
    threshold?: number;
}

/**
 * Reveals its children with a fade + slide animation the first time they
 * enter the viewport. Falls back to visible content when IntersectionObserver
 * is unavailable, and is disabled entirely under prefers-reduced-motion.
 */
const Reveal = ({
    children,
    direction = "up",
    delay = 0,
    duration = 700,
    className = "",
    threshold = 0.15,
}: RevealProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        if (typeof IntersectionObserver === "undefined") {
            queueMicrotask(() => setIsVisible(true));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold, rootMargin: "0px 0px -8% 0px" },
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold]);

    const style = {
        "--reveal-delay": `${delay}ms`,
        "--reveal-duration": `${duration}ms`,
    } as CSSProperties;

    return (
        <div
            ref={ref}
            data-reveal={direction}
            className={`reveal${isVisible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
            style={style}
        >
            {children}
        </div>
    );
};

export default Reveal;
