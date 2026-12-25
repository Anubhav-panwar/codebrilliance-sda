import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Cpu, Database, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type PagePath,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';

interface WorkPageProps {
  onSelectProject: (proj: ProjectItem) => void;
  onNavigate: (path: PagePath) => void;
}

const PORTFOLIO_CAPABILITIES = [
  {
    icon: Code2,
    title: 'Frontend & Design Systems',
    detail: 'Accessible React, Next.js & TypeScript interfaces tuned for sub-second Core Web Vitals.',
  },
  {
    icon: Database,
    title: 'Relational Data & APIs',
    detail: 'Normalized MySQL & PostgreSQL schemas with strict authorization, audit logs & webhooks.',
  },
  {
    icon: Cpu,
    title: 'AI & Real-Time Pipelines',
    detail: 'Streaming LLM evaluations, WebSocket telemetry, and automated background queues.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Production Ops',
    detail: 'Zero-downtime CI/CD deployments, RBAC enforcement, and automated backup drills.',
  },
];

export function WorkPage({ onSelectProject, onNavigate }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  return (
    <div className="w-full bg-[#111113] text-[#F7F5F0]">
      {/* Editorial Portfolio Header */}
      <section className="w-full pt-12 pb-10 px-5 sm:px-10 lg:px-14 xl:px-20 border-b border-white/10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-mono text-xs text-[#8FA8FF] mb-2">
              01 / Portfolio &amp; Case Studies
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.035em] leading-[1.04] sm:text-5xl">
              Selected Work.{' '}
              <span className="font-serif-editorial text-[#8FA8FF] text-[1.06em]">
                Real Outcomes.
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              Every case study documents the business problem, architectural
              decisions, sprint milestones, and production systems we shipped
              across real estate, commerce, AI, mobility, and enterprise ops.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#264BFF]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Showcase Grid With Full-Bleed Real Photography */}
      <section className="w-full py-12 px-5 sm:px-10 lg:px-14 xl:px-20">
        <motion.div layout className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#1A1B1F] transition-colors hover:border-[#264BFF]"
              >
                <div
                  className={`grid items-stretch lg:grid-cols-12 ${
                    idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="lg:col-span-7 relative h-[280px] sm:h-[380px] lg:h-[460px] overflow-hidden bg-[#111113]">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111113]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/90">
                      <span>{project.clientType}</span>
                      <span className="rounded-md bg-[#111113]/80 px-2.5 py-1 backdrop-blur-sm border border-white/15">
                        {project.region}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#A1A1AA] mb-3">
                        <span>{project.number}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8FA8FF]">{project.statusLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.duration}</span>
                      </div>

                      <h2 className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl leading-[1.1]">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                        {project.summary}
                      </p>

                      <div className="mt-4 space-y-1.5">
                        {project.keyFeatures.slice(0, 3).map((feat) => (
                          <div key={feat} className="flex items-start gap-2 text-xs text-[#A1A1AA]">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8FA8FF]" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                        {project.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-display text-xl font-semibold text-white">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-[#A1A1AA] leading-tight mt-0.5">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 space-y-4 pt-5 border-t border-white/10">
                      <div className="font-mono text-xs text-[#71717A]">
                        {project.technologies.join(' · ')}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-[#8FA8FF] transition-colors">
                          <span>Open Full Case Study</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                        <span className="font-mono text-xs text-[#71717A]">
                          {project.categories[0]}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Architectural Standards */}
      <section className="w-full border-t border-white/10 bg-[#1A1B1F] py-14 px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="mb-8 max-w-2xl">
          <div className="font-mono text-xs text-[#8FA8FF] mb-2">
            02 / Engineering Depth
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl text-white">
            Architectural Standards Across Every Delivery
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          {PORTFOLIO_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="border-r border-b border-white/10 p-6 sm:p-7"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#264BFF]/20 text-[#8FA8FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-medium text-white">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {cap.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#111113] p-8 sm:p-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">
              Planning a custom web, mobile, or AI platform?
            </h2>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">
              Share your product goals and we&apos;ll map out architecture, milestones, and budget options.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#264BFF] px-6 py-3 text-sm font-medium text-white hover:bg-[#1D3FE0] transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
