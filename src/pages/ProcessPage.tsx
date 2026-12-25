import { useState } from 'react';
import { ArrowUpRight, Check, FileCode2, GitBranch, Rocket, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROCESS_STEPS, type PagePath } from '../data/siteData';

interface ProcessPageProps {
  onNavigate: (path: PagePath) => void;
}

const QUALITY_GATES = [
  {
    icon: FileCode2,
    title: 'Typed Code & Peer Review',
    detail: 'Every pull request passes automated TypeScript checks, linting, and senior code review before merge.',
  },
  {
    icon: GitBranch,
    title: 'Continuous Staging Environment',
    detail: 'You inspect real features on a dedicated staging URL every single week—never waiting months for a reveal.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Performance Audit',
    detail: 'RBAC verification, input sanitization, dependency vulnerability checks, and Core Web Vitals profiling.',
  },
  {
    icon: Rocket,
    title: 'Zero-Downtime Handover',
    detail: 'Automated CI/CD pipelines, monitoring alerts, database backups, and complete technical runbooks.',
  },
];

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const currentStep = PROCESS_STEPS[selectedIdx];

  return (
    <div className="w-full bg-[#F7F5F0]">
      {/* Top Banner */}
      <section className="w-full bg-[#111113] py-14 px-5 sm:px-10 lg:px-14 xl:px-20 text-[#F7F5F0] border-b border-white/10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-mono text-xs text-[#8FA8FF] mb-2">
              01 / How We Deliver
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Our 7-Stage Development{' '}
              <span className="font-serif-editorial text-[#8FA8FF] text-[1.06em]">
                Process.
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              A transparent, milestone-driven engineering workflow built to
              eliminate guesswork from first discovery workshop to production
              maintenance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#264BFF] px-5 py-3 text-sm font-medium text-white hover:bg-[#1D3FE0] transition-colors"
          >
            <span>Plan Your Roadmap</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Action-Triggered Horizontal Pipeline Stepper */}
      <section className="w-full py-14 px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 mb-8">
          {PROCESS_STEPS.map((step, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`relative text-left rounded-xl border p-4 transition-colors ${
                  active
                    ? 'border-[#111113] text-white'
                    : 'border-[#111113]/10 bg-white text-[#111113] hover:border-[#111113]/35'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="process-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#111113]"
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-xs ${
                        active ? 'text-[#8FA8FF]' : 'text-[#264BFF]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        active ? 'text-[#A1A1AA]' : 'text-[#71717A]'
                      }`}
                    >
                      {step.cadence}
                    </span>
                  </div>
                  <div className="font-display text-sm font-medium leading-snug">
                    {step.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#111113]/10 bg-white p-7 sm:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs text-[#264BFF] mb-3">
                  Phase {currentStep.number} of 07 · {currentStep.cadence}
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#111113] sm:text-4xl">
                  {currentStep.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#52525B]">
                  {currentStep.summary}
                </p>

                <div className="mt-7">
                  <div className="flex justify-between font-mono text-xs text-[#52525B] mb-2">
                    <span>Pipeline Progress</span>
                    <span>{Math.round(((selectedIdx + 1) / PROCESS_STEPS.length) * 100)}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE6]">
                    <motion.div
                      className="h-full rounded-full bg-[#264BFF]"
                      initial={false}
                      animate={{
                        width: `${((selectedIdx + 1) / PROCESS_STEPS.length) * 100}%`,
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#111113]/10 bg-[#F7F5F0] p-6">
                <div className="font-mono text-xs text-[#264BFF] mb-4">
                  Concrete Artifacts Delivered
                </div>
                <ul className="space-y-2.5">
                  {currentStep.outputs.map((out) => (
                    <li
                      key={out}
                      className="flex items-center gap-3 rounded-lg border border-[#111113]/8 bg-white px-4 py-3 text-sm font-medium text-[#111113]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#264BFF]" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Quality Gates */}
      <section className="w-full bg-white py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-[#111113]/10">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#52525B] mb-1.5">
            02 / Engineering Quality Gates
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            What Happens Inside Every Weekly Sprint
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111113]/10">
          {QUALITY_GATES.map((gate) => {
            const Icon = gate.icon;
            return (
              <div
                key={gate.title}
                className="border-r border-b border-[#111113]/10 p-6 sm:p-7"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#111113] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-medium text-[#111113]">
                  {gate.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  {gate.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
