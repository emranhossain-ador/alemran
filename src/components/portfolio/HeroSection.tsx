
import Image from "next/image";
import myImage from "../../assets/my-image.png"
import ParallaxTilt from "../motion/ParallaxTilt";
import Link from "next/link";
import { ArrowRight, Code2, Download } from "lucide-react";
import { SiExpress, SiLaravel, SiNextdotjs, SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";
import type { IconType } from "react-icons";

const social = [
    { label: "GitHub", href: "https://github.com/emranhossain-ador" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/emran-hossain-ador/" },
    { label: "Email", href: "mailto:emranhossain.ador@gmail.com" },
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
    { name: "Express.js", icon: SiExpress, color: "#FFFFFF", pos: "left-0 bottom-[8%] md:-left-4 lg:-left-8", delay: 1080, float: "-0.6s" },
    { name: "Laravel", icon: SiLaravel, color: "#FF2D20", pos: "right-0 bottom-[6%] md:-right-4 lg:-right-8", delay: 1220, float: "-1.8s" },
];

const HeroSection = () => {
    return (
        <section id="home" className="relative overflow-hidden bg-grid pt-32 pb-24 md:pt-40">
            {/* Ambient gradient lighting */}
            <div className="anim-float pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-primary/10 blur-[100px]"></div>
            <div className="anim-float-alt pointer-events-none absolute top-52 -left-32 h-80 w-80 rounded-full bg-accent/10 blur-[100px]"></div>
            <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[42rem] max-w-[90vw] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]"></div>

            {/* Decorative ring */}
            <div className="pointer-events-none absolute -bottom-28 -left-28 hidden h-64 w-64 rounded-full border border-primary/10 sm:block"></div>

            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 lg:grid-cols-12 lg:gap-8">
                {/* Left Content */}
                <div className="z-10 flex flex-col gap-8 sm:gap-10 lg:col-span-7">
                    {/* Availability badge */}
                    <div
                        className="enter-up flex w-fit items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 sm:gap-3"
                        style={{ animationDelay: "80ms" }}
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Available for Opportunities</span>
                    </div>

                    {/* Headline + description */}
                    <div className="space-y-5 sm:space-y-6">
                        <h1
                            className="enter-up font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl sm:leading-[1] md:text-6xl lg:text-7xl lg:leading-[0.95] xl:text-8xl"
                            style={{ animationDelay: "180ms" }}
                        >
                            Building Next-Gen <br className="hidden sm:block" />
                            <span className="text-gradient text-gradient-pan">Digital Systems.</span>
                        </h1>
                        <p
                            className="enter-up max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl"
                            style={{ animationDelay: "320ms" }}
                        >
                            I engineer high-performance full-stack applications with a focus on clean architecture, scalable infrastructure, and seamless user experiences.
                        </p>
                    </div>

                    {/* CTA buttons */}
                    <div
                        className="enter-up flex flex-wrap items-center gap-3 pt-2 sm:gap-4"
                        style={{ animationDelay: "440ms" }}
                    >
                        <Link
                            href="#projects"
                            className="btn-sheen group inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_20px_-4px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_30px_-4px_var(--primary)] active:translate-y-0 active:scale-95 sm:px-8 sm:py-4"
                        >
                            Explore My Work
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-sm border border-border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary active:translate-y-0 active:scale-95 sm:px-8 sm:py-4"
                        >
                            Let&apos;s Connect
                        </Link>

                        <Link href="/cv.pdf" aria-busy="false" aria-live="polite" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-sm px-4 py-2 font-semibold tracking-wide text-muted-foreground transition-all duration-300 hover:text-primary">

                            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-primary/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
                            <Download className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                            <span className="text-sm">Download CV</span>
                        </Link>
                    </div>

                    {/* Social links */}
                    <div
                        className="enter-up flex flex-wrap items-center gap-6 pt-4 sm:gap-10"
                        style={{ animationDelay: "560ms" }}
                    >
                        {
                            social.map((s, i) =>

                                <Link key={i} href={s.href} target="_blank" rel="noreferrer" className="group flex flex-col transition-transform duration-300 hover:-translate-y-1">
                                    <span className="mb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-primary">{s.label}</span>
                                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
                                </Link>

                            )
                        }

                    </div>

                </div>

                {/* Right Content */}
                <div className="relative flex flex-col items-center justify-center lg:col-span-5 lg:items-end">
                    <ParallaxTilt
                        max={6}
                        className="enter-fade group relative aspect-4/5 w-full max-w-80 sm:max-w-96 lg:max-w-105"
                    >
                        {/* Emerald glow */}
                        <div className="anim-glow pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-primary/15 blur-3xl"></div>

                        {/* Offset frame */}
                        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-primary/15 transition-colors duration-500 group-hover:border-primary/40 sm:translate-x-4 sm:translate-y-4"></div>

                        {/* Profile image card */}
                        <div className="relative h-full w-full overflow-hidden rounded-3xl border border-primary/25 bg-card shadow-[0_0_50px_-15px_var(--primary)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-primary/60 group-hover:shadow-[0_0_70px_-12px_var(--primary)]">
                            <Image src={myImage} alt="Portrait of the full-stack web developer" width={myImage.width} height={myImage.height} priority className="h-full w-full scale-105 object-cover grayscale transition-all duration-1000 group-hover:scale-100 group-hover:grayscale-0" />
                            <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-70"></div>

                            {/* Identity chip (replaces the old statistics card) */}
                            <div className="absolute inset-x-4 bottom-4 transition-transform duration-500 group-hover:-translate-y-1 sm:inset-x-5 sm:bottom-5">
                                <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-3 backdrop-blur-xl">
                                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                                        <Code2 className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate font-display text-sm font-bold">AL Emran</p>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Full Stack Developer</p>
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
                                        className="anim-float flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-xl shadow-black/20 backdrop-blur-md"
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

            {/* Scroll cue */}
            <div className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
                <span className="relative block h-10 w-px overflow-hidden bg-border">
                    <span className="scroll-cue-dot absolute inset-x-0 top-0 h-4 bg-primary"></span>
                </span>
            </div>
        </section>
    );
};

export default HeroSection;
