import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    CircleCheck,
    Code2,
    Gauge,
    MessagesSquare,
    PenTool,
    Rocket,
    ShieldCheck,
    Sparkles,
    Zap,
} from "lucide-react";

import PageShell from "../../components/layout/PageShell";
import PageHero from "../../components/layout/PageHero";
import Navbar from "../../components/portfolio/Navbar";
import { FooterSection } from "../../components/portfolio/FooterSection";
import CTABanner from "../../components/portfolio/CTABanner";
import BackToTop from "../../components/motion/BackToTop";
import Reveal from "../../components/motion/Reveal";
import SectionHeading from "../../components/SectionHeading";
import CountUp from "../../components/motion/CountUp";

import myImage from "../../assets/my-image.png";
import { technologies } from "../../data/technologies";
import { site, socialLinks } from "../../data/site";

export const metadata: Metadata = {
    title: "About",
    description:
        "Meet AL Emran — a full-stack web developer in Dhaka, Bangladesh building fast, accessible and scalable web products with React, Next.js, Laravel and Node.js.",
};

const process = [
    {
        icon: MessagesSquare,
        title: "Discover",
        detail: "We align on goals, users, constraints and success metrics before a single line of code.",
    },
    {
        icon: PenTool,
        title: "Plan",
        detail: "Information architecture, wireframes and a technical plan — scoped, estimated and agreed.",
    },
    {
        icon: Code2,
        title: "Build",
        detail: "Iterative delivery in short cycles with a live preview link you can check at any time.",
    },
    {
        icon: Rocket,
        title: "Ship",
        detail: "Performance budget, SEO, accessibility and monitoring verified before launch day.",
    },
];

const principles = [
    {
        icon: Zap,
        title: "Performance first",
        detail: "Fast by default: lean bundles, optimized images, sensible caching and Core Web Vitals in the green.",
    },
    {
        icon: ShieldCheck,
        title: "Secure & reliable",
        detail: "Validated inputs, sane auth flows, least-privilege access and code that fails gracefully.",
    },
    {
        icon: Gauge,
        title: "Built to scale",
        detail: "Clear separation of concerns, typed contracts and databases designed for what comes next.",
    },
    {
        icon: Sparkles,
        title: "Craft in the details",
        detail: "Motion, spacing, focus states and empty states — the small things that make a product feel finished.",
    },
];

const stats = [
    { end: 5, suffix: "+", label: "Projects shipped" },
    { end: 15, suffix: "+", label: "Core technologies" },
    { end: 6, suffix: "", label: "Services offered" },
    { end: 24, suffix: "h", label: "Reply turnaround" },
];

