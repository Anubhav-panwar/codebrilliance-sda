import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../data/siteData';
import { ContactSection } from '../components/ContactSection';

interface ContactPageProps {
  prefilledService: string;
  prefilledNote: string;
}

export function ContactPage({
  prefilledService,
  prefilledNote,
}: ContactPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  return (
    <div className="w-full">
      <ContactSection
        prefilledService={prefilledService}
        prefilledNote={prefilledNote}
      />

      {/* Full-Width FAQ Section */}
      <section className="w-full bg-[#F7F5F0] py-14 px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#52525B] mb-2">
            02 / FAQ
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Common Questions Before Starting
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {FAQS.map((faq, idx) => {
            const open = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="rounded-xl border border-[#111113]/10 bg-white p-5"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base font-medium text-[#111113] sm:text-lg">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#264BFF] transition-transform duration-200 ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm leading-relaxed text-[#52525B]">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
