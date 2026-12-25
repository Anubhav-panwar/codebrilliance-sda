import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteData';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [type, onClose]);

  return (
    <AnimatePresence>
      {type && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] flex items-center justify-center bg-[#111113]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#F7F5F0] p-7 text-[#111113] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal dialog"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#111113]/15 bg-white text-[#111113] hover:bg-[#111113] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs text-[#264BFF] mb-2">
              {SITE_CONFIG.companyName} · Governance
            </p>
            <h2 className="font-display text-2xl font-semibold mb-4">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h2>

            {type === 'privacy' ? (
              <div className="space-y-3 text-sm leading-relaxed text-[#52525B]">
                <p>
                  {SITE_CONFIG.companyName} respects your privacy. Information submitted
                  through our project enquiry forms—including your name, business email,
                  and project brief—is used solely to evaluate and respond to your request.
                </p>
                <p>
                  We never sell or rent client contact data to third parties. To request
                  access, correction, or deletion of your submission records, contact us
                  at <span className="font-semibold text-[#111113]">{SITE_CONFIG.email}</span>.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm leading-relaxed text-[#52525B]">
                <p>
                  All software engagements with {SITE_CONFIG.companyName} are governed by
                  an agreed Statement of Work (SoW) and Master Services Agreement covering
                  deliverables, milestone schedules, confidentiality, and full intellectual
                  property assignment upon completion.
                </p>
                <p>
                  Case studies displayed on this website showcase technical architectures
                  and product engineering capabilities across our core verticals.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
