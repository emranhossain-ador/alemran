
import Image from "next/image";
import myImage from "../../assets/my-image.png"
import CountUp from "../motion/CountUp";
import ParallaxTilt from "../motion/ParallaxTilt";
import Link from "next/link";
import { Download } from "lucide-react";

const social = [
    { label: "GitHub", href: "https://github.com/emranhossain-ador" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/emran-hossain-ador/" },
    { label: "Email", href: "mailto:emranhossain.ador@gmail.com" },
];

const HeroSection = () => {
    return (
        <section id="home" className="relative overflow-hidden bg-grid pt-32 pb-24 md:pt-40">
            <div className="anim-float pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-primary/10 blur-[100px]"></div>
            <div className="anim-float-alt pointer-events-none absolute top-52 -left-32 h-80 w-80 rounded-full bg-accent/10 blur-[100px]"></div>

            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-12 lg:gap-8">
                {/* Left Content */}
                <div className="z-10 flex flex-col gap-10 lg:col-span-7">
                    <div
                        className="enter-up flex w-fit items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5"
                        style={{ animationDelay: "80ms" }}
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span></span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Open for Collaboration</span>
                    </div>

                    <div className="space-y-6">
                        <h1
                            className="enter-up font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
                            style={{ animationDelay: "180ms" }}
                        >
                            Building Next-Gen <br className="hidden sm:block" />
                            <span className="text-gradient text-gradient-pan">Digital Systems.</span>
                        </h1>
                        <p
                            className="enter-up max-w-xl text-lg font-light leading-relaxed text-muted-foreground lg:text-xl"
                            style={{ animationDelay: "320ms" }}
                        >
                            I engineer high-performance full-stack applications with a focus on clean architecture, scalable infrastructure, and seamless user experiences.
                        </p>
                    </div>

                    <div
                        className="enter-up flex flex-wrap items-center gap-4 pt-2"
                        style={{ animationDelay: "440ms" }}
                    >
                        <Link href="#projects" className="btn-sheen rounded-sm bg-primary px-8 py-4 font-bold text-primary-foreground shadow-[0_0_20px_-4px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_30px_-4px_var(--primary)] active:translate-y-0 active:scale-95">View My Work</Link>

                        <Link href="#contact" className="rounded-sm border border-border bg-transparent px-8 py-4 font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary active:translate-y-0 active:scale-95">Get in Touch</Link>

                        <Link href="/cv.pdf" aria-busy="false" aria-live="polite" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-sm font-semibold tracking-wide transition-all duration-300 disabled:opacity-60 px-4 py-2 text-muted-foreground hover:text-primary ">

                            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-primary/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
                            <Download className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                            <span className="text-sm">Download CV</span>
                        </Link>
                    </div>

                    <div
                        className="enter-up flex items-center gap-10 pt-6"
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
                <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
                    <ParallaxTilt
                        max={6}
                        className="enter-fade group relative aspect-4/5 w-full max-w-105"
                    >
                        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-border transition-colors duration-500 group-hover:border-primary/40"></div>
                        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-card">
                            <Image src={myImage} alt="Portrait of the full-stack web developer" width={myImage.width} height={myImage.height} priority className="h-full w-full scale-105 object-cover grayscale transition-all duration-1000 group-hover:scale-100 group-hover:grayscale-0" />
                            <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60"></div>
                            <div className="absolute inset-x-6 bottom-6 transition-transform duration-500 group-hover:-translate-y-1">
                                <div className="flex items-center gap-4 rounded-xl border border-border bg-background/50 p-4 backdrop-blur-xl">
                                    <div className="flex flex-col">
                                        <span className="font-display text-2xl font-bold">
                                            <CountUp end={3} pad={2} suffix="+" />
                                        </span>
                                        <span className="text-[10px] font-bold uppercase tracking-tight text-primary">Years in Production</span>
                                    </div>
                                    <div className="h-8 w-px bg-border"></div>
                                    <p className="text-sm leading-tight text-muted-foreground">Delivering high-end<br />solutions globally.</p>
                                </div>
                            </div>
                        </div>
                        <div className="anim-glow pointer-events-none absolute -top-20 -right-20 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-[100px]"></div>
                    </ParallaxTilt>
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
