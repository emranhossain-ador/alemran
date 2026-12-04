import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { LuLinkedin, LuTwitter } from "react-icons/lu";
import { MdMailOutline } from "react-icons/md";
import Logo from "../../assets/footer-logo.png";
import Reveal from "../motion/Reveal";
import Marquee from "../motion/Marquee";
import { navLinks, site, socialLinks } from "../../data/site";
import { RESUME_SHARE_URL } from "../../data/resume";
import DownloadResumeButton from "../resume/DownloadResumeButton";

const iconFor = (label: string) => {
    switch (label) {
        case "GitHub":
            return <FaGithub className="h-5 w-5" />;
        case "LinkedIn":
            return <LuLinkedin className="h-5 w-5" />;
        case "X":
            return <LuTwitter className="h-5 w-5" />;
        default:
            return <MdMailOutline className="h-5 w-5" />;
    }
};

export function FooterSection() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-border bg-background">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[42rem] max-w-[90vw] -translate-x-1/2 rounded-full bg-primary/8 blur-[100px]" />

            {/* Ticker strip */}
            <div className="border-b border-border bg-secondary/30 py-4">
                <Marquee duration={34} edge={false}>
                    {["Full Stack Developer", "React & Next.js", "Laravel & PHP", "Node.js & Express", "TypeScript", "Tailwind CSS", "Responsive by default"].map(
                        (item) => (
                            <span key={item} className="mx-6 flex items-center gap-6 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                {item}
                                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                            </span>
                        ),
                    )}
                </Marquee>
            </div>

            <div className="relative mx-auto max-w-7xl px-5">
                <Reveal>
                    <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
                        {/* Brand */}
                        <div className="lg:col-span-5">
                            <Link href="/" className="inline-flex transition-transform duration-300 hover:scale-105">
                                <Image src={Logo} alt={`${site.name} logo`} width={Logo.width} height={Logo.height} className="h-16 w-auto object-cover" />
                            </Link>
                            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                                {site.tagline}
                            </p>
                            <div className="mt-5 flex items-center gap-2.5">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70"></span>
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary"></span>
                                </span>
                                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                                    Available for work
                                </span>
                            </div>
                        </div>

                        {/* Navigate */}
                        <nav className="lg:col-span-3" aria-label="Footer">
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                Navigate
                            </p>
                            <ul className="mt-4 space-y-2.5">
                                {navLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="link-underline inline-block text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Elsewhere */}
                        <div className="lg:col-span-4">
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                Elsewhere
                            </p>
                            <ul className="mt-4 space-y-2.5">
                                {socialLinks.slice(0, 4).map((social) => (
                                    <li key={social.label}>
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="link-underline inline-block text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                                        >
                                            {social.label}
                                            <span className="ml-2 font-mono text-[11px] text-primary/70">{social.username}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                <DownloadResumeButton size="sm" variant="outline" label="Download CV" />
                                <a
                                    href={RESUME_SHARE_URL}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-xs font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                                >
                                    View on Drive
                                </a>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>

            {/* Bottom bar */}
            <div className="relative border-t border-border">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-muted-foreground sm:flex-row">
                    <p>
                        © {year} {site.fullName} · All rights reserved.
                    </p>
                    <div className="flex items-center gap-5">
                        <span className="font-mono uppercase tracking-[0.16em]">{site.location}</span>
                        <div className="flex gap-3">
                            {socialLinks.slice(0, 4).map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    className="text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                                >
                                    {iconFor(social.label)}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
