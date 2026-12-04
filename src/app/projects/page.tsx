import type { Metadata } from "next";
import PageShell from "../../components/layout/PageShell";
import PageHero from "../../components/layout/PageHero";
import ProjectGrid from "../../components/portfolio/ProjectGrid";
import CTABanner from "../../components/portfolio/CTABanner";
import Navbar from "../../components/portfolio/Navbar";
import { FooterSection } from "../../components/portfolio/FooterSection";
import BackToTop from "../../components/motion/BackToTop";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "A filterable gallery of full-stack, e-commerce and frontend projects built by AL Emran with React, Next.js, Laravel and Node.js.",
};

export default function ProjectsPage() {
    return (
        <PageShell>
            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main>
                    <PageHero
                        eyebrow="Projects"
                        index="02"
                        title={
                            <>
                                Selected <span className="text-gradient text-gradient-pan">work</span>
                            </>
                        }
                        description="Every project below is live and shipped — filter by category or search the stack to find something close to what you need."
                    />

                    <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
                        <ProjectGrid />
                    </section>

                    <CTABanner
                        eyebrow="Next project"
                        title={
                            <>
                                Yours could be <span className="text-gradient">next in the list.</span>
                            </>
                        }
                        description="Share your requirements and I'll come back with a scope, a timeline and a fixed price."
                        primaryLabel="Request a quote"
                    />
                </main>

                <FooterSection />
                <BackToTop />
            </div>
        </PageShell>
    );
}
