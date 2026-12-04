import ServiceCard from "./ServiceCard";
import { serviceInfo } from "../../data/services";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ServiceSection = () => {
    return (
        <section id="services" className="relative scroll-mt-24 border-y border-border bg-secondary/40 py-24 sm:py-28">
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-40" aria-hidden />

            <div className="relative mx-auto max-w-7xl px-5">
                <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        align="left"
                        className="mb-0! max-w-xl! lg:max-w-2xl"
                        eyebrow="Services"
                        title={
                            <>
                                What I can <span className="text-gradient">build for you</span>
                            </>
                        }
                        subtitle="End-to-end web solutions tailored to your goals — from a single landing page to a full product."
                    />

                    <Reveal delay={120} className="hidden lg:block">
                        <Link
                            href="/contact"
                            transitionTypes={["nav-forward"]}
                            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                        >
                            Discuss your project
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {serviceInfo.map((info, i) => (
                        <Reveal key={info.title} delay={i * 90} className="h-full">
                            <ServiceCard infoData={info} index={i} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceSection;
