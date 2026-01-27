import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, ArrowUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer reveal animation
      gsap.fromTo('.footer-content',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Logo animation
      gsap.fromTo('.footer-logo',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Social icons stagger
      gsap.fromTo('.footer-social',
        { opacity: 0, y: 10, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );

    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative py-12 border-t border-border/50">
      {/* Glass background */}
      <div className="absolute inset-0 glass-card rounded-none border-0" style={{ borderRadius: 0 }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="footer-content flex flex-col md:flex-row items-center justify-between gap-6 opacity-0">
          {/* Logo & Copyright */}
          <div className="footer-logo text-center md:text-left opacity-0">
            <motion.a
              href="#home"
              className="text-xl font-bold gradient-text inline-block mb-2"
              whileHover={{ scale: 1.05 }}
            >
              Sakib Prodhan
            </motion.a>
            <p className="text-sm text-muted-foreground">
              © {currentYear} MD Sakib Prodhan. All rights reserved.
            </p>
          </div>

          {/* Made with love */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Made by Sakib Prodhan
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: 'https://github.com/sakibpro2003', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/sakibprodhan00/', label: 'LinkedIn' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="footer-social p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors opacity-0"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}

            <div className="w-px h-6 bg-border mx-2" />

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="footer-social glass-card p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors opacity-0"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
