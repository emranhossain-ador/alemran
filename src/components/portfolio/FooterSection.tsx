import { FaGithub } from "react-icons/fa";
import { LuLinkedin } from "react-icons/lu";
import { MdMailOutline } from "react-icons/md";
import Image from "next/image";
import Logo from "../../assets/footer-logo.png";
import Reveal from "../motion/Reveal";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const social = [
  { icon: <FaGithub className="w-5 h-5" />, href: "https://github.com/emranhossain-ador" },
  { icon: <LuLinkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/emran-hossain-ador/" },
  { icon: <MdMailOutline className="w-5 h-5" />, href: "mailto:emranhossain.ador@gmail.com" },
];

export function FooterSection() {
  return (
    <footer className="border-t border-border bg-background">
      <Reveal>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-5 sm:flex-row sm:justify-between">
          <a href="#home" className="flex items-center gap-2 font-display font-bold transition-transform duration-300 hover:scale-105">
            <Image src={Logo} alt="" width={Logo.width} height={Logo.height} className="h-16 w-auto object-cover" />
          </a>

          <nav className="flex flex-wrap justify-center gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-foreground"
              >
                {l.label}
                <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {social.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:text-primary"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © 2026 AL Emran. Built with passion & clean code.
      </div>
    </footer>
  );
}
