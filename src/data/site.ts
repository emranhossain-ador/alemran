/**
 * Site-wide configuration: identity, navigation and social links.
 * Everything the layout, navbar and footer need lives here so a single
 * edit propagates across the whole portfolio.
 */

export const site = {
  name: "AL Emran",
  fullName: "Emran Hossain",
  role: "Full Stack Developer",
  tagline:
    "I engineer high-performance full-stack applications with a focus on clean architecture, scalable infrastructure, and seamless user experiences.",
  email: "emranhossain.ador@gmail.com",
  phone: "+8801851384660",
  phoneHref: "+8801851384660",
  whatsapp: "+8801922428385",
  location: "Dhaka, Bangladesh",
  timezone: "GMT+6 · Asia/Dhaka",
  available: true,
} as const;

export type NavLink = {
  /** Route path. */
  href: string;
  label: string;
  /** Short label used in the mobile drawer. */
  hint?: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home", hint: "Intro" },
  { href: "/about", label: "About", hint: "Who I am" },
  { href: "/projects", label: "Projects", hint: "Selected work" },
  { href: "/resume", label: "Resume", hint: "CV & skills" },
  { href: "/contact", label: "Contact", hint: "Get in touch" },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/emranhossain-ador", username: "@emranhossain-ador" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/emran-hossain-ador/", username: "emran-hossain-ador" },
  { label: "X", href: "https://x.com/emranhossainzx", username: "@emranhossainzx" },
  { label: "WhatsApp", href: "https://wa.me/+8801922428385", username: "+8801922428385" },
  { label: "Email", href: "mailto:emranhossain.ador@gmail.com", username: "emranhossain.ador@gmail.com" },
] as const;
