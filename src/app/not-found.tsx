import Link from "next/link";
import { ArrowLeft, Compass, Home } from "lucide-react";
import Navbar from "../components/portfolio/Navbar";
import { FooterSection } from "../components/portfolio/FooterSection";
import Reveal from "../components/motion/Reveal";
import { navLinks } from "../data/site";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <main className="relative grid min-h-[75vh] place-items-center overflow-hidden bg-grid px-5 pt-28">
                <div className="anim-float pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-primary/12 blur-[100px]" />
                <div className="anim-float-alt pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-accent/12 blur-[100px]" />
                <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" />

                <div className="relative mx-auto max-w-2xl text-center">
                    <Reveal direction="zoom">
                        <p className="select-none font-display text-[7rem] font-bold leading-none tracking-tighter text-transparent sm:text-[11rem]"
                            style={{
                                WebkitTextStroke: "1.5px color-mix(in oklab, var(--primary) 55%, transparent)",
                            }}
                        >
                            404
                        </p>
                    </Reveal>

                    <Reveal delay={120}>
                        <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                            This page went <span className="text-gradient">off the grid.</span>
                        </h1>
                    </Reveal>

                    <Reveal delay={200}>
                        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                            The link you followed doesn&apos;t exist — it may have been renamed or the
                            route was never deployed. Pick a page below and we&apos;ll carry on.
                        </p>
                    </Reveal>

                    <Reveal delay={280}>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href="/"
                                transitionTypes={["nav-back"]}
                                className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                            >
                                <Home className="h-4 w-4" />
                                Back home
                                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                            </Link>
                            <Link
                                href="/contact"
                                transitionTypes={["nav-forward"]}
                                className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary"
                            >
                                Report a broken link
                            </Link>
                        </div>
                    </Reveal>

                    <Reveal delay={360}>
                        <nav aria-label="Suggested pages" className="mt-12">
                            <p className="flex items-center justify-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
                                <Compass className="h-3.5 w-3.5 text-primary" />
                                Try one of these
                            </p>
                            <div className="mt-4 flex flex-wrap justify-center gap-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        transitionTypes={link.href === "/" ? ["nav-back"] : ["nav-forward"]}
                                        className="rounded-full border border-border bg-card/70 px-4 py-2 text-xs font-semibold text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </nav>
                    </Reveal>
                </div>
            </main>

            <FooterSection />
        </div>
    );
}
