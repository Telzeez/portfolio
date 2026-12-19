import React, { useState } from "react";
import {
  ExternalLink,
  Github,
  Code,
  Eye,
  Filter,
  Star,
  Users,
  Calendar,
  ArrowUpRight,
  Zap,
} from "lucide-react";


const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      id: 1,
      title: "STEM Edge — Education Management Platform",
      description:
        "A comprehensive education platform connecting students, tutors, parents, and administrators through learning management, CBT examinations, academic tracking, and administrative tools.",
      category: "fullstack",
      tags: [
        "Next.js",
        "React",
        "TypeScript",
        "NestJS",
        "PostgreSQL",
        "Prisma",
      ],
      image: "/projects/stemedge.webp",
      github: "https://github.com/Telzeez/StemEdge",
      live: "https://stemedge.com.ng",
      featured: true,
      year: "2026",
      highlights: [
        "Role-Based Authentication",
        "CBT Examination System",
        "Student Management",
        "Parent & Tutor Dashboards",
        "REST API Development",
        "Database Design",
      ],
    },
    {
      id: 2,
      title: "PayGo — Smart Solar Energy Platform",
      description:
        "A smart prepaid energy metering and billing platform that connects energy consumers, payment processing, and connected metering hardware for improved energy management.",
      category: "fullstack",
      tags: [
        "Next.js",
        "React",
        "PostgreSQL",
        "Node.js",
        "Paystack",
        "IoT",
      ],
      image: "/projects/paygo.webp",
      github: "https://github.com/Telzeez/PayGo_Frontend",
      live: "https://pay-go-frontend.vercel.app/",
      featured: true,
      year: "2026",
      highlights: [
        "Smart Meter Integration",
        "Prepaid Energy Billing",
        "Payment Integration",
        "Real-Time Monitoring",
        "Energy Management",
      ],
    },
    {
      id: 3,
      title: "Advertava — Full-Stack Web Platform",
      description:
        "A full-stack web application built with Next.js and NestJS, featuring Auth0 authentication and documented backend APIs using Swagger.",
      category: "fullstack",
      tags: [
        "Next.js",
        "NestJS",
        "TypeScript",
        "Auth0",
        "Swagger",
        "REST API",
      ],
      image: "/projects/advertava.webp",
      github: "",
      live: "https://advertava.com",
      featured: true,
      year: "2026",
      highlights: [
        "Full-Stack Development",
        "Auth0 Authentication",
        "API Documentation",
        "Backend Architecture",
        "Next.js Frontend",
      ],
    },
    {
      id: 4,
      title: "E-Commerce Platform",
      description:
        "An online shopping platform featuring product discovery, shopping cart functionality, payment integration, and administrative management.",
      category: "fullstack",
      tags: [
        "React",
        "Node.js",
        "MongoDB",
        "Stripe",
      ],
      image: "/projects/ecommerce.webp",
      github: "https://github.com/Telzeez/portfolio",
      live: "https://husniyyah-luxe-design.vercel.app/",
      featured: true,
      year: "2025",
      highlights: [
        "Shopping Cart",
        "Payment Integration",
        "Product Management",
        "Admin Dashboard",
      ],
    },
    {
      id: 5,
      title: "BlogIt — Learning Resource Platform",
      description:
        "A community-driven platform where learners can share useful resources, tools, and materials that helped them develop new skills.",
      category: "fullstack",
      tags: [
        "React",
        "Express.js",
        "MongoDB",
        "REST API",
        "JWT",
      ],
      image: "/projects/blogit.webp",
      github: "https://github.com/Telzeez/blogit",
      live: "https://blogitformejoor.vercel.app/",
      featured: true,
      year: "2026",
      highlights: [
        "User Authentication",
        "Resource Sharing",
        "REST API",
        "Database Integration",
      ],
    },
    {
      id: 6,
      title: "Social Media Analytics Dashboard",
      description:
        "An analytics dashboard for tracking social media performance, exploring engagement metrics, and generating data-driven reports.",
      category: "fullstack",
      tags: [
        "React",
        "Express",
        "PostgreSQL",
        "D3.js",
      ],
      image: "/projects/dashboard.jpg",
      github: "https://github.com/Telzeez/social-dashboard",
      live: "https://dashboard-demo.com",
      featured: false,
      year: "2026",
      highlights: [
        "Data Visualization",
        "Performance Analytics",
        "Interactive Charts",
        "Report Generation",
      ],
    },
    {
      id: 7,
      title: "Audira — Landing Page",
      description:
        "A modern, responsive landing page designed to communicate a product's value through clean layouts, engaging visuals, and smooth interactions.",
      category: "frontend",
      tags: [
        "React",
        "Tailwind CSS",
        "Vite",
      ],
      image: "/projects/audira.webp",
      github: "https://github.com/Telzeez/audira_landing_page",
      live: "https://audira-landing-page.vercel.app/",
      featured: true,
      year: "2026",
      highlights: [
        "Responsive Design",
        "Modern UI",
        "Smooth Interactions",
        "Performance Optimization",
      ],
    },
    {
      id: 8,
      title: "Personal Portfolio Website",
      description:
        "A personal developer portfolio showcasing projects, technical skills, and experience through a responsive interface and interactive animations.",
      category: "frontend",
      tags: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP",
      ],
      image: "/projects/portfolio.webp",
      github: "https://github.com/Telzeez/portfolio",
      live: "https://portfolio-abdlazeez-s-projects.vercel.app/",
      featured: false,
      year: "2025",
      highlights: [
        "Interactive Animations",
        "Dark Mode",
        "Responsive Layout",
        "Project Showcase",
      ],
    },
    {
      id: 9,
      title: "Task Management Application",
      description:
        "A task management interface designed to help users organize projects, manage tasks, and coordinate work through an interactive workflow.",
      category: "frontend",
      tags: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Drag and Drop",
      ],
      image: "/projects/taskapp.jpg",
      github: "https://github.com/Telzeez/task-app",
      live: "https://taskapp-demo.com",
      featured: false,
      year: "2025",
      highlights: [
        "Drag-and-Drop Interface",
        "Task Organization",
        "Project Management",
        "Interactive UI",
      ],
    },
    {
      id: 10,
      title: "AI Content Generator",
      description:
        "An AI-powered content creation application designed to help users generate written content and explore automated creative workflows.",
      category: "ai",
      tags: [
        "Python",
        "FastAPI",
        "React",
        "OpenAI",
      ],
      image: "/projects/ai-tool.jpg",
      github: "https://github.com/username/ai-generator",
      live: "https://ai-demo.com",
      featured: false,
      year: "2026",
      highlights: [
        "AI Integration",
        "Automated Content Generation",
        "API Integration",
      ],
    },
    {
      id: 11,
      title: "Weather Dashboard",
      description:
        "A weather application presenting current conditions and forecasts through location-based data and an interactive dashboard.",
      category: "frontend",
      tags: [
        "Next.js",
        "Weather API",
        "Chart.js",
        "Geolocation",
      ],
      image: "/projects/weather.jpg",
      github: "https://github.com/Telzeez/weather-app",
      live: "https://weather-demo.com",
      featured: false,
      year: "2025",
      highlights: [
        "Weather API Integration",
        "Location-Based Forecasts",
        "Data Visualization",
      ],
    },
  ];



