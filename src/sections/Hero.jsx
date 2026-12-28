
import React, { useState } from "react";
import {
  Mail,
  Download,
  ChevronRight,
  Code,
  Terminal,
  Database,
  Layers,
} from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const HeroSection = () => {
  const [imageError, setImageError] = useState(false);
  const profileImage = "/Heroimage.webp";

  const [contentRef, contentVisible] = useScrollAnimation({
    threshold: 0.1,
  });

  const [imageRef, imageVisible] = useScrollAnimation({
    threshold: 0.1,
  });

  const techStack = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Python",
    "REST APIs",
  ];

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Abdlazeez_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="flex items-center pt-24 pb-14 md:pt-28 md:pb-20 px-4 sm:px-6 lg:px-8 transition-all duration-500"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] gap-10 lg:gap-14 items-center">

          {/* Hero content */}
          <div ref={contentRef} className="space-y-6">

            <div
              className={`scroll-animate ${
                contentVisible
                  ? "scroll-animate-visible stagger-1"
                  : ""
              }`}
            >
              <div className="mx-auto lg:mx-0 inline-flex max-w-full flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-center">
                <Code size={20} />
                <Layers size={20} />
                <span className="text-xs sm:text-sm font-medium leading-snug">
                  Electrical & Electronics Engineer | Software Developer
                </span>
              </div>
            </div>

            <div className="space-y-4 text-center lg:text-left">

              <h1
                className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight scroll-animate ${
                  contentVisible
                    ? "scroll-animate-visible stagger-2"
                    : ""
                }`}
              >
                Hi, I'm{" "}
                <span className="text-primary relative inline-block">
                  Abdlazeez
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary/30 rounded-full animate-shimmer" />
                </span>
              </h1>

              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-semibold scroll-animate ${
                  contentVisible
                    ? "scroll-animate-visible stagger-3"
                    : ""
                }`}
              >
                I build software that{" "}
                <span className="text-primary">
                  solves real problems.
                </span>
              </h2>

              <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground">
                <Terminal className="h-5 w-5 text-primary shrink-0" />
                <span className="text-base sm:text-lg">
                  From applications and APIs to connected systems.
                </span>
              </div>
            </div>

            <p
              className={`mx-auto lg:mx-0 max-w-2xl text-center lg:text-left text-base sm:text-lg text-muted-foreground leading-relaxed scroll-animate ${
                contentVisible
                  ? "scroll-animate-visible stagger-4"
                  : ""
              }`}
            >
              I'm an Electrical & Electronics Engineer and Software
              Developer interested in building practical technology
              solutions. I work across frontend development, backend
              engineering, databases and systems integration, combining
              engineering problem-solving with software development.
            </p>

            {/* Primary actions */}
            <div
              className={`mx-auto lg:mx-0 flex w-full max-w-lg flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 scroll-animate ${
                contentVisible
                  ? "scroll-animate-visible stagger-5"
                  : ""
              }`}
            >
              <button
                onClick={handleContactClick}
                className="btn-primary w-full sm:w-auto sm:min-w-40 flex items-center justify-center gap-2 group"
              >
                <Mail className="h-4 w-4" />
                Contact Me
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={handleDownloadResume}
                className="btn-secondary w-full sm:w-auto sm:min-w-40 flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download CV
              </button>
            </div>

            {/* Technical stack */}
            <div
              className={`mx-auto lg:mx-0 max-w-2xl scroll-animate ${
                contentVisible
                  ? "scroll-animate-visible stagger-6"
                  : ""
              }`}
            >
              <p className="text-center lg:text-left text-sm text-muted-foreground mb-3">
                Technologies and tools I work with:
              </p>

              <div className="relative overflow-hidden" aria-label="Technologies and tools">
                <div className="flex animate-scroll-left w-max gap-2">
                  {[...techStack, ...techStack].map((tech, index) => (
                    <span
                      key={`${tech}-${index}`}
                      className="px-3 py-1.5 text-sm rounded-full border border-border bg-background/50 whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Profile image */}
          <div ref={imageRef} className="relative">

            <div
              className={`absolute -top-6 -right-6 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow scroll-animate ${
                imageVisible ? "scroll-animate-visible" : ""
              }`}
            />

            <div
              className={`absolute -bottom-6 -left-6 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse-slow scroll-animate ${
                imageVisible
                  ? "scroll-animate-visible stagger-2"
                  : ""
              }`}
            />

            <div
              className={`relative animate-float scroll-animate ${
                imageVisible
                  ? "scroll-animate-visible stagger-3"
                  : ""
              }`}
            >
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 mx-auto">

                {imageError ? (
                  <div className="w-full h-full rounded-3xl border-4 border-background shadow-2xl flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                    <div className="text-center">
                      <div className="text-6xl mb-4">👨‍💻</div>
                      <div className="text-primary font-bold">
                        Abdlazeez
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full rounded-3xl border-4 border-background shadow-2xl overflow-hidden hover:scale-105 transition-transform duration-700">
                    <img
                      src={profileImage}
                      alt="Abdlazeez Olasunkanmi"
                      width={384}
                      height={384}
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover"
                      onError={() => setImageError(true)}
                    />
                  </div>
                )}

                <div
                  className={`absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center animate-float delay-300 ${
                    imageVisible ? "scroll-animate-visible" : ""
                  }`}
                >
                  <Database className="h-6 w-6 text-primary" />
                </div>

                <div
                  className={`absolute -bottom-4 -left-4 backdrop-blur-sm border border-primary/20 glass-container px-4 py-2 rounded-full ${
                    imageVisible ? "scroll-animate-visible" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <p className="text-sm font-bold text-foreground whitespace-nowrap">
                      Open to opportunities
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
