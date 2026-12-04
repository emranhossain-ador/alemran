"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { ArrowRight, Code2, MapPin, Sparkles } from "lucide-react";
import { SiExpress, SiLaravel, SiNextdotjs, SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";
import type { IconType } from "react-icons";

import myImage from "../../assets/my-image.png";
import ParallaxTilt from "../motion/ParallaxTilt";
import Marquee from "../motion/Marquee";
import CountUp from "../motion/CountUp";
import DownloadResumeButton from "../resume/DownloadResumeButton";
import { RESUME_SHARE_URL } from "../../data/resume";
import { site, socialLinks } from "../../data/site";

const heroSocials = socialLinks.filter((s) => ["GitHub", "LinkedIn", "X"].includes(s.label));

const stats = [
    { end: 5, suffix: "+", label: "Projects shipped" },
    { end: 15, suffix: "+", label: "Core technologies" },
    { end: 6, suffix: "", label: "Service offerings" },
];

interface HeroTech {
    name: string;
    icon: IconType;
    color: string;
    /** Absolute position around the profile image (md+). */
    pos: string;
    /** Entrance animation delay in ms. */
    delay: number;
    /** Desynced floating animation phase. */
    float: string;
}

const heroTechs: HeroTech[] = [
    { name: "React", icon: SiReact, color: "#61DAFB", pos: "left-0 top-[8%] md:-left-4 lg:-left-8", delay: 520, float: "0s" },
    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF", pos: "right-0 top-[4%] md:-right-4 lg:-right-8", delay: 660, float: "-2.4s" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6", pos: "left-0 top-[46%] md:-left-6 lg:-left-10", delay: 800, float: "-1.2s" },
    { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E", pos: "right-0 top-[42%] md:-right-6 lg:-right-10", delay: 940, float: "-3.6s" },
    { name: "Express", icon: SiExpress, color: "#FFFFFF", pos: "left-0 bottom-[8%] md:-left-4 lg:-left-8", delay: 1080, float: "-0.6s" },
    { name: "Laravel", icon: SiLaravel, color: "#FF2D20", pos: "right-0 bottom-[6%] md:-right-4 lg:-right-8", delay: 1220, float: "-1.8s" },
];

const tickerItems = [
    "React", "Next.js", "TypeScript", "Node.js", "Express", "Laravel",
    "PHP", "MongoDB", "MySQL", "Tailwind CSS", "REST APIs", "Stripe",
];

const HeroSection = () => {
    const sectionRef = useRef<HTMLElement>(null);

    /** Radial glow that tracks the pointer across the hero. */
    const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
        const node = sectionRef.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--spot-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
        node.style.setProperty("--spot-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    };

    return (
        <section
            id="home"
            ref={sectionRef}
            onPointerMove={handlePointerMove}
            className="relative overflow-hidden bg-grid pb-0 pt-28 sm:pt-32 lg:pt-36"
        >
            {/* Ambient lighting */}
            <div className="anim-float pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-primary/12 blur-[100px]"></div>
            <div className="anim-float-alt pointer-events-none absolute top-52 -left-32 h-80 w-80 rounded-full bg-accent/12 blur-[100px]"></div>
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-80"></div>

            {/* Pointer-following spotlight */}
            <div
                className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500"
                style={{
                    background:
                        "radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 20%), color-mix(in oklab, var(--primary) 14%, transparent), transparent 65%)",
                }}
                aria-hidden
            />

            {/* Film grain */}
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" aria-hidden></div>

            {/* Decorative rings */}
            <div className="pointer-events-none absolute -bottom-28 -left-28 hidden h-64 w-64 rounded-full border border-primary/10 sm:block"></div>
            <div className="pointer-events-none absolute top-1/3 -right-24 hidden h-72 w-72 rounded-full border border-accent/10 lg:block anim-spin-slow"></div>

            <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
                {/* ---------------------------------------------------------- Left */}
                <div className="z-10 flex flex-col gap-7 sm:gap-8 lg:col-span-7">
                    <div
                        className="enter-up flex w-fit items-center gap-2.5 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 backdrop-blur-sm sm:gap-3"
                        style={{ animationDelay: "60ms" }}
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                            Available for opportunities
                        </span>
                        <span className="hidden h-3 w-px bg-primary/30 sm:block"></span>
                        <span className="hidden items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground sm:flex">
                            <MapPin className="h-3 w-3" /> {site.location}
                        </span>
                    </div>

                    <div className="space-y-5">
                        <h1
                            className="enter-up font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl sm:leading-[1.02] md:text-6xl lg:text-7xl lg:leading-[0.96] xl:text-[5.5rem]"
                            style={{ animationDelay: "160ms" }}
                        >
                            Crafting{" "}
                            <span className="text-gradient text-gradient-pan">digital systems</span>
                            <br className="hidden sm:block" />
                            that just <span className="relative inline-block">
                                work.
                                <svg className="absolute -bottom-2 left-0 h-3 w-full text-primary/60" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                                    <path d="M2 9 C 50 2, 150 2, 198 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                </svg>
                            </span>
                        </h1>

                        <p
                            className="enter-up max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl"
                            style={{ animationDelay: "300ms" }}
                        >
                            {site.tagline}
                        </p>
                    </div>

                    {/* CTAs */}
                    <div className="enter-up flex flex-wrap items-center gap-3 pt-1 sm:gap-4" style={{ animationDelay: "420ms" }}>
                        <Link
                            href="/projects"
                            transitionTypes={["nav-forward"]}
                            className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_26px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_36px_-6px_var(--primary)] active:translate-y-0 active:scale-95 sm:px-8 sm:py-4"
                        >
                            Explore My Work
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>

                        <DownloadResumeButton variant="outline" size="lg" label="Download Resume" />

                        <Link
                            href={RESUME_SHARE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:text-primary sm:px-3"
                        >
                            <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                            Preview CV
                        </Link>
                    </div>

                    {/* Socials */}
                    <div className="enter-up flex flex-wrap items-center gap-6 pt-3 sm:gap-9" style={{ animationDelay: "540ms" }}>
                        {heroSocials.map((s) => (
                            <Link
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex flex-col transition-transform duration-300 hover:-translate-y-1"
                            >
                                <span className="mb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                                    {s.label}
                                </span>
                                <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className="enter-up grid grid-cols-3 gap-3 border-t border-border pt-6 sm:gap-4" style={{ animationDelay: "640ms" }}>
                        {stats.map((stat) => (
                            <div key={stat.label} className="group">
                                <p className="font-display text-2xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary sm:text-3xl">
                                    <CountUp end={stat.end} suffix={stat.suffix} />
                                </p>
                                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px]">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --------------------------------------------------------- Right */}
                <div className="relative flex flex-col items-center justify-center lg:col-span-5 lg:items-end">
                    <ParallaxTilt
                        max={6}
                        className="enter-fade group relative aspect-4/5 w-full max-w-80 sm:max-w-96 lg:max-w-105"
                    >
                        {/* Emerald glow */}
                        <div className="anim-glow pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-primary/15 blur-3xl"></div>

                        {/* Offset frame */}
                        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-primary/15 transition-colors duration-500 group-hover:border-accent/40 sm:translate-x-4 sm:translate-y-4"></div>

                        {/* Profile card */}
                        <div className="relative h-full w-full overflow-hidden rounded-3xl border border-primary/25 bg-card shadow-[0_0_50px_-15px_var(--primary)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-primary/60 group-hover:shadow-[0_0_70px_-12px_var(--primary)]">
                            <Image
                                src={myImage}
                                alt={`Portrait of ${site.fullName}, full-stack web developer`}
                                width={myImage.width}
                                height={myImage.height}
                                priority
                                className="h-full w-full scale-105 object-cover grayscale transition-all duration-1000 group-hover:scale-100 group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-70"></div>

                            {/* Identity chip */}
                            <div className="absolute inset-x-4 bottom-4 transition-transform duration-500 group-hover:-translate-y-1 sm:inset-x-5 sm:bottom-5">
                                <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/70 p-3 backdrop-blur-xl">
                                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                                        <Code2 className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate font-display text-sm font-bold">{site.name}</p>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                                            {site.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating technology badges (md+) */}
                        {heroTechs.map((tech) => {
                            const Icon = tech.icon;
                            return (
                                <span
                                    key={tech.name}
                                    className={`enter-zoom pointer-events-none absolute hidden md:block ${tech.pos}`}
                                    style={{ animationDelay: `${tech.delay}ms` }}
                                >
                                    <span
                                        className="anim-float flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-xl shadow-black/30 backdrop-blur-md"
                                        style={{ animationDelay: tech.float }}
                                    >
                                        <Icon className="h-4 w-4" style={{ color: tech.color }} />
                                        {tech.name}
                                    </span>
                                </span>
                            );
                        })}
                    </ParallaxTilt>

                    {/* Floating technology badges (mobile) */}
                    <div className="mt-7 flex w-full flex-wrap justify-center gap-2.5 md:hidden">
                        {heroTechs.map((tech) => {
                            const Icon = tech.icon;
                            return (
                                <span
                                    key={tech.name}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:border-primary/50 hover:text-primary"
                                >
                                    <Icon className="h-3.5 w-3.5" style={{ color: tech.color }} />
                                    {tech.name}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Technology ticker */}
            <div className="relative border-y border-border bg-secondary/40 py-4 backdrop-blur-sm">
                <Marquee duration={30}>
                    {tickerItems.map((item) => (
                        <span
                            key={item}
                            className="mx-5 flex items-center gap-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-primary sm:mx-7 sm:text-sm"
                        >
                            <span className="h-1 w-1 rounded-full bg-primary/60" />
                            {item}
                        </span>
                    ))}
                </Marquee>
            </div>
        </section>
    );
};

export default HeroSection;
