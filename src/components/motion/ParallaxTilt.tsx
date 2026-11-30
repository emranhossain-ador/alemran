"use client";

import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";

interface ParallaxTiltProps {
    children: ReactNode;
    className?: string;
    /** Maximum tilt in degrees. */
    max?: number;
}

/**
 * Subtle 3D tilt that follows the pointer, returning smoothly on leave.
 * Purely decorative — the tilt is applied via an inline transform so it
 * never conflicts with entrance animations on child elements.
 */
const ParallaxTilt = ({ children, className = "", max = 7 }: ParallaxTiltProps) => {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
        const node = ref.current;
        if (!node) return;

        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        node.style.transform = `perspective(1000px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
    };

    const reset = () => {
        const node = ref.current;
        if (node) node.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    };

    const style: CSSProperties = {
        transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={reset}
            className={className}
            style={style}
        >
            {children}
        </div>
    );
};

export default ParallaxTilt;
