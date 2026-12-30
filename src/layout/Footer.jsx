import React from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  Globe,
} from "lucide-react";
import new_logo from "@/assets/images/new_logo.svg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, label: "GitHub", url: "https://github.com/Telzeez" },
    { icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/telzeez" },
    { icon: Twitter, label: "Twitter", url: "https://twitter.com/Olasunkanmi_A_A" },
    { icon: Instagram, label: "Instagram", url: "https://instagram.com/abdlazeez" },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="py-14 md:py-16">
          <div className="relative overflow-hidden rounded-2xl bg-[#0B1730] px-7 py-9 text-white shadow-xl shadow-slate-900/10 sm:px-10 md:px-12">
            <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                  Have something in mind?
                </p>
                <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
                  Let's turn a good idea into
                  <span className="text-blue-300"> something useful.</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  Open to thoughtful collaborations, software projects, and opportunities to solve real technical problems.
                </p>
              </div>
              <a
                href="mailto:abdlazeezolasunkanmi@gmail.com"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B1730] transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <Mail size={16} />
                Get in touch
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-12 dark:border-slate-800 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={new_logo}
                alt=""
                className="h-10 w-10 rounded-xl object-contain ring-1 ring-slate-200 dark:ring-slate-700"
              />
              <span className="text-2xl font-bold tracking-[-0.055em] text-slate-950 dark:text-white">
                Telz<span className="text-blue-700 dark:text-blue-400">ee</span>z
                <span className="text-blue-700 dark:text-blue-400">.</span>
              </span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400">
              Electrical &amp; Electronics Engineer and Software Developer building practical applications, backend systems, and connected solutions.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-800 dark:hover:bg-blue-950/60 dark:hover:text-blue-300"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-950 dark:text-white">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-950 dark:text-white">
              Contact
            </h3>
            <a
              href="mailto:abdlazeezolasunkanmi@gmail.com"
              className="mt-5 inline-flex items-start gap-3 text-sm text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
            >
              <Mail size={17} className="mt-0.5 shrink-0 text-blue-700 dark:text-blue-400" />
              <span className="break-all">abdlazeezolasunkanmi@gmail.com</span>
            </a>
            <div className="mt-4 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <Globe size={17} className="shrink-0 text-blue-700 dark:text-blue-400" />
              <span>Remote-first · Open to international projects and collaborations</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-500">
              Software development · Systems integration · Embedded technology
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © {currentYear} Abdlazeez Olasunkanmi. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <a href="/privacy" className="text-slate-500 transition-colors hover:text-blue-700 dark:hover:text-blue-300">
              Privacy
            </a>
            <a href="/terms" className="text-slate-500 transition-colors hover:text-blue-700 dark:hover:text-blue-300">
              Terms
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-slate-500 transition-colors hover:text-blue-700 dark:hover:text-blue-300"
            >
              Back to top
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                <ArrowUp size={14} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
