import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ReactLogo, 
  NextJsLogo, 
  TailwindLogo, 
  NodeJsLogo, 
  ExpressLogo, 
  MongoDBLogo, 
  TypeScriptLogo,
  JavaScriptLogo,
  ReduxLogo,
  GitLogo,
  FirebaseLogo,
  PostmanLogo,
  FigmaLogo,
  VercelLogo
} from './icons/TechLogos';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    name: 'React.js',
    Logo: ReactLogo,
    level: 95,
    description: 'Building interactive UIs with hooks, context, and modern patterns.',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    name: 'Next.js',
    Logo: NextJsLogo,
    level: 90,
    description: 'Server-side rendering, API routes, and optimized performance.',
    color: 'from-gray-700 to-gray-900',
  },
  {
    name: 'TypeScript',
    Logo: TypeScriptLogo,
    level: 90,
    description: 'Type-safe development for better code quality and maintainability.',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    name: 'Node.js',
    Logo: NodeJsLogo,
    level: 88,
    description: 'Building scalable backend services and REST APIs.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    name: 'Express.js',
    Logo: ExpressLogo,
    level: 88,
    description: 'Creating robust server applications with MVC architecture.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    name: 'MongoDB',
    Logo: MongoDBLogo,
    level: 85,
    description: 'Database design, Mongoose ODM, and query optimization.',
    color: 'from-green-500 to-green-700',
  },
  {
    name: 'Tailwind CSS',
    Logo: TailwindLogo,
    level: 95,
    description: 'Utility-first styling for rapid, responsive development.',
    color: 'from-teal-400 to-cyan-500',
  },
  {
    name: 'JavaScript',
    Logo: JavaScriptLogo,
    level: 92,
    description: 'ES6+, async programming, and DOM manipulation.',
    color: 'from-yellow-400 to-yellow-500',
  },
];

const additionalSkills = [
  { name: 'Redux', Logo: ReduxLogo },
  { name: 'Firebase', Logo: FirebaseLogo },
  { name: 'Git', Logo: GitLogo },
  { name: 'Postman', Logo: PostmanLogo },
  { name: 'Figma', Logo: FigmaLogo },
  { name: 'Vercel', Logo: VercelLogo },
  { name: 'REST APIs', Logo: null },
  { name: 'JWT Auth', Logo: null },
  { name: 'Mongoose', Logo: null },
  { name: 'shadcn/ui', Logo: null },
  { name: 'DaisyUI', Logo: null },
];

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.skills-header',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      headerTl
        .fromTo('.skills-badge',
          { opacity: 0, y: 30, scale: 0.8, rotate: -5 },
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2)' }
        )
        .fromTo('.skills-title',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo('.skills-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );

      // Skill cards with 3D flip effect
      gsap.fromTo('.skill-card',
        { 
          opacity: 0, 
          y: 80,
          rotateY: -30,
          transformPerspective: 1000,
          transformOrigin: 'center center'
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 0.8,
          stagger: {
            each: 0.1,
            from: 'start'
          },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Skill icons pop animation
      gsap.fromTo('.skill-icon',
        { scale: 0, rotate: -180 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Progress bars with wave effect
      const progressBars = document.querySelectorAll('.progress-fill');
      progressBars.forEach((bar, index) => {
        const width = bar.getAttribute('data-width');
        gsap.fromTo(bar,
          { width: '0%', opacity: 0 },
          {
            width: width + '%',
            opacity: 1,
            duration: 1.5,
            delay: 0.3 + index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.skills-grid',
              start: 'top 70%',
              toggleActions: 'play none none none',
            }
          }
        );
      });

      // Additional skills tags cascade
      gsap.fromTo('.extra-skill',
        { opacity: 0, scale: 0, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: {
            each: 0.08,
            from: 'random'
          },
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: '.extra-skills',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Hover tilt effect for cards
      const cards = document.querySelectorAll('.skill-card');
      cards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = (card as HTMLElement).getBoundingClientRect();
          const x = (e as MouseEvent).clientX - rect.left;
          const y = (e as MouseEvent).clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / 10;
          const rotateY = (centerX - x) / 10;

          gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            transformPerspective: 1000,
            duration: 0.3,
            ease: 'power2.out'
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
          });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative bg-dots">
      {/* Background accents */}
      <div className="absolute left-0 top-1/3 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-1/3 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="skills-header text-center mb-16">
          <span className="skills-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
            Technical Skills
          </span>
          <h2 className="skills-title text-3xl md:text-4xl font-bold mb-4 opacity-0">
            Technologies I
            <span className="gradient-text"> Work With</span>
          </h2>
          <p className="skills-subtitle text-muted-foreground max-w-2xl mx-auto text-lg opacity-0">
            Proficient in a range of modern technologies for building 
            complete, production-ready MERN stack applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-card glass-card-hover p-6 group opacity-0"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="skill-icon w-14 h-14 rounded-xl glass-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <skill.Logo className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{skill.name}</h3>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4">{skill.description}</p>

              {/* Progress bar */}
              <div className="h-2 bg-secondary rounded-full overflow-hidden relative">
                <div 
                  className={`progress-fill h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  data-width={skill.level}
                  style={{ width: '0%' }}
                />
                {/* Shimmer effect */}
                <div className="absolute inset-0 shimmer opacity-50" />
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 rounded-2xl gradient-border" />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="extra-skills mt-12 text-center">
          <p className="text-muted-foreground mb-4">Also experienced with:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((tech) => (
              <span
                key={tech.name}
                className="extra-skill glass-card px-4 py-2 text-sm font-medium cursor-default hover:scale-105 transition-transform opacity-0 flex items-center gap-2"
              >
                {tech.Logo && <tech.Logo className="w-4 h-4" />}
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
