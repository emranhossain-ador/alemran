"use client";

import { User, X } from "lucide-react";
import Image from "next/image";
import Logo from "../../assets/logo1.png"
import { CiMenuFries } from "react-icons/ci";
import { useEffect, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";

const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("home");
    const { progress, scrolled } = useScrollProgress();

    const closeMenu = () => setIsOpen(false);

    // Highlight the section currently in view.
    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            let current = "home";
            for (const link of links) {
                const section = document.getElementById(link.id);
                if (section && section.getBoundingClientRect().top <= 140) {
                    current = link.id;
                }
            }
            setActive(current);
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    const navLink = (
        <>
            {links.map((link) => (
                <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 hover:bg-secondary hover:text-foreground ${
                        active === link.id ? "text-primary" : "text-muted-foreground"
                    }`}
                >
                    {link.label}
                    <span
                        className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300 ease-out ${
                            active === link.id ? "scale-x-100" : "scale-x-0"
                        }`}
                    />
                </a>
            ))}
        </>
    );

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b border-border transition-all duration-300 ${
                scrolled
                    ? "bg-background/90 shadow-lg shadow-black/10 backdrop-blur-xl"
                    : "bg-background/80 backdrop-blur-lg"
            }`}
        >
            <nav className={`relative mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${scrolled ? "py-1" : "py-1.5"}`}>
                <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold transition-transform duration-300 hover:scale-105">
                    <Image src={Logo} alt="logo" width={Logo.width} height={Logo.height} className="h-14 w-auto object-cover" />
                </a>

                {/* NavMenu Link */}
                <div className="hidden items-center gap-1 md:flex">
                    {navLink}
                </div>

                <div className="flex items-center gap-2">
                    <a href="#contact" className="ml-2 hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary md:inline-flex"><User className="w-5 h-5" /> Contact</a>

                    {/* mobile device */}
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={isOpen}
                        className="md:hidden w-8 h-8 cursor-pointer transition-all hover:scale-110 hover:bg-border text-foreground shrink-0 flex justify-center items-center border border-border rounded-md"
                    >
                        {isOpen ? <X className="h-4 w-4" /> : <CiMenuFries className="h-4 w-4" />}
                    </button>
                </div>

                {/* Mobile NavMenu */}
                <div
                    className={`md:hidden absolute left-0 top-full w-full overflow-hidden border-b border-border bg-background/95 backdrop-blur-lg shadow-lg transition-all duration-300 ease-in-out ${isOpen ? "max-h-105 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
                        }`}
                >
                    <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-3">
                        {navLink}
                        <a
                            href="#contact"
                            onClick={closeMenu}
                            className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                        >
                            <User className="w-5 h-5" /> Contact
                        </a>
                    </div>
                </div>
            </nav>

            {/* Scroll progress bar */}
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-secondary/70">
                <div
                    className="h-full origin-left bg-gradient-to-r from-primary via-accent to-primary"
                    style={{ transform: `scaleX(${progress})` }}
                />
            </div>
        </header>
    );
};
export default Navbar;
