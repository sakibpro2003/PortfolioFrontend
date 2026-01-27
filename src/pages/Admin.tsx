import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Shield, Lock, Settings } from 'lucide-react';

const Admin = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.admin-badge',
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6 }
      )
        .fromTo(
          '.admin-title',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.3'
        )
        .fromTo(
          '.admin-card',
          { opacity: 0, y: 60, rotateX: -8 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.8 },
          '-=0.3'
        )
        .fromTo(
          '.admin-pill',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
          '-=0.4'
        );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-hero-gradient dark:bg-hero-gradient-dark relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16">
        <div className="w-full max-w-3xl">
          <div className="text-center mb-10">
            <span className="admin-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
              Admin Only
            </span>
            <h1 className="admin-title text-3xl md:text-5xl font-bold opacity-0">
              Secure <span className="gradient-text">Control Room</span>
            </h1>
          </div>

          <div className="admin-card glass-card p-8 md:p-10 rounded-2xl opacity-0">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-primary/20">
                <Shield size={24} className="text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold mb-2">Admin Only Page</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  This area is reserved for authorized access. Add your admin tools, analytics,
                  and content management here.
                </p>
              </div>
              <motion.a
                href="/"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="gradient-bg px-5 py-3 rounded-xl text-primary-foreground font-semibold shadow-lg shadow-primary/25 inline-flex items-center gap-2"
              >
                Back to Home
              </motion.a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: Lock, label: 'Private Access' },
                { icon: Settings, label: 'Admin Tools' },
                { icon: Shield, label: 'Secure Area' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="admin-pill glass-card px-4 py-2 rounded-full text-xs font-medium text-muted-foreground opacity-0 inline-flex items-center gap-2"
                >
                  <item.icon size={14} className="text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
