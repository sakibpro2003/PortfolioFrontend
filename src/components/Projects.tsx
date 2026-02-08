import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubFrontend: string;
  githubBackend: string;
  live: string;
};

const projects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce solution with real-time inventory, payment processing, and admin dashboard.',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=600&h=400&fit=crop',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
    githubFrontend: '#',
    githubBackend: '#',
    live: '#',
  },
  {
    title: 'Project Management App',
    description:
      'Collaborative project management tool with real-time updates, task tracking, and team features.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    tags: ['React', 'Express.js', 'PostgreSQL', 'Socket.io'],
    githubFrontend: '#',
    githubBackend: '#',
    live: '#',
  },
  {
    title: 'AI Content Generator',
    description:
      'AI-powered content creation platform with natural language processing and smart templates.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    tags: ['Next.js', 'OpenAI', 'Tailwind', 'Prisma'],
    githubFrontend: '#',
    githubBackend: '#',
    live: '#',
  },
  {
    title: 'Analytics Dashboard',
    description:
      'Real-time analytics dashboard with interactive charts, custom reports, and data visualization.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    tags: ['React', 'D3.js', 'Node.js', 'Redis'],
    githubFrontend: '#',
    githubBackend: '#',
    live: '#',
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.projects-header',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      headerTl
        .fromTo('.projects-badge',
          { opacity: 0, y: 30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }
        )
        .fromTo('.projects-title',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo('.projects-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );

      // Project cards with staggered reveal
      gsap.fromTo('.project-card',
        { 
          opacity: 0, 
          y: 100,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: {
            each: 0.2,
            from: 'start'
          },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Project images reveal with clip-path
      gsap.fromTo('.project-image-container',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1,
          stagger: 0.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Tags cascade animation
      gsap.fromTo('.project-tag',
        { opacity: 0, x: -20, scale: 0.8 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.4,
          stagger: {
            each: 0.05,
            from: 'start'
          },
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 70%',
            toggleActions: 'play none none none',
          }
        }
      );

      // View more button
      gsap.fromTo('.view-more-btn',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.view-more-btn',
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Hover effects for project cards
      const cards = document.querySelectorAll('.project-card');
      cards.forEach((card) => {
        const image = card.querySelector('.project-image');
        const overlay = card.querySelector('.project-overlay');
        const content = card.querySelector('.project-content');

        card.addEventListener('mouseenter', () => {
          gsap.to(image, {
            scale: 1.1,
            duration: 0.6,
            ease: 'power2.out'
          });
          gsap.to(overlay, {
            opacity: 1,
            duration: 0.3
          });
          gsap.to(card, {
            y: -10,
            duration: 0.4,
            ease: 'power2.out'
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(image, {
            scale: 1,
            duration: 0.6,
            ease: 'power2.out'
          });
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.3
          });
          gsap.to(card, {
            y: 0,
            duration: 0.4,
            ease: 'power2.out'
          });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="projects-header text-center mb-16">
          <span className="projects-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
            My Work
          </span>
          <h2 className="projects-title text-3xl md:text-4xl font-bold mb-4 opacity-0">
            Featured
            <span className="gradient-text"> Projects</span>
          </h2>
          <p className="projects-subtitle text-muted-foreground max-w-2xl mx-auto text-lg opacity-0">
            Here are some of my recent projects that showcase my skills and expertise 
            in building modern web applications.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="project-card glass-card overflow-hidden group opacity-0"
            >
              {/* Project Image */}
              <div className="project-image-container relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                
                {/* Overlay buttons */}
                <div className="project-overlay absolute top-4 right-4 flex gap-2 opacity-0">
                  <motion.a
                    href={project.githubFrontend}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass-card p-2 rounded-lg backdrop-blur-xl flex flex-col items-center gap-1"
                    aria-label="View frontend GitHub"
                    title="Frontend repo"
                  >
                    <Github size={18} />
                    <span className="text-[10px] font-semibold text-muted-foreground leading-none">
                      Frontend
                    </span>
                  </motion.a>
                  <motion.a
                    href={project.githubBackend}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass-card p-2 rounded-lg backdrop-blur-xl flex flex-col items-center gap-1"
                    aria-label="View backend GitHub"
                    title="Backend repo"
                  >
                    <Github size={18} />
                    <span className="text-[10px] font-semibold text-muted-foreground leading-none">
                      Backend
                    </span>
                  </motion.a>
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass-card p-2 rounded-lg backdrop-blur-xl flex flex-col items-center gap-1"
                    aria-label="View Live"
                  >
                    <ExternalLink size={18} />
                    <span className="text-[10px] font-semibold text-muted-foreground leading-none">
                      Live Link
                    </span>
                  </motion.a>
                </div>
              </div>

              {/* Project Content */}
              <div className="project-content p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="project-tag px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubFrontend}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View frontend GitHub repository"
                    >
                      <Github size={16} />
                      Frontend
                    </a>
                    <a
                      href={project.githubBackend}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View backend GitHub repository"
                    >
                      <Github size={16} />
                      Backend
                    </a>
                  </div>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all whitespace-nowrap"
                    aria-label="View live project"
                  >
                    Live <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="view-more-btn glass-card-hover inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold opacity-0"
          >
            View All Projects <ArrowRight size={18} />
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
