
import React from 'react';
import {
  Award,
  Briefcase,
  GraduationCap,
  Globe,
  Users,
  Rocket,
  Code2,
  Cpu,
  Workflow,
  Boxes,
  BrainCircuit,
} from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';

const AboutSection = () => {
  const [aboutRef, aboutVisible] = useScrollAnimation({ threshold: 0.1 });
  const [leftRef, leftVisible] = useScrollAnimation({ threshold: 0.1 });
  const [rightRef, rightVisible] = useScrollAnimation({ threshold: 0.1 });

  const technicalAreas = [
    {
      title: 'Frontend Development',
      description: 'Building responsive web interfaces and application experiences.',
      technologies: 'React, Next.js, TypeScript',
      icon: Code2,
    },
    {
      title: 'Backend Engineering',
      description: 'Developing APIs, application logic, authentication and data models.',
      technologies: 'Node.js, NestJS, PostgreSQL, Prisma',
      icon: Workflow,
    },
    {
      title: 'Systems Integration',
      description: 'Connecting applications, external services and different technical components.',
      technologies: 'REST APIs, Webhooks, Payment Integrations',
      icon: Globe,
    },
    {
      title: 'Embedded Systems & IoT',
      description: 'Working across hardware, firmware and software-driven systems.',
      technologies: 'ESP32, MQTT, Electronics',
      icon: Cpu,
    },
    {
      title: 'AI & Document Processing',
      description: 'Integrating AI services and building document extraction workflows.',
      technologies: 'Python, FastAPI, OpenAI API, OCR',
      icon: BrainCircuit,
    },
    {
      title: 'DevOps & Delivery',
      description: 'Containerizing applications and streamlining build and deployment workflows.',
      technologies: 'Docker, Docker Compose, CI/CD, Vercel, Render',
      icon: Boxes,
    },
  ];

  const experience = {
    period: 'Jul 2026 – Dec 2026',
    role: 'Full-Stack Developer Intern',
    company: 'DGICT Technologies',
    description:
      'Contributed to frontend UI implementation, integrated Privacy Policy and Terms of Service pages, and worked on the application documentation page as part of the development team.',
  };

  const projects = [
    {
      name: 'STEM Edge',
      category: 'Education Technology',
      description:
        'A learning and assessment platform with computer-based testing, question management and role-based access.',
      technologies: 'Next.js, React, TypeScript, NestJS, PostgreSQL, Docker, Python, OCR',
    },
    {
      name: 'PAYGO',
      category: 'Embedded Systems & Energy Technology',
      description:
        'A smart prepaid solar energy metering and billing platform connecting embedded hardware, backend services and a web application.',
      technologies: 'ESP32, MQTT, TypeScript, PostgreSQL, Next.js',
    },
  ];

  const values = [
    {
      title: 'Systems Thinking',
      desc: 'Understanding how individual components work together to solve larger problems.',
    },
    {
      title: 'Practical Problem-Solving',
      desc: 'Turning technical requirements into working solutions.',
    },
    {
      title: 'Reliability',
      desc: 'Building software with maintainability, testing and security in mind.',
    },
    {
      title: 'Continuous Learning',
      desc: 'Exploring unfamiliar technologies and improving through practical work.',
    },
  ];

  return (
    <section
      id="about"
      ref={aboutRef}
      className="py-14 md:py-16 px-4 md:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div
          className={`text-center mb-10 scroll-animate ${
            aboutVisible ? 'scroll-animate-visible' : ''
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">About Me</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Engineering Meets{' '}
            <span className="text-primary">Software</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I build practical software solutions and explore how hardware,
            software and connected systems can work together to solve
            real-world problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

          {/* Left column */}
          <div ref={leftRef} className="space-y-6">

            {/* Journey */}
            <div
              className={`glass-panel p-5 sm:p-6 rounded-2xl scroll-animate ${
                leftVisible ? 'scroll-animate-visible stagger-1' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">My Journey</h3>
              </div>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm <span className="text-primary font-semibold">Abdlazeez</span>,
                  an Electrical & Electronics Engineer and Software Developer
                  open to collaborating with teams and clients worldwide.
                </p>

                <p>
                  My background in Electrical & Electronics Engineering at
                  the University of Ibadan shaped how I approach technical
                  problems: understanding the components, how they interact,
                  and how to make the complete system work.
                </p>

                <p>
                  I've applied that approach to software development,
                  building web applications, backend services and APIs
                  using React, Next.js, TypeScript, Node.js and NestJS.
                </p>

                <p>
                  I'm particularly interested in software engineering,
                  systems integration and solutions that bring different
                  technologies together.
                </p>
              </div>
            </div>

            {/* Technical areas */}
            <div
              className={`glass-panel p-5 sm:p-6 rounded-2xl scroll-animate ${
                leftVisible ? 'scroll-animate-visible stagger-2' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <Rocket className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">What I Work On</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {technicalAreas.map((area, index) => {
                  const Icon = area.icon;

                  return (
                    <div
                      key={area.title}
                      className="p-5 rounded-xl border border-border hover:border-primary/40 transition-colors"
                    >
                      <Icon className="h-6 w-6 text-primary mb-4" />

                      <h4 className="font-bold mb-2">{area.title}</h4>

                      <p className="text-sm text-muted-foreground mb-3">
                        {area.description}
                      </p>

                      <p className="text-xs text-primary font-medium">
                        {area.technologies}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div ref={rightRef} className="space-y-6">

            {/* Professional experience */}
            <div
              className={`glass-panel p-5 sm:p-6 rounded-2xl scroll-animate ${
                rightVisible ? 'scroll-animate-visible stagger-1' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <Briefcase className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">
                  Professional Experience
                </h3>
              </div>

              <div className="relative pl-8">
                <div className="absolute left-0 top-2 w-3 h-3 bg-primary rounded-full" />

                <span className="inline-block px-3 py-1 text-sm rounded-full bg-primary/10 text-primary font-medium mb-3">
                  {experience.period}
                </span>

                <h4 className="text-xl font-bold mb-1">
                  {experience.role}
                </h4>

                <p className="text-primary font-medium mb-3">
                  {experience.company}
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  {experience.description}
                </p>
              </div>
            </div>

            {/* Independent projects */}
            <div
              className={`glass-panel p-5 sm:p-6 rounded-2xl scroll-animate ${
                rightVisible ? 'scroll-animate-visible stagger-2' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <Rocket className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">
                  Independent Projects
                </h3>
              </div>

              <div className="space-y-6">
                {projects.map((project) => (
                  <div key={project.name}>
                    <span className="text-xs text-primary font-semibold uppercase tracking-wide">
                      {project.category}
                    </span>

                    <h4 className="text-xl font-bold mt-2 mb-2">
                      {project.name}
                    </h4>

                    <p className="text-muted-foreground leading-relaxed mb-3">
                      {project.description}
                    </p>

                    <p className="text-sm text-primary font-medium">
                      {project.technologies}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Values */}
            <div
              className={`glass-panel p-5 sm:p-6 rounded-2xl scroll-animate ${
                rightVisible ? 'scroll-animate-visible stagger-3' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <Users className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">My Approach</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {values.map((value) => (
                  <div
                    key={value.title}
                    className="p-4 rounded-xl border border-border hover:border-primary/30 transition-all duration-300"
                  >
                    <h4 className="text-primary font-bold mb-2">
                      {value.title}
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      {value.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div
          className={`text-center mt-10 scroll-animate ${
            aboutVisible ? 'scroll-animate-visible stagger-4' : ''
          }`}
        >
          <div className="inline-flex flex-col md:flex-row items-center gap-6 glass-container p-8 rounded-2xl max-w-3xl mx-auto">
            <div className="text-left">
              <h3 className="text-2xl font-bold mb-2">
                Let's Solve Something Together
              </h3>

              <p className="text-muted-foreground">
                Interested in working together or discussing a technical
                challenge? I'd be glad to hear from you.
              </p>
            </div>

            <a
              href="#contact"
              className="btn-primary whitespace-nowrap hover:scale-105 transition-transform duration-300"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
