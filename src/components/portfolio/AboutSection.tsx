import AboutInfoCard from "./AboutInfoCard";
import { aboutInfo } from "../../data/about";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";
import { CircleCheck } from "lucide-react";


const AboutSection = () => {

    return (
        <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
            <SectionHeading
                eyebrow="About Me"
                title="Turning ideas into reliable products"
                subtitle="A little about who I am and how I work."
            />

            <div className="grid items-start gap-12 md:grid-cols-2">
                {/* Left Content */}
                <Reveal direction="left" delay={80}>
                    <p className="text-lg leading-relaxed text-muted-foreground">I'm a passionate full-stack web developer who loves crafting clean, performant, and user-friendly digital experiences. From pixel-perfect interfaces to scalable APIs and databases, I handle the whole stack.</p>
                    <p className="mt-4 leading-relaxed text-muted-foreground">I focus on writing maintainable code, following best practices, and delivering solutions that help businesses grow. When I'm not coding, I'm exploring new technologies and improving my craft.</p>
                    <ul className="mt-6 space-y-3">

                        <li className="flex items-start gap-3 text-sm">
                            <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <span className="text-muted-foreground">Clean, maintainable code with modern best practices</span>
                        </li>

                        <li className="flex items-start gap-3 text-sm">
                            <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <span className="text-muted-foreground">Responsive, accessible interfaces across all devices</span>
                        </li>

                        <li className="flex items-start gap-3 text-sm">
                            <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <span className="text-muted-foreground">Scalable backend APIs and efficient database design</span>
                        </li>

                        <li className="flex items-start gap-3 text-sm">
                            <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <span className="text-muted-foreground">Clear communication and on-time delivery</span>
                        </li>


                    </ul>
                </Reveal>

                {/* Right Content */}

                <div className="grid grid-cols-2 gap-4">
                    {
                        aboutInfo.map((data, i) => (
                            <Reveal key={i} direction="zoom" delay={120 + i * 90} className="h-full">
                                <AboutInfoCard aboutInfo={data} />
                            </Reveal>
                        ))
                    }
                </div>

            </div>

        </section>
    );
};

export default AboutSection;
