import type { Metadata } from "next";
import { Clock, MessageCircle, Minus, Plus, Zap } from "lucide-react";

import PageShell from "../../components/layout/PageShell";
import PageHero from "../../components/layout/PageHero";
import Navbar from "../../components/portfolio/Navbar";
import { FooterSection } from "../../components/portfolio/FooterSection";
import ContactSection from "../../components/portfolio/ContactSection";
import BackToTop from "../../components/motion/BackToTop";
import Reveal from "../../components/motion/Reveal";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with AL Emran — full-stack web developer in Dhaka, Bangladesh. Available for full-time roles and freelance projects.",
};

const faqs = [
    {
        q: "What does a typical project take?",
        a: "A marketing site or landing page usually lands in 1–2 weeks, while a full product with auth, dashboards and payments is closer to 4–8 weeks. You get a fixed scope and timeline before we start.",
    },
    {
        q: "Freelance or full-time?",
        a: "Both. I take on focused freelance builds and I'm also open to full-time remote or Dhaka-based roles where the work is interesting.",
    },
    {
        q: "Which stack will you use?",
        a: "Whatever fits the problem. My defaults are React, Next.js, TypeScript and Tailwind on the front, with Node/Express or PHP/Laravel behind them — but I'll happily work inside an existing codebase.",
    },
    {
        q: "How do we get started?",
        a: "Send a short brief through the form — goals, timeline and any references. I reply within one business day with a proposed scope, a schedule and a price.",
    },
    {
        q: "Do you support the site after launch?",
        a: "Yes. Bug fixes, feature work, performance audits and dependency updates are all available as an ongoing maintenance plan.",
    },
];

export default function ContactPage() {
    return (
        <PageShell>
            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main>
                    <PageHero
                        eyebrow="Contact"
                        index="04"
                        title={
                            <>
                                Let&apos;s <span className="text-gradient text-gradient-pan">talk</span>
                            </>
                        }
                        description="Tell me what you're building. Whether it's a brand new product, a redesign or a stubborn bug — I'll get back to you within one business day."
                        actions={
                            <>
                                <a
                                    href="mailto:emranhossain.ador@gmail.com"
                                    className="btn-sheen group inline-flex items-center gap-2.5 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-primary-foreground shadow-[0_0_26px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                                >
                                    <MessageCircle className="h-4 w-4" />
                                    Email me directly
                                </a>
                                <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-5 py-4 text-sm font-semibold text-muted-foreground backdrop-blur-md">
                                    <Clock className="h-4 w-4 text-primary" />
                                    Replies within 24h
                                </span>
                            </>
                        }
                    />

                    <div id="contact">
                        <ContactSection />
                    </div>

                    {/* ------------------------------------------------ FAQ */}
                    <section className="border-t border-border bg-secondary/40 py-20 sm:py-24">
                        <div className="mx-auto max-w-4xl px-5">
                            <Reveal className="text-center">
                                <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
                                    <span className="h-px w-6 bg-primary/50" />
                                    FAQ
                                    <span className="h-px w-6 bg-primary/50" />
                                </span>
                                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                                    Before you hit <span className="text-gradient">send</span>
                                </h2>
                            </Reveal>

                            <div className="mt-10 space-y-3">
                                {faqs.map((faq, i) => (
                                    <Reveal key={faq.q} delay={i * 80}>
                                        <details className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 open:border-primary/40">
                                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6">
                                                <span className="flex items-center gap-4">
                                                    <span className="font-mono text-[11px] font-bold text-primary/70">
                                                        0{i + 1}
                                                    </span>
                                                    <span className="font-display text-sm font-semibold sm:text-base">
                                                        {faq.q}
                                                    </span>
                                                </span>
                                                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors duration-300 group-open:border-primary/50 group-open:text-primary">
                                                    <Plus className="absolute h-4 w-4 transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                                                    <Minus className="absolute h-4 w-4 opacity-0 transition-transform duration-300 group-open:opacity-100" />
                                                </span>
                                            </summary>
                                            <p className="border-t border-border px-5 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground sm:px-6">
                                                {faq.a}
                                            </p>
                                        </details>
                                    </Reveal>
                                ))}
                            </div>

                            <Reveal delay={200} className="mt-10">
                                <div className="flex flex-col items-start gap-4 rounded-3xl border border-primary/25 bg-primary/8 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                                    <p className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <Zap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                        Prefer chat? Ping me on WhatsApp for a faster back-and-forth.
                                    </p>
                                    <a
                                        href="https://wa.me/+8801922428385"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-[0_0_22px_-6px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                                    >
                                        Open WhatsApp
                                    </a>
                                </div>
                            </Reveal>
                        </div>
                    </section>
                </main>

                <FooterSection />
                <BackToTop />
            </div>
        </PageShell>
    );
}
