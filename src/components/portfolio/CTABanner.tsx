import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Reveal from "../motion/Reveal";
import DownloadResumeButton from "../resume/DownloadResumeButton";

interface CTABannerProps {
    /** Pre-headline label. */
    eyebrow?: string;
    title: React.ReactNode;
    description: string;
    primaryLabel?: string;
    primaryHref?: string;
}

/**
 * Closing call-to-action band used at the bottom of every page so routes
 * always end with a clear next step instead of dropping straight into
 * the footer.
 */
const CTABanner = ({
    eyebrow = "Let's work together",
    title,
    description,
    primaryLabel = "Start a conversation",
    primaryHref = "/contact",
}: CTABannerProps) => {
    return (
        <section className="relative overflow-hidden border-t border-border bg-background">
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-70" aria-hidden />
            <div className="anim-float pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/12 blur-[100px]" aria-hidden />
            <div className="anim-float-alt pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent/12 blur-[100px]" aria-hidden />
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" aria-hidden />

            <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:py-28">
                <Reveal direction="zoom">
                    <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
                        <span className="h-px w-6 bg-primary/50" />
                        {eyebrow}
                        <span className="h-px w-6 bg-primary/50" />
                    </span>
                </Reveal>

                <Reveal delay={110}>
                    <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                        {title}
                    </h2>
                </Reveal>

                <Reveal delay={200}>
                    <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {description}
                    </p>
                </Reveal>

                <Reveal delay={290}>
                    <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                        <Link
                            href={primaryHref}
                            transitionTypes={primaryHref === "/" ? ["nav-back"] : ["nav-forward"]}
                            className="btn-sheen group inline-flex items-center gap-2.5 rounded-xl bg-primary px-8 py-4 text-sm font-bold text-primary-foreground shadow-[0_0_28px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-95"
                        >
                            <Mail className="h-4 w-4" />
                            {primaryLabel}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>

                        <DownloadResumeButton variant="outline" size="lg" label="Download Resume" />
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default CTABanner;
