import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Lock, Shield } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { isAdminSessionValid, setAdminSession } from "@/lib/adminAuth";

const apiBase = import.meta.env.VITE_API_URL || "";

const AdminLogin = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAdminSessionValid()) {
      navigate("/admin");
    }
  }, [navigate, isAdminSessionValid]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".admin-login-badge",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4 },
      )
        .fromTo(
          ".admin-login-title",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.2",
        )
        .fromTo(
          ".admin-login-card",
          { opacity: 0, y: 30, rotateX: -6 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.7 },
          "-=0.3",
        );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${apiBase}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "Login failed");
      }

      const payload = await response.json();
      setAdminSession(payload.token, payload.expiresAt);

      toast({
        title: "Welcome back",
        description: "Admin access granted.",
      });

      navigate("/admin");
    } catch (error) {
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "Unable to sign in.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-hero-gradient dark:bg-hero-gradient-dark relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl">
          <div className="text-center mb-10">
            <span className="admin-login-badge glass-card px-4 py-2 text-sm font-medium text-muted-foreground inline-block mb-4 opacity-0">
              Admin Access
            </span>
            <h1 className="admin-login-title text-3xl md:text-5xl font-bold opacity-0">
              Secure <span className="gradient-text">Login</span>
            </h1>
            <p className="text-muted-foreground mt-3">
              Enter your admin credentials to continue.
            </p>
          </div>

          <div className="admin-login-card glass-card p-8 md:p-10 rounded-2xl opacity-0">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-primary/20">
                <Shield size={22} className="text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Admin Login</h2>
                <p className="text-sm text-muted-foreground">Authorized users only.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="admin-username">Username</Label>
                <Input
                  id="admin-username"
                  autoComplete="username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Enter your admin username"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="admin-password">Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full gradient-bg text-primary-foreground hover:opacity-90"
                disabled={isSubmitting}
              >
                <Lock size={16} />
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            <div className="mt-6 flex justify-between text-sm text-muted-foreground">
              <motion.a
                href="/"
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                Back to home
              </motion.a>
              <span>Need access? Contact the owner.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
