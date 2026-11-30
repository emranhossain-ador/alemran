import ServiceCard from "./ServiceCard";
import {serviceInfo} from "../../data/services";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";


const ServiceSection = () => {
    return (
        <section id="services" className="scroll-mt-20 bg-secondary/40 py-24">
            <div className="mx-auto max-w-6xl px-5">
                <SectionHeading
                    eyebrow="Our Services"
                    title="What I can build for you"
                    subtitle="End-to-end web solutions tailored to your goals — from a single landing page to a full product."
                />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {
                        serviceInfo.map((info, i) => (
                            <Reveal key={i} delay={i * 110} className="h-full">
                                <ServiceCard infoData={info} />
                            </Reveal>
                        ))
                    }
                </div>

            </div>
        </section>
    );
};

export default ServiceSection;
