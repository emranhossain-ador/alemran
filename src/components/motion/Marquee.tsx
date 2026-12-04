import type { CSSProperties, ReactNode } from "react";

interface MarqueeProps {
    /** Content repeated to fill the track. */
    children: ReactNode;
    /** Seconds for one full loop. */
    duration?: number;
    reverse?: boolean;
    className?: string;
    /** Soft fade at both edges of the ticker. */
    edge?: boolean;
}

const EDGE_MASK =
    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

/**
 * Infinite CSS-only ticker. The track holds two identical groups and slides
 * from 0 to -50%, so the loop is seamless with no JavaScript and no layout
 * jump. Pauses on hover via the `.marquee` class in globals.css.
 */
const Marquee = ({ children, duration = 38, reverse = false, className = "", edge = true }: MarqueeProps) => {
    const rootStyle: CSSProperties = edge
        ? { WebkitMaskImage: EDGE_MASK, maskImage: EDGE_MASK }
        : {};

    return (
        <div className={`marquee relative overflow-hidden${className ? ` ${className}` : ""}`} style={rootStyle}>
            <div
                className="marquee-track"
                style={
                    {
                        "--marquee-duration": `${duration}s`,
                        animationDirection: reverse ? "reverse" : "normal",
                    } as CSSProperties
                }
            >
                <div className="marquee-group">{children}</div>
                <div className="marquee-group" aria-hidden>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Marquee;
