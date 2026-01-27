import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Lightbulb, Rocket, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code following best practices and MVC architecture.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Turning complex challenges into elegant, efficient solutions with proven results.',
  },
  {
    icon: Rocket,
    title: 'Fast Delivery',
    description: 'Building and shipping production-ready applications on schedule.',
  },
  {
    icon: Users,
    title: 'Team Player',
    description: 'Collaborating effectively with cross-functional teams and continuous learning.',
  },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header animation
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.about-header',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      headerTl
        .fromTo('.about-badge', 
          { opacity: 0, y: 30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }
        )
        .fromTo('.about-title',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo('.about-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );

      // Journey card animation with 3D effect
      gsap.fromTo('.journey-card',
        { opacity: 0, x: -100, rotateY: -15 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.journey-card',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Stats counter animation
      const statElements = document.querySelectorAll('.stat-value');
      statElements.forEach((stat, index) => {
        const target = stat.getAttribute('data-value');
        const isPercentage = target?.includes('%');
        const numValue = parseInt(target?.replace(/\D/g, '') || '0');
        
        gsap.fromTo(stat.parentElement,
          { opacity: 0, y: 50, scale: 0.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: index * 0.15,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            }
          }
        );

        // Counter animation
        gsap.fromTo(stat,
          { innerText: 0 },
          {
            innerText: numValue,
            duration: 2,
            delay: 0.5 + index * 0.15,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
            onUpdate: function() {
              const current = Math.round(gsap.getProperty(stat, 'innerText') as number);
              stat.textContent = isPercentage ? `${current}%` : `${current}+`;
            }
          }
        );
      });

      // Highlight cards staggered animation with hover setup
      gsap.fromTo('.highlight-card',
        { opacity: 0, y: 60, rotateX: -10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.highlights-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Icon bounce animation on scroll
      gsap.fromTo('.highlight-icon',
        { scale: 0, rotate: -180 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.highlights-grid',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="about-header text-center mb-16">
          <span className="about-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
            About Me
          </span>
          <h2 className="about-title text-3xl md:text-4xl font-bold mb-4 opacity-0">
            Passionate About Building
            <span className="gradient-text"> Great Products</span>
          </h2>
          <p className="about-subtitle text-muted-foreground max-w-2xl mx-auto text-lg opacity-0">
            Full-Stack Developer specializing in the MERN stack with hands-on experience 
            delivering scalable, responsive web applications.
          </p>
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <div className="journey-card glass-card text-justify p-8 opacity-0" style={{ perspective: '1000px' }}>
            <h3 className="text-2xl font-semibold mb-4">My Journey</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              I'm a Full-Stack Developer specializing in the MERN stack with hands-on experience 
              delivering 5+ scalable, responsive web applications. Skilled in frontend and backend 
              development, REST API design, JWT authentication, and modern UI frameworks.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Proficient in TypeScript, Next.js, and MongoDB with strong problem-solving abilities 
              and proven results—such as reducing manual order processing time by 40% through automation.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently pursuing a BSc in Computer Science at Bangladesh Army University of Science 
              and Technology, graduating in December 2025. Based in Bangladesh and open to remote 
              and international opportunities.
            </p>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-2 gap-6">
            {[
              { value: '5+', label: 'Projects Delivered', dataValue: '5' },
              { value: '40%', label: 'Efficiency Improved', dataValue: '40%' },
              { value: '2+', label: 'Years Learning', dataValue: '2' },
              { value: '100%', label: 'Commitment', dataValue: '100%' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="stat-card glass-card-hover p-6 text-center opacity-0"
              >
                <div 
                  className="stat-value text-3xl md:text-4xl font-bold gradient-text mb-2"
                  data-value={stat.dataValue}
                >
                  0
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="highlights-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -8, scale: 1.02 }}
              className="highlight-card text-justify glass-card-hover p-6 opacity-0"
            >
              <div className="highlight-icon w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
                <item.icon size={24} className="text-primary-foreground" />
              </div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
