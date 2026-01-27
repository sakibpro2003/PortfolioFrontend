import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Resume = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.resume-header',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      headerTl
        .fromTo(
          '.resume-badge',
          { opacity: 0, y: 30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }
        )
        .fromTo(
          '.resume-title',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.resume-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );

      gsap.fromTo(
        '.resume-card',
        { opacity: 0, y: 80, rotateX: -10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.resume-card',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '.resume-pill',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.resume-card',
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="resume" ref={sectionRef} className="py-24 relative">
      {/* Background accents */}
      <div className="absolute left-0 top-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="resume-header text-center mb-16">
          <span className="resume-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
            Resume
          </span>
          <h2 className="resume-title text-3xl md:text-4xl font-bold mb-4 opacity-0">
            Career
            <span className="gradient-text"> Snapshot</span>
          </h2>
          <p className="resume-subtitle text-muted-foreground max-w-2xl mx-auto text-lg opacity-0">
            Full-Stack Developer specializing in the MERN stack with proven results, including
            automating workflows to improve efficiency by 40%. Open to remote and international opportunities.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="resume-card glass-card p-8 md:p-10 rounded-2xl opacity-0">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-primary/20">
                  <FileText size={24} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Resume Highlights</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                    MERN Stack developer with hands-on experience in TypeScript, Next.js, and MongoDB.
                    Building scalable, responsive web applications and secure REST APIs with JWT authentication.
                  </p>
                </div>
              </div>

              <motion.a
                href="https://drive.google.com/file/d/1_s6Zp0kFN52WYaCGEMPnC6pEQQvWgqn4/view?usp=drive_link"
                download
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="magnetic-btn gradient-bg px-6 py-3 rounded-xl text-primary-foreground font-semibold shadow-lg shadow-primary/25 inline-flex items-center justify-center gap-2"
              >
                Resume <Download size={18} />
              </motion.a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                'MERN Stack',
                'TypeScript',
                'Next.js',
                'JWT Auth',
                'MongoDB & Mongoose',
                'Stripe Payments',
              ].map((item) => (
                <span
                  key={item}
                  className="resume-pill glass-card px-4 py-2 rounded-full text-xs font-medium text-muted-foreground opacity-0 inline-flex items-center gap-2"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
