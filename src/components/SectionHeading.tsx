import Reveal from "./motion/Reveal";

interface SectionProps {
    eyebrow: string;
    title: React.ReactNode;
    subtitle: string;
    /** Aligns the block instead of centering it (used on split layouts). */
    align?: "center" | "left";
    className?: string;
}

const SectionHeading = ({ eyebrow, title, subtitle, align = "center", className = "" }: SectionProps) => {
    const centered = align === "center";

    return (
        <Reveal
            className={`mb-12 max-w-2xl sm:mb-16 ${centered ? "mx-auto text-center" : "text-left"} ${className}`}
        >
            <span
                className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-primary ${
                    centered ? "justify-center" : ""
                }`}
            >
                <span className="h-px w-6 bg-primary/50" />
                {eyebrow}
                <span className="h-px w-6 bg-primary/50" />
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">
                {title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{subtitle}</p>
        </Reveal>
    );
};

export default SectionHeading;
