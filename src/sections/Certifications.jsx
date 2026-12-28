import React from "react";
import { Award, Calendar, ExternalLink, CheckCircle2 } from "lucide-react";

const certifications = [
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Dec 2025",
    link: "https://freecodecamp.org/certification/telzeez/responsive-web-design-v9",
    skills: ["HTML", "CSS", "Responsive layouts"],
  },
  {
    title: "JavaScript",
    issuer: "freeCodeCamp",
    date: "Jan 2026",
    link: "https://freecodecamp.org/certification/telzeez/javascript-v9",
    skills: ["JavaScript", "Programming fundamentals"],
  },
  {
    title: "Python",
    issuer: "freeCodeCamp",
    date: "Jan 2026",
    link: "https://freecodecamp.org/certification/telzeez/python-v9",
    skills: ["Python", "Programming fundamentals"],
  },
];

const Certifications = () => (
  <section id="certifications" className="py-14 md:py-16 px-4 md:px-8 bg-background/50">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-10 animate-fade-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-4">
          <Award className="h-4 w-4" />
          <span className="text-sm font-medium">Certifications</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Professional <span className="text-primary">Certifications</span>
        </h2>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto">
          Verified learning milestones in web development and programming.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((cert, index) => (
          <article
            key={cert.title}
            className="glass-panel rounded-2xl border border-border p-5 flex flex-col animate-fade-up hover:border-primary/40 transition-colors"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Award className="h-6 w-6" />
              </div>
              <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" aria-label="Credential available for verification" />
            </div>
            <h3 className="text-lg font-bold mb-1">{cert.title}</h3>
            <p className="text-sm text-primary font-medium">{cert.issuer}</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-3 mb-4">
              <Calendar className="h-4 w-4" />
              <span>Issued {cert.date}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
              {cert.skills.map((skill) => (
                <span key={skill} className="px-2.5 py-1 text-xs rounded-full bg-secondary text-muted-foreground border border-border">
                  {skill}
                </span>
              ))}
            </div>
            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-auto w-full flex items-center justify-center gap-2">
              Verify credential <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
