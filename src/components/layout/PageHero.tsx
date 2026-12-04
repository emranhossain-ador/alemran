import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "../motion/Reveal";

interface PageHeroProps {
    /** Small monospaced label above the title. */
    eyebrow: string;
    /** Two-digit index used as a decorative marker, e.g. "02". */
    index: string;
    title: ReactNode;
    description: string;
    /** Optional action buttons rendered under the description. */
    actions?: ReactNode;
}

/**
 * Shared hero band for the sub-pages (About, Projects, Resume, Contact).
 * Uses the mesh + grid backdrop so every route opens with the same rhythm
 * while still feeling like part of the animated design system.
 */
const PageHero = ({ eyebrow, index, title, description, actions }: PageHeroProps) => {
    return (
        <section className="relative overflow-hidden border-b border-border bg-grid pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-44">
            {/* Ambient lighting */}
            <div className="anim-float pointer-events-none absolute -top-40 -left-32 h-96 w-96 rounded-full bg-primary/12 blur-[110px]"></div>
            <div className="anim-float-alt pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/12 blur-[110px]"></div>
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-70"></div>

            <div className="relative mx-auto max-w-6xl px-5">
                {/* Breadcrumb */}
                <Reveal direction="down" delay={40}>
                    <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                        <Link href="/" className="transition-colors duration-300 hover:text-primary">
                            Home
                        </Link>
                        <span aria-hidden className="text-primary/60">/</span>
                        <span className="text-foreground">{eyebrow}</span>
                    </nav>
                </Reveal>

                <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <Reveal delay={110}>
                            <div className="flex items-start gap-4 sm:gap-6">
                                <span className="mt-3 hidden font-mono text-xs font-bold text-primary/70 sm:block">
                                    {index}
                                </span>
                                <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
                                    {title}
                                </h1>
                            </div>
                        </Reveal>

                        <Reveal delay={200}>
                            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:ml-14">
                                {description}
                            </p>
                        </Reveal>

                        {actions ? (
                            <Reveal delay={290}>
                                <div className="mt-8 flex flex-wrap items-center gap-3 lg:ml-14">{actions}</div>
                            </Reveal>
                        ) : null}
                    </div>

                    {/* Decorative rotating badge */}
                    <div className="hidden justify-end lg:col-span-4 lg:flex">
                        <Reveal direction="zoom" delay={260}>
                            <div className="relative grid h-40 w-40 place-items-center">
                                <svg viewBox="0 0 160 160" className="anim-spin-slow absolute inset-0 h-full w-full text-primary/45" aria-hidden>
                                    <defs>
                                        <path id="badge-circle" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
                                    </defs>
                                    <text className="fill-current font-mono text-[11px] font-bold uppercase tracking-[0.32em]">
                                        <textPath href="#badge-circle" startOffset="0">
                                            AL EMRAN · FULL STACK DEVELOPER · DHAKA ·
                                        </textPath>
                                    </text>
                                </svg>
                                <span className="grid h-20 w-20 place-items-center rounded-full border border-primary/30 bg-card/70 text-primary backdrop-blur-md">
                                    <span className="font-display text-2xl font-bold">{index}</span>
                                </span>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PageHero;
