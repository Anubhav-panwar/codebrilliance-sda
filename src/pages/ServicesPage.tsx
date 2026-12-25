import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Layers, Shield, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS, SERVICES, type PagePath, type ServiceItem } from '../data/siteData';
import { ServiceIllustration } from '../components/ServiceIllustration';

interface ServicesPageProps {
  onSelectService: (svc: ServiceItem) => void;
  onEnquireService: (serviceTitle: string) => void;
  onNavigate: (path: PagePath) => void;
}

const ENGAGEMENT_MODELS = [
  {
    icon: Layers,
    badge: 'Fixed Scope',
    title: 'Milestone-Based Delivery',
    desc: 'Ideal for marketing flagships, MVPs, and well-defined product launches with clear upfront deliverables, timeline, and budget.',
    bullets: ['Fixed milestone schedule', 'Weekly staging previews', 'Full QA & production launch'],
  },
  {
    icon: Sparkles,
    badge: 'Embedded Squad',
    title: 'Dedicated Product Team',
    desc: 'Senior full-stack engineers and product designers embedded directly into your Slack, Jira/Linear, and GitHub workflows.',
    bullets: ['Predictable monthly capacity', 'Direct daily standups', 'Scale up or down smoothly'],
  },
  {
    icon: Shield,
    badge: 'Technical Audit',
    title: 'Architecture & UX Rescue',
    desc: 'Deep-dive code, database, Core Web Vitals, and UX audit of an existing product followed by a prioritized modernization roadmap.',
    bullets: ['2-week engineering audit', 'Security & query profiling', 'Zero-downtime refactoring plan'],
  },
];

const SCOPE_OPTIONS = [
  {
    id: 'mvp',
    label: 'SaaS / Product MVP',
    timeline: '8–12 weeks',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    summary: 'Auth, multi-tenant data model, Stripe billing, core workflows & staging CI/CD.',
  },
  {
    id: 'web',
    label: 'Flagship Web Platform',
    timeline: '4–8 weeks',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Headless CMS'],
    summary: 'Custom design system, editorial CMS, technical SEO & sub-second Core Web Vitals.',
  },
  {
    id: 'mobile',
    label: 'iOS & Android App',
    timeline: '8–14 weeks',
    stack: ['React Native', 'TypeScript', 'Firebase', 'Node.js'],
    summary: 'Native-feel cross-platform app, push notifications, offline sync & store release.',
  },
  {
    id: 'ai',
    label: 'AI Workflow / Automation',
    timeline: '4–10 weeks',
    stack: ['Python', 'Node.js', 'PostgreSQL', 'AI APIs'],
    summary: 'Document extraction, semantic search, human review queues & cost guardrails.',
  },
];

