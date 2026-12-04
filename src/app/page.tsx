import AboutSection from "../components/portfolio/AboutSection";
import ContactSection from "../components/portfolio/ContactSection";
import CTABanner from "../components/portfolio/CTABanner";
import FeatureProjectSection from "../components/portfolio/FeatureProjectSection";
import { FooterSection } from "../components/portfolio/FooterSection";
import HeroSection from "../components/portfolio/HeroSection";
import Navbar from "../components/portfolio/Navbar";
import ServiceSection from "../components/portfolio/ServiceSection";
import SkillSection from "../components/portfolio/SkillSection";
import BackToTop from "../components/motion/BackToTop";
import PageShell from "../components/layout/PageShell";

export default function Home() {
    return (
        <PageShell>
            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main>
                    <HeroSection />
                    <AboutSection />
                    <ServiceSection />
                    <FeatureProjectSection />
                    <SkillSection />
                    <ContactSection />
                    <CTABanner
                        eyebrow="Ready when you are"
                        title={
                            <>
                                Have a project in mind?
                                <br />
                                <span className="text-gradient">Let&apos;s build it together.</span>
                            </>
                        }
                        description="Tell me about your product, timeline and goals — I'll reply within one business day with a clear next step."
                    />
                </main>

                <FooterSection />
                <BackToTop />
            </div>
        </PageShell>
    );
}
