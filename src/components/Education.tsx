import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar } from 'lucide-react';
import programmingHeroLogo from '@/assets/programing-hero.png';
import baustLogo from '@/assets/baust.png';

gsap.registerPlugin(ScrollTrigger);

const educationData = [
  {
    type: 'degree',
    title: 'Bachelor of Science in Computer Science',
    institution: 'Bangladesh Army University of Science and Technology, Saidpur',
    duration: 'March 2022 - December 2025',
    image: baustLogo,
    description: 'Pursuing comprehensive education in computer science fundamentals, algorithms, and software engineering.',
  },
  {
    type: 'certification',
    title: 'Full-Stack Development',
    institution: 'Programming Hero',
    duration: 'Oct 2024 - April 2025',
    image: programmingHeroLogo,
    description: 'Intensive full-stack web development bootcamp covering MERN stack, TypeScript, and modern development practices.',
  },
  {
    type: 'certification',
    title: 'Frontend Development',
    institution: 'Programming Hero',
    duration: 'Jan 2023 - July 2023',
    image: programmingHeroLogo,
    description: 'Comprehensive frontend development course covering React, JavaScript, and responsive web design.',
  },
];

const Education = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.education-header',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      headerTl
        .fromTo('.education-badge',
          { opacity: 0, y: 30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }
        )
        .fromTo('.education-title',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo('.education-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );

      // Education cards with staggered 3D reveal
      gsap.fromTo('.education-card',
        { 
          opacity: 0, 
          y: 100,
          rotateX: -20,
          transformPerspective: 1000,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.education-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Icon pop animation
      gsap.fromTo('.education-icon',
        { scale: 0, rotate: -180 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.education-grid',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Timeline line animation
      gsap.fromTo('.timeline-line',
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.education-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Hover tilt effect
      const cards = document.querySelectorAll('.education-card');
      cards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = (card as HTMLElement).getBoundingClientRect();
          const x = (e as MouseEvent).clientX - rect.left;
          const y = (e as MouseEvent).clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / 15;
          const rotateY = (centerX - x) / 15;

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
    <section id="education" ref={sectionRef} className="py-24 relative">
      {/* Background accents */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="education-header text-center mb-16">
          <span className="education-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
            Education & Certifications
          </span>
          <h2 className="education-title text-3xl md:text-4xl font-bold mb-4 opacity-0">
            Academic
            <span className="gradient-text"> Journey</span>
          </h2>
          <p className="education-subtitle text-muted-foreground max-w-2xl mx-auto text-lg opacity-0">
            My educational background and professional certifications that have shaped my skills as a developer.
          </p>
        </div>

        {/* Education Timeline Grid */}
        <div className="education-grid relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="timeline-line absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/30 -translate-x-1/2 hidden md:block" />

          <div className="space-y-8">
            {educationData.map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.02 }}
                className={`education-card relative opacity-0 ${
                  index % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12'
                } md:w-1/2`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute top-8 w-4 h-4 rounded-full gradient-bg shadow-lg shadow-primary/30 z-10"
                  style={{ 
                    left: index % 2 === 0 ? '-8px' : 'auto',
                    right: index % 2 === 1 ? '-8px' : 'auto'
                  }}
                />

                <div className="glass-card-hover p-6 rounded-2xl">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                  <div className="education-icon w-14 h-14 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 flex-shrink-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={`${item.institution} logo`}
                          className="w-full h-full object-contain scale-110 rounded-lg"
                        />
                      ) : item.icon ? (
                        <item.icon size={24} className="text-primary-foreground" />
                      ) : null}
                  </div>
                    <div className="flex-1">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${
                        item.type === 'degree' 
                          ? 'bg-primary/10 text-primary' 
                          : 'bg-accent/10 text-accent'
                      }`}>
                        {item.type === 'degree' ? 'Degree' : 'Certification'}
                      </span>
                      <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.institution}</p>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar size={14} />
                    <span>{item.duration}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
