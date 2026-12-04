"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Logo from "../../assets/logo1.png";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { navLinks, site } from "../../data/site";
import DownloadResumeButton from "../resume/DownloadResumeButton";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { progress, scrolled } = useScrollProgress();
    const pathname = usePathname();

    // Close the drawer on navigation. Adjusting state during render (rather
    // than in an effect) avoids an extra commit and satisfies the
    // `set-state-in-effect` rule — see react.dev/you-might-not-need-an-effect.
    const [lastPath, setLastPath] = useState(pathname);
    if (lastPath !== pathname) {
        setLastPath(pathname);
        setIsOpen(false);
    }

    // Prevent background scrolling while the mobile drawer is open.
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Close on Escape.
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen]);

    const transitionFor = (href: string) => (href === "/" ? ["nav-back"] : ["nav-forward"]);

    return (
        <header
            style={{ viewTransitionName: "site-header" }}
            className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
                scrolled
                    ? "border-border bg-background/85 shadow-lg shadow-black/20 backdrop-blur-xl"
                    : "border-transparent bg-transparent"
            }`}
        >
            <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
                {/* Brand */}
                <Link
                    href="/"
                    transitionTypes={transitionFor("/")}
                    className="group flex shrink-0 items-center gap-2.5"
                    aria-label={`${site.name} — home`}
                >
                    <span className="relative">
                        <Image
                            src={Logo}
                            alt={`${site.name} logo`}
                            width={Logo.width}
                            height={Logo.height}
                            className="h-11 w-auto object-cover transition-transform duration-500 group-hover:scale-105 sm:h-12"
                        />
                        <span className="pointer-events-none absolute -inset-1 -z-10 rounded-full bg-primary/25 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
                    </span>
                </Link>

                {/* Desktop links */}
                <div className="hidden items-center gap-1 rounded-2xl border border-border/70 bg-card/50 p-1 backdrop-blur-xl lg:flex">
                    {navLinks.map((link) => {
                        const active = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                transitionTypes={transitionFor(link.href)}
                                aria-current={active ? "page" : undefined}
                                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
                                    active
                                        ? "text-primary"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {active && (
                                    <span className="absolute inset-0 -z-10 rounded-xl bg-primary/12 ring-1 ring-primary/25" />
                                )}
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <DownloadResumeButton
                        variant="outline"
                        size="sm"
                        label="Resume"
                        className="hidden md:inline-flex"
                    />
                    <Link
                        href="/contact"
                        transitionTypes={transitionFor("/contact")}
                        className="btn-sheen hidden items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-[0_0_22px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex"
                    >
                        Let&apos;s Talk
                    </Link>

                    {/* Mobile toggle */}
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-nav"
                        className="relative z-50 grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-border bg-card/70 text-foreground backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:text-primary lg:hidden"
                    >
                        <span
                            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                                isOpen ? "rotate-45" : "-translate-y-1.5"
                            }`}
                        />
                        <span
                            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                                isOpen ? "opacity-0" : "opacity-100"
                            }`}
                        />
                        <span
                            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                                isOpen ? "-rotate-45" : "translate-y-1.5"
                            }`}
                        />
                    </button>
                </div>
            </nav>

            {/* Mobile drawer */}
            <div
                id="mobile-nav"
                className={`absolute inset-x-0 top-full origin-top overflow-hidden border-b border-border bg-background/95 backdrop-blur-2xl transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
                    isOpen ? "max-h-[26rem] opacity-100" : "pointer-events-none max-h-0 opacity-0"
                }`}
            >
                <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
                    {navLinks.map((link, i) => {
                        const active = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                transitionTypes={transitionFor(link.href)}
                                aria-current={active ? "page" : undefined}
                                className={`group flex items-center justify-between rounded-xl border px-4 py-3 transition-all duration-300 ${
                                    isOpen
                                        ? "translate-y-0 opacity-100"
                                        : "pointer-events-none translate-y-3 opacity-0"
                                } ${
                                    active
                                        ? "border-primary/40 bg-primary/10 text-primary"
                                        : "border-transparent text-foreground hover:border-border hover:bg-card"
                                }`}
                                style={{ transitionDelay: isOpen ? `${80 + i * 55}ms` : "0ms" }}
                            >
                                <span className="flex items-center gap-3">
                                    <span className="font-mono text-[10px] font-bold text-primary/60">
                                        0{i + 1}
                                    </span>
                                    <span className="font-display text-base font-semibold">{link.label}</span>
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                                    {link.hint}
                                </span>
                            </Link>
                        );
                    })}

                    <div
                        className={`mt-2 flex gap-2 transition-all duration-400 ${
                            isOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                        }`}
                        style={{ transitionDelay: isOpen ? `${80 + navLinks.length * 55}ms` : "0ms" }}
                    >
                        <DownloadResumeButton variant="primary" size="md" className="flex-1" />
                        <Link
                            href="/contact"
                            transitionTypes={transitionFor("/contact")}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold transition-colors duration-300 hover:border-primary/60 hover:text-primary"
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll progress bar */}
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-secondary/60">
                <div
                    className="h-full origin-left bg-gradient-to-r from-primary via-accent to-primary transition-transform duration-150 ease-out"
                    style={{ transform: `scaleX(${progress})` }}
                />
            </div>
        </header>
    );
};

export default Navbar;
