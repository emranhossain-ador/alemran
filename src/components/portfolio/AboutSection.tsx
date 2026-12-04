import Link from "next/link";
import { ArrowRight, CircleCheck, Code2, Layers, Sparkles } from "lucide-react";
import { technologies } from "../../data/technologies";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";

const highlights = [
    "Clean, maintainable code with modern best practices",
    "Responsive, accessible interfaces across all devices",
    "Scalable backend APIs and efficient database design",
    "Clear communication and on-time delivery",
];

const AboutSection = () => {
    return (
        <section id="about" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:py-28">
            {/* Side marker */}
            <span
                aria-hidden
                className="pointer-events-none absolute left-5 top-24 hidden font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 xl:block"
                style={{ writingMode: "vertical-rl" }}
            >
                01 — About
            </span>

            <SectionHeading
                eyebrow="About Me"
                title={
                    <>
                        Turning ideas into{" "}
                        <span className="text-gradient">reliable products</span>
                    </>
                }
                subtitle="A little about who I am, the technologies I work with, and how I build."
            />

            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
                {/* Left: introduction */}
                <Reveal direction="left">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                        <Code2 className="h-3.5 w-3.5" />
                        Full Stack Developer
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">
                        I build fast, reliable products{" "}
                        <span className="text-gradient">from interface to database.</span>
                    </h3>

                    <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                        I&apos;m a passionate full-stack web developer who loves crafting clean,
                        performant, and user-friendly digital experiences. From pixel-perfect
                        interfaces to scalable APIs and databases, I handle the whole stack.
                    </p>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                        I focus on writing maintainable code, following best practices, and
                        delivering solutions that help businesses grow. When I&apos;m not coding,
                        I&apos;m exploring new technologies and improving my craft.
                    </p>

                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                        {highlights.map((item) => (
                            <li
                                key={item}
                                className="spot-card flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-3.5 text-sm transition-all duration-300 hover:border-primary/40"
                            >
                                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                <span className="text-muted-foreground">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <Link
                            href="/about"
                            transitionTypes={["nav-forward"]}
                            className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-95"
                        >
                            More About Me
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="/contact"
                            transitionTypes={["nav-forward"]}
                            className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary active:translate-y-0 active:scale-95"
                        >
                            Contact Me
                        </Link>
                    </div>
                </Reveal>

                {/* Right: technology stack */}
                <Reveal direction="right" delay={120}>
                    <div className="spot-card group rounded-3xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40 sm:p-8">
                        <div className="flex items-center gap-3 border-b border-border pb-5">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110">
                                <Layers className="h-6 w-6" />
                            </span>
                            <div>
                                <p className="font-display text-lg font-bold">Technologies I work with</p>
                                <p className="text-sm text-muted-foreground">My everyday full-stack toolkit.</p>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2.5">
                            {technologies.map((tech) => {
                                const Icon = tech.icon;
                                return (
                                    <span
                                        key={tech.name}
                                        className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/8 hover:text-foreground hover:shadow-lg hover:shadow-primary/10"
                                    >
                                        <Icon className="h-4 w-4" style={{ color: tech.color }} />
                                        {tech.name}
                                    </span>
                                );
                            })}
                        </div>

                        <p className="mt-6 flex items-start gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            Always exploring new tools to keep delivering modern, production-ready
                            solutions.
                        </p>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default AboutSection;