export function ServicesPage({
  onSelectService,
  onEnquireService,
  onNavigate,
}: ServicesPageProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const [scopeIdx, setScopeIdx] = useState<number>(0);

  const activeService = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];
  const activeScope = SCOPE_OPTIONS[scopeIdx];

  return (
    <div className="w-full bg-[#F7F5F0]">
      {/* Page Header Band */}
      <section className="w-full bg-[#111113] py-14 text-[#F7F5F0] border-b border-white/10">
        <div className="w-full px-5 sm:px-10 lg:px-14 xl:px-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-mono text-xs text-[#8FA8FF] mb-3">
              01 / Services &amp; Capabilities
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              End-to-End Software Engineering{' '}
              <span className="font-serif-editorial text-[#8FA8FF] text-[1.06em]">
                Built for Scale.
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              Select any capability below to inspect deliverables, technical
              stack, typical timelines, and studio workspace previews.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#264BFF] px-5 py-3 text-sm font-medium text-white hover:bg-[#1D3FE0] transition-colors"
          >
            <span>Request Custom Scope</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Action-Triggered Service Selector */}
      <section className="w-full py-14 px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 divide-y divide-[#111113]/10 border-y border-[#111113]/10">
            {SERVICES.map((svc) => {
              const active = svc.id === selectedId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setSelectedId(svc.id)}
                  className={`relative w-full text-left py-4 px-4 transition-colors duration-150 ${
                    active ? 'bg-white' : 'hover:bg-white/65'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="service-select-bar"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#264BFF]"
                    />
                  )}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-mono text-xs mt-1 ${
                          active ? 'text-[#264BFF]' : 'text-[#71717A]'
                        }`}
                      >
                        {svc.number}
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-medium text-[#111113]">
                          {svc.title}
                        </h2>
                        <p className="mt-1 text-sm text-[#52525B]">{svc.shortDesc}</p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#52525B] mt-1">
                      {svc.typicalTimeline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-2xl border border-[#111113]/10 bg-white"
              >
                <div className="h-[270px] sm:h-[340px] p-3 pb-0">
                  <ServiceIllustration
                    id={activeService.id}
                    image={activeService.image}
                    title={activeService.title}
                    accent={activeService.accent}
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-[#264BFF]">
                      Service {activeService.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52525B]">
                      <Clock className="h-3.5 w-3.5 text-[#264BFF]" />
                      <span>{activeService.typicalTimeline}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#111113]">
                    {activeService.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {activeService.fullDesc}
                  </p>

                  <div className="mt-6 border-t border-[#111113]/10 pt-5">
                    <div className="font-mono text-xs text-[#52525B] mb-3">
                      Included Deliverables
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {activeService.deliverables.map((d) => (
                        <div key={d} className="flex items-start gap-2 text-xs text-[#111113]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#264BFF]" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onEnquireService(activeService.title)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#264BFF] transition-colors"
                    >
                      <span>Start With {activeService.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectService(activeService)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#111113]/15 px-5 py-2.5 text-xs font-semibold text-[#111113] hover:border-[#111113]/40 transition-colors"
                    >
                      <span>Full Spec Sheet</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Interactive Scope Planner */}
      <section className="w-full bg-white py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-[#111113]/10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs text-[#52525B] mb-2">
              02 / Scope Planner
            </div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Estimate Your Build Track &amp; Stack
            </h2>
          </div>
          <span className="font-mono text-xs text-[#71717A]">
            Select a product type to inspect recommended setup
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          {SCOPE_OPTIONS.map((opt, idx) => {
            const active = idx === scopeIdx;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScopeIdx(idx)}
                className={`relative rounded-xl border p-4 text-left transition-colors ${
                  active
                    ? 'border-[#111113] text-white'
                    : 'border-[#111113]/10 bg-[#F7F5F0] text-[#111113] hover:border-[#111113]/35'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="scope-option-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#111113]"
                  />
                )}
                <div className="relative z-10">
                  <div
                    className={`font-mono text-[11px] mb-1 ${
                      active ? 'text-[#8FA8FF]' : 'text-[#264BFF]'
                    }`}
                  >
                    {opt.timeline}
                  </div>
                  <div className="font-display text-base font-medium">
                    {opt.label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScope.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl border border-[#111113]/10 bg-[#F7F5F0] p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-2xl">
              <div className="font-mono text-xs text-[#264BFF] mb-1.5">
                Typical Timeline: {activeScope.timeline}
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#111113]">
                {activeScope.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                {activeScope.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeScope.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#111113]/10 bg-white px-3 py-1 font-mono text-xs text-[#111113]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onEnquireService(activeScope.label)}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#264BFF] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#1D3FE0] transition-colors"
            >
              <span>Scope This Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Engagement Models */}
      <section className="w-full bg-[#EFECE6] py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-[#111113]/10">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#52525B] mb-2">
            03 / Engagement Models
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Flexible Ways to Work Together
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model) => {
            const Icon = model.icon;
            return (
              <div
                key={model.title}
                className="flex flex-col justify-between rounded-2xl border border-[#111113]/10 bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#111113]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-[#264BFF]">
                      {model.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#111113]">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {model.desc}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-[#111113]/10 pt-5">
                  {model.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs font-medium text-[#111113]">
                      <Check className="h-3.5 w-3.5 text-[#264BFF]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Service FAQ */}
      <section className="w-full bg-white py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-[#111113]/10">
        <h2 className="font-display text-2xl font-semibold mb-6">
          Frequently Asked Questions
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {FAQS.slice(0, 3).map((faq) => (
            <div key={faq.q} className="rounded-xl border border-[#111113]/10 bg-[#F7F5F0] p-6">
              <h3 className="font-display text-base font-medium text-[#111113]">{faq.q}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
