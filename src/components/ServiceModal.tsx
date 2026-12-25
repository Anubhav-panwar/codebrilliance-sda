import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ServiceItem } from '../data/siteData';
import { ServiceIllustration } from './ServiceIllustration';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onEnquire }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111113]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={service.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#F7F5F0] p-6 text-[#111113] shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111113]/15 bg-white text-[#111113] hover:bg-[#111113] hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="font-mono text-xs text-[#264BFF]">
              Service {service.number} · Typical Timeline: {service.typicalTimeline}
            </span>
            <h2 className="mt-2 pr-12 font-display text-3xl font-semibold tracking-tight">
              {service.title}
            </h2>

            <div className="mt-5 h-56 sm:h-64">
              <ServiceIllustration
                id={service.id}
                image={service.image}
                title={service.title}
                accent={service.accent}
              />
            </div>

            <p className="mt-6 text-[15.5px] leading-relaxed text-[#52525B]">
              {service.fullDesc}
            </p>

            <div className="mt-6">
              <h3 className="font-display text-base font-semibold mb-3">
                Core Deliverables
              </h3>
              <ul className="space-y-2.5">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#111113]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#264BFF]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#111113]/10 pt-5">
              <div className="font-mono text-xs text-[#71717A] mb-2">Relevant Technologies</div>
              <p className="text-sm font-medium text-[#111113]">
                {service.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onEnquire(service.title)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#264BFF]"
              >
                <span>Discuss This Service</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-lg border border-[#111113]/15 bg-white px-6 py-3 text-sm font-medium text-[#111113] hover:border-[#111113]/40 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
