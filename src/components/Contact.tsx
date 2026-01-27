import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, MapPin, Phone, Facebook, Instagram, MessageCircle, Github, Linkedin, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { toast } from '@/components/ui/sonner';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'sakibprodhan2003@gmail.com';

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      toast.error('Email service is not configured', {
        description: 'Please try again later or contact me directly.',
        icon: <AlertCircle size={20} className="text-red-400" />,
        className:
          'border border-red-500/20 bg-gradient-to-br from-background/80 to-red-500/10 backdrop-blur-xl shadow-xl shadow-red-500/10',
      });
      return;
    }

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email: contactEmail,
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      setStatus('success');
      toast.success('Message sent successfully', {
        description: 'Thanks for reaching out. I will reply soon.',
        icon: <CheckCircle2 size={20} className="text-emerald-400" />,
        className:
          'border border-primary/20 bg-gradient-to-br from-background/80 to-primary/10 backdrop-blur-xl shadow-xl shadow-primary/15',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
      toast.error('Failed to send message', {
        description: 'Please try again in a moment.',
        icon: <AlertCircle size={20} className="text-red-400" />,
        className:
          'border border-red-500/20 bg-gradient-to-br from-background/80 to-red-500/10 backdrop-blur-xl shadow-xl shadow-red-500/10',
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'sakibprodhan2003@gmail.com', href: 'mailto:sakibprodhan2003@gmail.com' },
    { icon: MapPin, label: 'Location', value: 'Bangladesh', href: '#' },
    { icon: Phone, label: 'Phone', value: '+8801763237864', href: 'tel:+8801763237864' },
  ];

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:sakibprodhan2003@gmail.com' },
    { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/sakibprodhan2003' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/sakibprodhan_00' },
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/8801763237864' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/sakibpro2003' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sakibprodhan00/' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.contact-header',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });

      headerTl
        .fromTo('.contact-badge',
          { opacity: 0, y: 30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }
        )
        .fromTo('.contact-title',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo('.contact-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        );

      // Form card animation
      gsap.fromTo('.contact-form-card',
        { opacity: 0, x: -80, rotateY: -10 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Form fields stagger animation
      gsap.fromTo('.form-field',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-form-card',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Info cards stagger
      gsap.fromTo('.info-card',
        { opacity: 0, x: 80, rotateY: 10 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Contact info items animation
      gsap.fromTo('.contact-item',
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Social icons bounce in
      gsap.fromTo('.social-icon',
        { opacity: 0, scale: 0, rotate: -180 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '.social-links',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Availability badge pulse animation
      gsap.fromTo('.availability-badge',
        { opacity: 0, y: 20, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: '.availability-badge',
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );

      // Form input focus animations
      const inputs = document.querySelectorAll('.form-input');
      inputs.forEach((input) => {
        input.addEventListener('focus', () => {
          gsap.to(input, {
            scale: 1.02,
            duration: 0.2,
            ease: 'power2.out'
          });
          gsap.to(input.parentElement, {
            y: -2,
            duration: 0.2,
            ease: 'power2.out'
          });
        });

        input.addEventListener('blur', () => {
          gsap.to(input, {
            scale: 1,
            duration: 0.2,
            ease: 'power2.out'
          });
          gsap.to(input.parentElement, {
            y: 0,
            duration: 0.2,
            ease: 'power2.out'
          });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="absolute left-1/4 top-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute right-1/4 bottom-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="contact-header text-center mb-16">
          <span className="contact-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
            Get In Touch
          </span>
          <h2 className="contact-title text-3xl md:text-4xl font-bold mb-4 opacity-0">
            Let's Work
            <span className="gradient-text"> Together</span>
          </h2>
          <p className="contact-subtitle text-muted-foreground max-w-2xl mx-auto text-lg opacity-0">
            Have a project in mind? I'd love to hear about it. Open to remote 
            and international opportunities.
          </p>
        </div>

        <div className="contact-grid grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="contact-form-card glass-card p-8 opacity-0" style={{ perspective: '1000px' }}>
            <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-field opacity-0">
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="form-field opacity-0">
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div className="form-field opacity-0">
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="form-input w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === 'sending'}
                className="form-field w-full gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold shadow-lg shadow-primary/25 flex items-center justify-center gap-2 transition-shadow hover:shadow-xl hover:shadow-primary/30 opacity-0 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'} <Send size={18} />
              </motion.button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div className="info-card contact-info glass-card p-8 opacity-0">
              <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    whileHover={{ x: 4 }}
                    className="contact-item flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors group opacity-0"
                  >
                    <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                      <item.icon size={20} className="text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="info-card social-links glass-card p-8 opacity-0">
              <h3 className="text-xl font-semibold mb-6">Connect With Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.label !== 'Email' ? '_blank' : undefined}
                    rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="social-icon w-12 h-12 rounded-xl glass-card-hover flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors opacity-0"
                    aria-label={social.label}
                  >
                    <social.icon size={22} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Badge */}
            <div className="availability-badge info-card glass-card p-6 flex items-center gap-4 opacity-0">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-500 animate-ping" />
              </div>
              <div>
                <p className="font-medium">Available for work</p>
                <p className="text-sm text-muted-foreground">
                  Open to remote & international opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