const filters = [
  { id: "all", label: "All Projects", count: projects.length },
  {
    id: "featured",
    label: "Featured",
    count: projects.filter((p) => p.featured).length,
  },
  {
    id: "frontend",
    label: "Frontend",
    count: projects.filter((p) => p.category === "frontend").length,
  },
  {
    id: "fullstack",
    label: "FullStack",
    count: projects.filter((p) => p.category === "fullstack").length,
  },
  {
    id: "ai",
    label: "AI/ML",
    count: projects.filter((p) => p.category === "ai").length,
  },
];

  let filteredProjects = projects;

  if (activeFilter === "featured") {
    filteredProjects = projects.filter((p) => p.featured);
  } else if (activeFilter !== "all") {
    filteredProjects = projects.filter((p) => p.category === activeFilter);
  }

  // Initial number of projects to show (mobile friendly)
  const initialCount = 3;
  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, initialCount);

  return (
    <section id="projects" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
            <Code className="h-4 w-4" />
            <span className="text-sm font-medium">Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A showcase of my recent work, highlighting technical challenges and
            creative solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-12 animate-fade-up delay-100">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                  : "border-border bg-background text-foreground hover:border-primary/50 hover:bg-secondary"
              }`}
            >
              <Filter className="h-3 w-3" />
              <span className="font-medium">{filter.label}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  activeFilter === filter.id
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {filter.count}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visibleProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group glass-panel rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/10 animate-fade-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image */}
              <div className="relative h-40 md:h-48 overflow-hidden bg-linear-to-br from-primary/10 to-primary/5">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center origin-center group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Code className="h-12 w-12 text-primary/30 mx-auto mb-2" />
                      <div className="text-primary/50 font-bold">
                        {project.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Project Preview
                      </div>
                    </div>
                  </div>
                )}
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
                      <Star className="h-3 w-3 text-primary" />
                      <span className="text-xs font-bold text-primary">
                        Featured
                      </span>
                    </div>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm border border-border">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs font-medium text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4 md:p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg md:text-xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6 line-clamp-2 md:line-clamp-none">
                  {project.description}
                </p>

                {/* Highlights - hidden on mobile to reduce height */}
                <div className="hidden md:block mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Key Features</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 md:gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-secondary flex items-center justify-center gap-2 group/btn"
                  >
                    <Github className="h-4 w-4" />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary flex items-center justify-center gap-2 group/btn"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More / Show Less Button */}
        {filteredProjects.length > initialCount && (
          <div className="text-center mt-10 animate-fade-up">
            <button
              onClick={() => setShowAll(!showAll)}
              className="btn-secondary flex items-center gap-2 mx-auto"
            >
              <Eye className="h-4 w-4" />
              {showAll ? "Show Less" : "See More Projects"}
            </button>
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 animate-fade-up">
            <div className="glass-container p-12 rounded-2xl max-w-md mx-auto">
              <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">No projects found</h3>
              <p className="text-muted-foreground mb-6">
                Try selecting a different filter to see more projects
              </p>
              <button
                onClick={() => setActiveFilter("all")}
                className="btn-primary"
              >
                Show All Projects
              </button>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-20 animate-fade-up delay-500">
          <div className="inline-flex flex-col md:flex-row items-center gap-6 glass-container p-8 rounded-2xl max-w-3xl mx-auto">
            <div className="text-left">
              <div className="flex items-center gap-3 mb-3">
                <Users className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-bold">Want to Collaborate?</h3>
              </div>
              <p className="text-muted-foreground">
                Have an idea for a project? Let's work together to bring it to
                life with modern technologies and best practices.
              </p>
            </div>
            <a href="#contact" className="btn-primary whitespace-nowrap">
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;