export default function AboutPage() {
    return (
        <PageShell>
            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main>
                    <PageHero
                        eyebrow="About"
                        index="01"
                        title={
                            <>
                                The developer behind{" "}
                                <span className="text-gradient text-gradient-pan">the code</span>
                            </>
                        }
                        description={`${site.fullName} — ${site.role} based in ${site.location}. I turn product ideas into fast, maintainable web applications.`}
                    />

                    {/* ------------------------------------------------ Story */}
                    <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
                        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                            <Reveal direction="left" className="lg:col-span-5">
                                <div className="group relative">
                                    <div className="anim-glow pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/12 blur-3xl"></div>
                                    <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-accent/25 transition-colors duration-500 group-hover:border-accent/50"></div>
                                    <div className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-card">
                                        <Image
                                            src={myImage}
                                            alt={`Portrait of ${site.fullName}`}
                                            width={myImage.width}
                                            height={myImage.height}
                                            className="aspect-4/5 w-full object-cover grayscale transition-all duration-1000 group-hover:scale-[1.02] group-hover:grayscale-0"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-background/85 via-transparent to-transparent"></div>
                                        <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-border bg-background/75 p-4 backdrop-blur-xl">
                                            <p className="font-display text-base font-bold">{site.fullName}</p>
                                            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                                                {site.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>

                            <Reveal direction="right" delay={120} className="lg:col-span-7">
                                <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                                    My story
                                </span>

                                <h2 className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl lg:text-4xl">
                                    I care about the parts of a product{" "}
                                    <span className="text-gradient">users never see.</span>
                                </h2>

                                <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                                    <p>
                                        I&apos;m a full-stack developer who enjoys the whole journey — shaping an
                                        interface in the browser, designing the API behind it, and making sure
                                        the database underneath can take the load.
                                    </p>
                                    <p>
                                        My work spans modern JavaScript stacks (React, Next.js, TypeScript,
                                        Node) and proven server-side platforms (PHP, Laravel, Livewire). That
                                        range means I can meet a project where it is instead of forcing it into
                                        a single tool.
                                    </p>
                                    <p>
                                        Outside of client work I&apos;m usually exploring a new framework,
                                        tightening a side project, or reading about systems that scale. I&apos;m
                                        currently open to full-time roles and freelance collaborations.
                                    </p>
                                </div>

                                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                                    {[
                                        "Pixel-accurate, responsive interfaces",
                                        "REST APIs & relational modeling",
                                        "Auth, payments & role-based access",
                                        "SEO and Core Web Vitals tuning",
                                    ].map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-2.5 rounded-xl border border-border bg-card/60 p-3 text-sm"
                                        >
                                            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                            <span className="text-muted-foreground">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 flex flex-wrap items-center gap-3">
                                    <Link
                                        href="/resume"
                                        transitionTypes={["nav-forward"]}
                                        className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                                    >
                                        View my resume
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                    <Link
                                        href={socialLinks[0].href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary"
                                    >
                                        GitHub profile
                                    </Link>
                                </div>
                            </Reveal>
                        </div>
                    </section>

                    {/* -------------------------------------------------- Stats */}
                    <section className="border-y border-border bg-secondary/40">
                        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-14 lg:grid-cols-4">
                            {stats.map((stat, i) => (
                                <Reveal key={stat.label} delay={i * 90} className="text-center">
                                    <p className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                                        <CountUp end={stat.end} suffix={stat.suffix} />
                                    </p>
                                    <p className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                                        {stat.label}
                                    </p>
                                </Reveal>
                            ))}
                        </div>
                    </section>

                    {/* ------------------------------------------- How I work */}
                    <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
                        <SectionHeading
                            eyebrow="Process"
                            title={
                                <>
                                    How I <span className="text-gradient">work</span>
                                </>
                            }
                            subtitle="A simple, transparent process that keeps surprises out of the schedule."
                        />

                        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {/* Connecting line (lg+) */}
                            <span
                                aria-hidden
                                className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-linear-to-r from-transparent via-border to-transparent lg:block"
                            />

                            {process.map((step, i) => {
                                const Icon = step.icon;
                                return (
                                    <Reveal key={step.title} delay={i * 110} className="h-full">
                                        <div className="spot-card group relative h-full rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40">
                                            <div className="flex items-center justify-between">
                                                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/12 text-primary transition-all duration-500 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/30">
                                                    <Icon className="h-6 w-6" />
                                                </span>
                                                <span className="font-mono text-xs font-bold text-muted-foreground/50 transition-colors group-hover:text-primary/70">
                                                    0{i + 1}
                                                </span>
                                            </div>
                                            <h3 className="mt-5 font-display text-lg font-bold">{step.title}</h3>
                                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                                {step.detail}
                                            </p>
                                        </div>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </section>

                    {/* -------------------------------------------- Principles */}
                    <section className="border-y border-border bg-secondary/40 py-20 sm:py-24">
                        <div className="mx-auto max-w-7xl px-5">
                            <SectionHeading
                                eyebrow="Principles"
                                title={
                                    <>
                                        What I <span className="text-gradient">stand for</span>
                                    </>
                                }
                                subtitle="Four commitments that show up in every estimate, every pull request and every launch."
                            />

                            <div className="grid gap-6 sm:grid-cols-2">
                                {principles.map((item, i) => {
                                    const Icon = item.icon;
                                    return (
                                        <Reveal key={item.title} delay={i * 100} className="h-full">
                                            <div className="spot-card group flex h-full gap-5 rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
                                                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent transition-all duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
                                                    <Icon className="h-5 w-5" />
                                                </span>
                                                <div>
                                                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                                                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                                        {item.detail}
                                                    </p>
                                                </div>
                                            </div>
                                        </Reveal>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* ---------------------------------------------- Stack */}
                    <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
                        <SectionHeading
                            eyebrow="Toolbox"
                            title={
                                <>
                                    The <span className="text-gradient">stack</span> I reach for
                                </>
                            }
                            subtitle="Battle-tested tools for shipping quickly without painting yourself into a corner."
                        />

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                            {technologies.map((tech, i) => {
                                const Icon = tech.icon;
                                return (
                                    <Reveal key={tech.name} delay={(i % 10) * 55} direction="zoom">
                                        <div className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/10">
                                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/80 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/15">
                                                <Icon className="h-5 w-5" style={{ color: tech.color }} />
                                            </span>
                                            <span className="min-w-0 truncate text-sm font-semibold">{tech.name}</span>
                                        </div>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </section>

                    <CTABanner
                        eyebrow="Say hello"
                        title={
                            <>
                                Let&apos;s make something{" "}
                                <span className="text-gradient">worth bookmarking.</span>
                            </>
                        }
                        description="Whether it's a full product, a rescue mission on an existing codebase, or just a second opinion — I'm happy to talk."
                        primaryLabel="Get in touch"
                    />
                </main>

                <FooterSection />
                <BackToTop />
            </div>
        </PageShell>
    );
}
