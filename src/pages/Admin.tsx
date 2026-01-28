import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Shield, Lock, Settings, RefreshCcw, LogOut } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import {
  clearAdminSession,
  getAdminAuthHeaders,
  isAdminSessionValid,
} from '@/lib/adminAuth';

const Admin = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Array<{
    id: string;
    name: string;
    email: string;
    message: string;
    createdAt: string;
  }>>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const apiBase = import.meta.env.VITE_API_URL || '';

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

  const loadMessages = useCallback(async () => {
    if (!isAdminSessionValid()) {
      navigate('/admin/login');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch(`${apiBase}/api/admin/messages?limit=200`, {
        headers: {
          'Content-Type': 'application/json',
          ...getAdminAuthHeaders(),
        },
      });

      if (response.status === 401) {
        clearAdminSession();
        navigate('/admin/login');
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to load messages.');
      }

      const payload = await response.json();
      setMessages(Array.isArray(payload.messages) ? payload.messages : []);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load messages.';
      setErrorMessage(message);
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }, [apiBase, navigate, toast, isAdminSessionValid]);

  useEffect(() => {
    if (!isAdminSessionValid()) {
      navigate('/admin/login');
      return;
    }
    loadMessages();
  }, [isAdminSessionValid, loadMessages, navigate]);

  const handleLogout = async () => {
    try {
      await fetch(`${apiBase}/api/admin/logout`, {
        method: 'POST',
        headers: getAdminAuthHeaders(),
      });
    } catch (error) {
      // Ignore logout failure; clear session locally.
    } finally {
      clearAdminSession();
      navigate('/admin/login');
    }
  };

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
                <h2 className="text-xl font-semibold mb-2">Admin Dashboard</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Review recent contact messages and manage admin access.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="border-border/60"
                  onClick={loadMessages}
                  disabled={isLoading}
                >
                  <RefreshCcw size={14} />
                  {isLoading ? 'Refreshing...' : 'Refresh'}
                </Button>
                <Button type="button" variant="outline" onClick={handleLogout}>
                  <LogOut size={14} />
                  Logout
                </Button>
              </div>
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

            <div className="mt-8 glass-card p-4 md:p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">Recent Messages</h3>
                  <p className="text-sm text-muted-foreground">
                    {messages.length} message{messages.length === 1 ? '' : 's'} loaded
                  </p>
                </div>
                <motion.a
                  href="/"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Back to Home
                </motion.a>
              </div>

              {errorMessage ? (
                <div className="text-sm text-destructive">{errorMessage}</div>
              ) : null}

              <div className="mt-4">
                {isLoading ? (
                  <div className="text-sm text-muted-foreground">Loading messages...</div>
                ) : messages.length === 0 ? (
                  <div className="text-sm text-muted-foreground">No messages yet.</div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[140px]">Name</TableHead>
                        <TableHead className="min-w-[180px]">Email</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead className="min-w-[160px]">Received</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {messages.map((message) => (
                        <TableRow key={message.id}>
                          <TableCell className="font-medium">{message.name}</TableCell>
                          <TableCell>{message.email}</TableCell>
                          <TableCell className="max-w-[360px] text-muted-foreground">
                            {message.message}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(message.createdAt).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
