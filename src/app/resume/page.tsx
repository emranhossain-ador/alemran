import type { Metadata } from "next";
import { BadgeCheck, FileDown, FileText, Globe, ShieldCheck } from "lucide-react";

import PageShell from "../../components/layout/PageShell";
import PageHero from "../../components/layout/PageHero";
import Navbar from "../../components/portfolio/Navbar";
import { FooterSection } from "../../components/portfolio/FooterSection";
import CTABanner from "../../components/portfolio/CTABanner";
import ServiceSection from "../../components/portfolio/ServiceSection";
import SkillSection from "../../components/portfolio/SkillSection";
import BackToTop from "../../components/motion/BackToTop";
import Reveal from "../../components/motion/Reveal";
import ResumeViewer from "../../components/resume/ResumeViewer";
import DownloadResumeButton, {
    OpenResumeLink,
} from "../../components/resume/DownloadResumeButton";

import {
    RESUME_HIGHLIGHTS,
    RESUME_FACTS,
    RESUME_SHARE_URL,
} from "../../data/resume";
import { featuredProjects } from "../../data/project";

export const metadata: Metadata = {
    title: "Resume",
    description:
        "View and download the full-stack developer resume of AL Emran — skills, services, selected projects and a one-click PDF download.",
};

export default function ResumePage() {
    return (
        <PageShell>
            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main>
                    <PageHero
                        eyebrow="Resume"
                        index="03"
                        title={
                            <>
                                Resume, <span className="text-gradient text-gradient-pan">live</span>
                            </>
                        }
                        description="The same document I send to recruiters, hosted on Google Drive so it's never out of date. Read it here or download the PDF in one click."
                        actions={
                            <>
                                <DownloadResumeButton variant="primary" size="lg" label="Download PDF" />
                                <OpenResumeLink href={RESUME_SHARE_URL}>Open original in Drive</OpenResumeLink>
                            </>
                        }
                    />

                    {/* ------------------------------------------- Viewer + aside */}
                    <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
                        <div className="grid gap-8 lg:grid-cols-12">
                            {/* Document */}
                            <Reveal direction="left" className="lg:col-span-8">
                                <ResumeViewer />
                            </Reveal>

                            {/* Sidebar */}
                            <div className="flex flex-col gap-6 lg:col-span-4">
                                <Reveal direction="right" delay={90}>
                                    <div className="spot-card rounded-3xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40">
                                        <div className="flex items-center gap-3 border-b border-border pb-4">
                                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                                                <FileDown className="h-5 w-5" />
                                            </span>
                                            <div>
                                                <p className="font-display text-base font-bold">Get the PDF</p>
                                                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                                                    1 click · no signup
                                                </p>
                                            </div>
                                        </div>

                                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                            The download is served straight from this site, so you get a properly
                                            named PDF instead of a Google Drive interstitial page.
                                        </p>

                                        <DownloadResumeButton
                                            variant="primary"
                                            size="md"
                                            className="mt-5 w-full"
                                            label="Download resume"
                                        />

                                        <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1.5">
                                                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                                                Direct PDF
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Globe className="h-3.5 w-3.5 text-primary" />
                                                Google Drive hosted
                                            </span>
                                        </div>
                                    </div>
                                </Reveal>

                                <Reveal direction="right" delay={170}>
                                    <div className="rounded-3xl border border-border bg-card p-6">
                                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                                            Quick facts
                                        </p>
                                        <dl className="mt-4 space-y-3">
                                            {RESUME_FACTS.map((fact) => (
                                                <div
                                                    key={fact.label}
                                                    className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-3 last:border-0 last:pb-0"
                                                >
                                                    <dt className="shrink-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                                        {fact.label}
                                                    </dt>
                                                    <dd className="min-w-0 truncate text-right text-sm font-medium">
                                                        {"href" in fact && fact.href ? (
                                                            <a
                                                                href={fact.href}
                                                                className="transition-colors hover:text-primary"
                                                            >
                                                                {fact.value}
                                                            </a>
                                                        ) : (
                                                            fact.value
                                                        )}
                                                    </dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                </Reveal>

                                <Reveal direction="right" delay={250}>
                                    <div className="rounded-3xl border border-border bg-secondary/50 p-6">
                                        <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                                            <BadgeCheck className="h-3.5 w-3.5" />
                                            Inside the document
                                        </p>
                                        <ul className="mt-4 space-y-2.5">
                                            {RESUME_HIGHLIGHTS.map((item) => (
                                                <li key={item.title} className="flex gap-3 text-sm">
                                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                                    <span>
                                                        <span className="font-semibold">{item.title}</span>
                                                        <span className="block text-xs text-muted-foreground">
                                                            {item.detail}
                                                        </span>
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </Reveal>
                            </div>
                        </div>
                    </section>

                    {/* ------------------------------------------ Highlight reel */}
                    <section className="border-y border-border bg-secondary/40 py-16 sm:py-20">
                        <div className="mx-auto max-w-7xl px-5">
                            <Reveal className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
                                        Evidence
                                    </span>
                                    <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                                        Shipped work referenced in the CV
                                    </h2>
                                    <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
                                        Every claim in the resume is backed by a live product with source code.
                                    </p>
                                </div>
                                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                                    <FileText className="h-4 w-4 text-primary" />
                                    {String(featuredProjects.length).padStart(2, "0")} featured
                                </span>
                            </Reveal>

                            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {featuredProjects.map((project, i) => (
                                    <Reveal key={project.name} delay={i * 100} className="h-full">
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="spot-card group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                                                    {project.category}
                                                </span>
                                                <span className="font-mono text-[10px] text-muted-foreground">
                                                    {project.year}
                                                </span>
                                            </div>
                                            <h3 className="mt-3 font-display text-lg font-bold transition-colors group-hover:text-primary">
                                                {project.name}
                                            </h3>
                                            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                                                {project.description}
                                            </p>
                                            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                                                View live
                                                <span className="transition-transform duration-300 group-hover:translate-x-1">
                                                    →
                                                </span>
                                            </span>
                                        </a>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </section>

                    <SkillSection />
                    <ServiceSection />

                    <CTABanner
                        eyebrow="Next step"
                        title={
                            <>
                                Impressed by the paper?
                                <br />
                                <span className="text-gradient">Let&apos;s talk about the work.</span>
                            </>
                        }
                        description="Attach the resume to a conversation — send me a role description or a project brief and I'll respond with specifics."
                        primaryLabel="Contact me"
                    />
                </main>

                <FooterSection />
                <BackToTop />
            </div>
        </PageShell>
    );
}
