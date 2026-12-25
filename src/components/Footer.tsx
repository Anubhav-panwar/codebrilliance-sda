import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, type PagePath } from '../data/siteData';
import { Logo } from './Logo';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onNavigate: (path: PagePath) => void;
}

export function Footer({ onOpenLegal, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#111113] text-[#F7F5F0] border-t border-white/10">
      {/* Menu-Free Studio Statement & Direct Contact */}
      <div className="w-full px-5 sm:px-10 lg:px-14 xl:px-20 py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
              aria-label="CodeBrilliance Home"
            >
              <Logo inverted size="lg" />
            </a>

            <h2 className="max-w-2xl font-display text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] leading-[1.1]">
              Crafting digital products with{' '}
              <span className="font-serif-editorial text-[#8FA8FF]">
                engineering rigor
              </span>{' '}
              and clarity.
            </h2>

            <p className="max-w-lg text-sm leading-relaxed text-[#A1A1AA]">
              Independent software development studio serving founders and
              growing organizations across {SITE_CONFIG.regions}.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end justify-between space-y-4">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-display text-xl font-medium text-white hover:text-[#8FA8FF] transition-colors sm:text-2xl"
            >
              {SITE_CONFIG.email}
            </a>
            <div className="font-mono text-xs text-[#A1A1AA]">
              {SITE_CONFIG.phoneDisplay}
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#264BFF] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D3FE0]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Bar */}
      <div className="w-full border-t border-white/10 px-5 sm:px-10 lg:px-14 xl:px-20 py-5">
        <div className="flex flex-col gap-4 text-xs text-[#71717A] md:flex-row md:items-center md:justify-between">
          <span>
            © {year} {SITE_CONFIG.companyName}. {SITE_CONFIG.tagline}
          </span>

          <div className="flex flex-wrap items-center gap-5 text-[#A1A1AA]">
            {SITE_CONFIG.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#8FA8FF] transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
