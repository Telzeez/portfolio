import React, { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Mail, ArrowUpRight } from "lucide-react";
import useDarkMode from "@/hooks/useDarkMode";
import new_logo from "@/assets/images/new_logo.svg";

const navItems = [
  { navName: "Home", href: "#home" },
  { navName: "About", href: "#about" },
  { navName: "Projects", href: "#projects" },
  { navName: "Certifications", href: "#certifications" },
  { navName: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, toggleTheme } = useDarkMode();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleContactClick = (event) => {
    event.preventDefault();
    closeMobileMenu();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMobileMenu();
  };

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-blue-800 dark:hover:bg-blue-950/60 dark:hover:text-blue-300"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );

  if (!mounted) {
    return (
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/95 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto h-12 max-w-7xl px-5 sm:px-8" />
      </header>
    );
  }

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 " +
        (scrolled
          ? "border-slate-200/80 bg-white/95 py-2 shadow-sm shadow-slate-900/5 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 dark:shadow-black/20"
          : "border-slate-200/60 bg-white/85 py-3 backdrop-blur-lg dark:border-slate-800/70 dark:bg-slate-950/85")
      }
    >
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-3 rounded-lg text-left"
          aria-label="Telzeez — back to home"
        >
          <img
            src={new_logo}
            alt=""
            className="h-10 w-10 rounded-xl object-contain ring-1 ring-slate-200 transition group-hover:ring-blue-300 dark:ring-slate-700 dark:group-hover:ring-blue-700"
          />
          <span className="text-[1.35rem] font-bold tracking-[-0.055em] text-slate-950 dark:text-white">
            Telz<span className="text-blue-700 dark:text-blue-400">ee</span>z
            <span className="text-blue-700 dark:text-blue-400">.</span>
          </span>
        </button>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.navName}
              href={item.href}
              onClick={closeMobileMenu}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-800 dark:text-slate-300 dark:hover:bg-blue-950/60 dark:hover:text-blue-300"
            >
              {item.navName}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">{themeButton}</div>
          <a
            href="#contact"
            onClick={handleContactClick}
            className="hidden items-center gap-2 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md hover:shadow-blue-900/20 lg:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Mail size={15} />
            Let's talk
            <ArrowUpRight size={15} />
          </a>

          <div className="lg:hidden">{themeButton}</div>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-slate-200 bg-white shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/30 lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:px-8">
            {navItems.map((item, index) => (
              <a
                key={item.navName}
                href={item.href}
                onClick={closeMobileMenu}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-800 dark:text-slate-200 dark:hover:bg-blue-950/60 dark:hover:text-blue-300"
              >
                <span>{item.navName}</span>
                <span className="text-xs text-slate-400">0{index + 1}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleContactClick}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Mail size={16} />
              Let's talk
              <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
