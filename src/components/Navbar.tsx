import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG, type PagePath } from '../data/siteData';
import { Logo } from './Logo';

interface NavbarProps {
  currentPath: PagePath;
  onNavigate: (path: PagePath) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const go = (e: React.MouseEvent, path: PagePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const isActive = (path: PagePath) => {
    if (path === '/work') {
      return currentPath === '/work' || currentPath.startsWith('/work/');
    }
    return currentPath === path;
  };

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 w-full transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#111113]/10 bg-white/95 backdrop-blur-xl'
            : 'border-b border-[#111113]/8 bg-[#F7F5F0]/92 backdrop-blur-md'
        }`}
      >
        <div className="flex h-[70px] w-full items-center justify-between gap-6 px-5 sm:px-10 lg:px-14 xl:px-20">
          {/* Left: Brand */}
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            aria-label="CodeBrilliance Home"
            className="shrink-0"
          >
            <Logo />
          </a>

          {/* Center: Complete Top-Level Navigation */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.path);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => go(e, link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-150 ${
                    active
                      ? 'text-[#111113]'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#264BFF]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Contact CTA & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className={`hidden sm:inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13.5px] font-medium transition-all duration-150 active:scale-[0.98] ${
                currentPath === '/contact'
                  ? 'bg-[#264BFF] text-white'
                  : 'bg-[#111113] text-[#F7F5F0] hover:bg-[#264BFF] hover:text-white'
              }`}
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111113]/15 bg-white text-[#111113] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#111113] px-6 py-6 text-[#F7F5F0]"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <Logo inverted />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#F7F5F0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              className="flex flex-col divide-y divide-white/10 py-4 overflow-y-auto"
              aria-label="Mobile navigation links"
            >
              {[...NAV_LINKS, { label: 'Contact', path: '/contact' as PagePath }].map((link, idx) => {
                const active = isActive(link.path);
                return (
                  <motion.a
                    key={link.path}
                    href={link.path}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.025 * idx }}
                    onClick={(e) => go(e, link.path)}
                    className={`flex items-center justify-between py-3.5 font-display text-2xl font-medium transition-colors ${
                      active ? 'text-[#8FA8FF]' : 'text-[#F7F5F0] hover:text-[#8FA8FF]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-5 w-5 opacity-60" />
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#264BFF] px-6 py-3.5 text-sm font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="font-mono text-xs text-[#A1A1AA]">
                {SITE_CONFIG.email} · {SITE_CONFIG.regions}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
