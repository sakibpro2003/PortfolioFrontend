import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Download, Facebook, Github, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import profileImage from '@/assets/profile-placeholder.png';
import { ReactLogo, NextJsLogo, NodeJsLogo, ExpressLogo, MongoDBLogo, TailwindLogo } from './icons/TechLogos';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Master timeline for hero
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Welcome badge animation
      tl.fromTo(
        '.welcome-badge',
        { opacity: 0, y: 30, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8 }
      );

      // Split text animation for title - animate each word
      const titleWords = titleRef.current?.querySelectorAll('.title-word');
      if (titleWords) {
        tl.fromTo(
          titleWords,
          { opacity: 0, y: 80, rotateX: -90 },
          { 
            opacity: 1, 
            y: 0, 
            rotateX: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power4.out'
          },
          '-=0.4'
        );
      }

      // Gradient text shimmer effect
      tl.fromTo(
        '.gradient-word',
        { backgroundSize: '200% 100%', backgroundPosition: '100% 0' },
        { backgroundPosition: '0% 0', duration: 1.5, ease: 'power2.inOut' },
        '-=0.8'
      );

      // Subtitle with letter stagger
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.6'
      );

      // Image container with bounce
      tl.fromTo(
        imageContainerRef.current,
        { opacity: 0, scale: 0.5, rotate: -10 },
        { 
          opacity: 1, 
          scale: 1, 
          rotate: 0,
          duration: 1.2,
          ease: 'elastic.out(1, 0.5)'
        },
        '-=1'
      );

      // CTA buttons stagger
      tl.fromTo(
        '.cta-button',
        { opacity: 0, y: 30, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(2)'
        },
        '-=0.6'
      );

      // Social links bounce in
      tl.fromTo(
        '.social-link',
        { opacity: 0, y: 20, scale: 0 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(3)'
        },
        '-=0.4'
      );

      // Floating badges with delay
      tl.fromTo(
        '.floating-badge',
        { opacity: 0, scale: 0, rotate: -180 },
        { 
          opacity: 1, 
          scale: 1, 
          rotate: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(2)'
        },
        '-=0.5'
      );

      // Continuous floating animation for image
      gsap.to(imageContainerRef.current, {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Floating badges continuous animation
      gsap.to('.floating-badge', {
        y: -8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.3
      });

      // Parallax effect on scroll
      gsap.to('.hero-content', {
        y: -100,
        opacity: 0.3,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        }
      });

      // Background orbs parallax
      gsap.to('.orb-1', {
        y: -200,
        x: 50,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        }
      });

      gsap.to('.orb-2', {
        y: -150,
        x: -80,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      // Magnetic effect for buttons
      const buttons = document.querySelectorAll('.magnetic-btn');
      buttons.forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = (btn as HTMLElement).getBoundingClientRect();
          const x = (e as MouseEvent).clientX - rect.left - rect.width / 2;
          const y = (e as MouseEvent).clientY - rect.top - rect.height / 2;
          gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: 'power2.out'
          });
        });
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
          });
        });
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background gradient orbs */}
      <div className="orb-1 absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="orb-2 absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="container mx-auto px-6 relative z-10 hero-content">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="welcome-badge inline-flex flex-wrap items-center gap-3 mb-6 opacity-0">
              <div className="relative flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-primary/30 blur-sm animate-pulse" />
                {/* <span className="relative block w-2.5 h-2.5 rounded-full bg-primary" /> */}
              </div>
              
              <span className="glass-card px-3 py-1.5 text-xs font-semibold text-foreground/80 border border-green-500/30 shadow-lg shadow-green-500/10 inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                Available now
              </span>
            </div>

            <h1
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight perspective-1000"
            >
              <span className="title-word inline-block">
                Hi,{" "}
                <span
                  aria-hidden="true"
                  className="inline-block origin-[70%_70%] animate-wave"
                >
                  {'\u{1F44B}'}
                </span>
              </span>{' '}
              <br />
              {/* <span className="title-word inline-block"></span>{' '} */}
              <span className="title-word inline-block">I'm</span>{' '}
              <span className="title-word inline-block gradient-text gradient-text-animate">
                Sakib Prodhan
              </span>
              <br />
              <span className="title-word gradient-word inline-block gradient-text">Full-Stack</span>
              <br />
              <span className="title-word inline-block">Software Developer</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 opacity-0"
            >
              MERN Stack specialist crafting scalable web applications with{' '}
              <span className="text-foreground font-medium">React</span>,{' '}
              <span className="text-foreground font-medium">Next.js</span>,{' '}
              <span className="text-foreground font-medium">Node.js</span> &{' '}
              <span className="text-foreground font-medium">MongoDB</span>.
            </p>

            {/* CTA Buttons */}
            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#experience"
                className="cta-button magnetic-btn gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold shadow-lg shadow-primary/25 transition-shadow hover:shadow-xl hover:shadow-primary/30 opacity-0"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="cta-button magnetic-btn glass-card-hover px-8 py-4 rounded-xl font-semibold opacity-0"
              >
                Contact Me
              </a>
              <a
                href="https://drive.google.com/file/d/1_s6Zp0kFN52WYaCGEMPnC6pEQQvWgqn4/view" target='_blank'
                download
                className="cta-button magnetic-btn glass-card-hover px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-2 opacity-0"
              >
                Resume <Download size={18} />
              </a>
            </div>

            {/* Social Links */}
            <div
              ref={socialRef}
              className="flex gap-4 mt-8 justify-center lg:justify-start"
            >
              <div className="flex flex-col items-center lg:items-start gap-3">
                <p className="text-sm font-semibold tracking-wide text-muted-foreground">
                  Connect With Me
                </p>
                <div className="flex gap-4">
                  {[
                    { icon: Mail, href: 'mailto:sakibprodhan2003@gmail.com', label: 'Email' },
                    { icon: Facebook, href: 'https://www.facebook.com/sakibprodhan2003', label: 'Facebook' },
                    { icon: Instagram, href: 'https://www.instagram.com/sakibprodhan_00', label: 'Instagram' },
                    { icon: MessageCircle, href: 'https://wa.me/8801763237864', label: 'WhatsApp' },
                    { icon: Github, href: 'https://github.com/sakibpro2003', label: 'GitHub' },
                    { icon: Linkedin, href: 'https://www.linkedin.com/in/sakibprodhan00/', label: 'LinkedIn' },
                  ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.label !== 'Email' ? '_blank' : undefined}
                  rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="social-link glass-card p-3 rounded-xl text-muted-foreground hover:text-foreground transition-colors opacity-0"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div ref={imageContainerRef} className="flex-shrink-0 opacity-0">
            <div className="relative" ref={badgesRef}>
              {/* Glow effect */}
              <div className="absolute inset-0 gradient-bg rounded-full blur-2xl opacity-30 animate-pulse-glow" />
              
              {/* Rotating ring */}
              <div className="absolute -inset-4 rounded-full border-2 border-dashed border-primary/20 animate-spin" style={{ animationDuration: '20s' }} />
              
              {/* Image container with glass effect */}
              <div className="relative glass-card p-2 rounded-full">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden gradient-border">
                  <img
                    src={profileImage}
                    alt="MD Sakib Prodhan - Full-Stack Software Engineer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating badges with real logos */}
              <div className="floating-badge absolute -top-4 -right-4 glass-card px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 opacity-0">
                <ReactLogo className="w-5 h-5" />
                <span className="text-sm font-medium">React</span>
              </div>
              
              <div className="floating-badge absolute -bottom-4 -left-4 glass-card px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 opacity-0">
                <NodeJsLogo className="w-5 h-5" />
                <span className="text-sm font-medium">Node.js</span>
              </div>

              <div className="floating-badge absolute top-1/2 -right-12 glass-card px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 opacity-0">
                <NextJsLogo className="w-4 h-4" />
                <span className="text-xs font-medium">Next.js</span>
              </div>

              <div className="floating-badge absolute top-1/4 -left-12 glass-card px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 opacity-0">
                <ExpressLogo className="w-4 h-4" />
                <span className="text-xs font-medium">Express</span>
              </div>

              <div className="floating-badge absolute bottom-1/4 -right-8 glass-card px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 opacity-0">
                <MongoDBLogo className="w-4 h-4" />
                <span className="text-xs font-medium">MongoDB</span>
              </div>

              <div className="floating-badge absolute -bottom-8 left-1/4 glass-card px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 opacity-0">
                <TailwindLogo className="w-4 h-4" />
                <span className="text-xs font-medium">Tailwind</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="glass-card p-3 rounded-full block"
          >
            <ArrowDown size={20} className="text-muted-foreground" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
