import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github, Briefcase, ArrowRight } from "lucide-react";
import {
  ReactLogo,
  NextJsLogo,
  TailwindLogo,
  NodeJsLogo,
  ExpressLogo,
  MongoDBLogo,
  TypeScriptLogo,
} from "./icons/TechLogos";

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    title: "HealthSync Hospital",
    role: "Full-Stack Hospital Management System",
    description: [
      "Designed JWT-secured, role-based dashboards for Admin, Doctor, Patient, and Receptionist using middleware and route guards",
      "Implemented appointment scheduling with reschedule, cancel, and completion flows, reducing double bookings",
      "Integrated Stripe Checkout for appointments and packages with automated payment records and downloadable receipts",
      "Built admin analytics dashboards aggregating revenue by doctor, appointment, and package with per-user payment summaries",
      "Developed blood bank and donor management modules with inventory tracking and donation history",
      "Implemented medicine e-commerce and subscription flows with Cloudinary image uploads",
    ],
    technologies: [
      { name: "Next.js", logo: NextJsLogo },
      { name: "TypeScript", logo: TypeScriptLogo },
      { name: "Tailwind CSS", logo: TailwindLogo },
      { name: "Node.js", logo: NodeJsLogo },
      { name: "Express.js", logo: ExpressLogo },
      { name: "MongoDB", logo: MongoDBLogo },
    ],
    githubFrontend: "https://github.com/sakibpro2003/HealthSyncHospitalFrontend",
    githubBackend: "https://github.com/sakibpro2003/HealthSyncHospitalBackend",
    live: "https://health-sync-hospital-frontend.vercel.app/",
  },
  {
    title: "BeautyMart",
    role: "Full-Stack Beauty & Health E-Commerce Platform",
    description: [
      "Built features like sorting, pagination, wishlist, and side-by-side comparison to help users pick products quickly",
      "Implemented cart with quantity changes, Stripe payment integration, and automatic inventory decrement",
      "Developed customer reviews with moderation and sentiment summary",
      "Created promo codes with start-end dates and usage limits, feedback tickets with admin replies",
      "Built customer area for orders, cart, wishlist and admin console for product CRUD and analytics",
    ],
    technologies: [
      { name: "React.js", logo: ReactLogo },
      { name: "TypeScript", logo: TypeScriptLogo },
      { name: "Tailwind CSS", logo: TailwindLogo },
      { name: "Node.js", logo: NodeJsLogo },
      { name: "Express.js", logo: ExpressLogo },
      { name: "MongoDB", logo: MongoDBLogo },
    ],
    githubFrontend: "https://github.com/sakibpro2003/BeautyMartClient",
    githubBackend: "https://github.com/sakibpro2003/BeautyMartServer",
    live: "https://beauty-mart-client.vercel.app/",
  },
];

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".experience-header",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      headerTl
        .fromTo(
          ".experience-badge",
          { opacity: 0, y: 30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(2)" },
        )
        .fromTo(
          ".experience-title",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.3",
        )
        .fromTo(
          ".experience-subtitle",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4",
        );

      // Experience cards with 3D reveal
      gsap.fromTo(
        ".experience-card",
        {
          opacity: 0,
          y: 100,
          rotateY: -15,
          transformPerspective: 1000,
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".experience-grid",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );

      // Briefcase icon animation
      gsap.fromTo(
        ".experience-icon",
        { scale: 0, rotate: -180 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.8,
          stagger: 0.3,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: ".experience-grid",
            start: "top 75%",
            toggleActions: "play none none none",
          },
        },
      );

      // Tech logos stagger
      gsap.fromTo(
        ".tech-logo",
        { opacity: 0, scale: 0, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: ".experience-grid",
            start: "top 70%",
            toggleActions: "play none none none",
          },
        },
      );

      // Description items reveal
      gsap.fromTo(
        ".desc-item",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".experience-grid",
            start: "top 65%",
            toggleActions: "play none none none",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 relative bg-dots"
    >
      {/* Background accents */}
      <div className="absolute left-0 top-1/3 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-1/3 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="experience-header text-center mb-16">
          <span className="experience-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
            Project Experience
          </span>
          <h2 className="experience-title text-3xl md:text-4xl font-bold mb-4 opacity-0">
            Featured
            <span className="gradient-text"> Work</span>
          </h2>
          <p className="experience-subtitle text-muted-foreground max-w-2xl mx-auto text-lg opacity-0">
            Scalable, production-ready applications I've built with modern
            technologies and best practices.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="experience-grid space-y-8 max-w-5xl mx-auto">
          {experienceData.map((project, index) => (
            <div
              key={project.title}
              className="experience-card glass-card p-8 rounded-2xl opacity-0"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6">
                <div className="experience-icon w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shadow-lg shadow-primary/20 flex-shrink-0">
                  <Briefcase size={28} className="text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">
                        {project.title}
                      </h3>
                      <p className="text-primary font-medium">{project.role}</p>
                    </div>
                    <div className="flex gap-4">
                      <motion.a
                        href={project.githubFrontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card p-3 rounded-xl flex flex-col items-center gap-1"
                        aria-label="View frontend GitHub"
                        title="Frontend repo"
                      >
                        <Github size={20} />
                        <span className="text-[10px] font-semibold text-muted-foreground leading-none">
                          Frontend
                        </span>
                      </motion.a>
                      <motion.a
                        href={project.githubBackend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card p-3 rounded-xl flex flex-col items-center gap-1"
                        aria-label="View backend GitHub"
                        title="Backend repo"
                      >
                        <Github size={20} />
                        <span className="text-[10px] font-semibold text-muted-foreground leading-none">
                          Backend
                        </span>
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card p-3 rounded-xl flex flex-col items-center gap-1"
                        aria-label="View Live"
                      >
                        <ExternalLink size={20} />
                        <span className="text-[10px] font-semibold text-muted-foreground leading-none">
                          Live Link
                        </span>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <ul className="space-y-3">
                  {project.description.map((item, i) => (
                    <li
                      key={i}
                      className="desc-item flex items-start gap-3 text-muted-foreground opacity-0"
                    >
                      <ArrowRight
                        size={16}
                        className="text-primary mt-1 flex-shrink-0"
                      />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="tech-logo flex items-center gap-2 glass-card px-4 py-2 rounded-xl opacity-0"
                  >
                    <tech.logo className="w-5 h-5" />
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
