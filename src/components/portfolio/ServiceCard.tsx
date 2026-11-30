import Link from "next/link";
import type { ServiceType } from "../../types/service";
import { ArrowRight } from "lucide-react";

interface ServiceProps {
    infoData: ServiceType;
}

const ServiceCard = ({ infoData }: ServiceProps) => {

    const { icon: Icon, title, description, technology } = infoData;

    return (
        <div className="h-full">
            <div className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/30">
                    <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

                <ul className="mt-5 space-y-1.5">
                    {technology.map((tech) => (
                        <li key={tech}
                            className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {tech}
                        </li>
                    ))}
                </ul>
                <Link href="#contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all duration-300 group-hover:translate-x-1">Learn more

                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </div>
    );
};

export default ServiceCard;