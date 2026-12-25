import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Image as ImageIcon,
  Monitor,
  Quote,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS, type PagePath, type ProjectItem } from '../data/siteData';
import { ProjectMockup } from '../components/ProjectMockups';

interface CaseStudyPageProps {
  project: ProjectItem;
  onNavigate: (path: PagePath) => void;
  onStartSimilar: (projectTitle: string) => void;
}

type ShowcaseView = 'gallery' | 'desktop' | 'mobile' | 'architecture';

export function CaseStudyPage({
  project,
  onNavigate,
  onStartSimilar,
}: CaseStudyPageProps) {
  const [activeView, setActiveView] = useState<ShowcaseView>('gallery');

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const viewTabs: { id: ShowcaseView; label: string; icon: typeof Monitor }[] = [
    { id: 'gallery', label: 'Project Photography', icon: ImageIcon },
    { id: 'desktop', label: 'Interactive UI', icon: Monitor },
    { id: 'mobile', label: 'Mobile Companion', icon: Smartphone },
    { id: 'architecture', label: 'System Architecture', icon: Cpu },
  ];

  return (
    <div className="w-full bg-[#F7F5F0] text-[#111113]">
      {/* Breadcrumb Bar */}
      <section className="w-full border-b border-[#111113]/10 bg-white px-5 sm:px-10 lg:px-14 xl:px-20 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono">
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-1.5 font-medium text-[#111113] hover:text-[#264BFF] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Case Studies</span>
            </button>
            <span className="text-[#111113]/25">/</span>
            <span className="text-[#264BFF]">
              {project.number} · {project.statusLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onStartSimilar(project.title)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#111113] px-4 py-2 text-xs font-medium text-white hover:bg-[#264BFF] transition-colors"
          >
            <span>Build Something Similar</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Case Study Hero */}
      <section className="w-full px-5 sm:px-10 lg:px-14 xl:px-20 pt-10 pb-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs text-[#264BFF] mb-3">
              {project.region} · {project.categories.join(' · ')}
            </div>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.035em] leading-[1.03] sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#52525B] sm:text-xl">
              {project.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-4 rounded-xl border border-[#111113]/10 bg-white p-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                Client Sector
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-[#111113]">
                {project.clientType}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                Delivery Window
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-[#264BFF]">
                {project.duration}
              </div>
            </div>
            <div className="col-span-2 border-t border-[#111113]/10 pt-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                Scope Delivered
              </div>
              <div className="mt-1 text-xs font-medium text-[#111113]">
                {project.role}
              </div>
            </div>
          </div>
        </div>

        {/* Outcome Metrics Strip */}
        <div className="mt-8 grid sm:grid-cols-3 border border-[#111113]/10 rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#111113]/10">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="p-6">
              <div className="font-display text-3xl font-semibold tracking-tight text-[#111113] sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#52525B]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Action-Triggered 4-Mode Interactive Showcase */}
      <section className="w-full px-5 sm:px-10 lg:px-14 xl:px-20 pb-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#111113]/10 bg-white p-1">
            {viewTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveView(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="case-view-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#111113]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[#71717A]">
            Switch tabs to inspect photography, UI &amp; architecture
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-2xl border border-[#111113]/10 bg-white"
          >
            {activeView === 'gallery' && (
              <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12 bg-[#111113]">
                <div className="lg:col-span-7 overflow-hidden rounded-xl h-[300px] sm:h-[420px] lg:h-[480px]">
                  <img
                    src={project.heroImage}
                    alt={`${project.title} primary visual`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-5 overflow-hidden rounded-xl h-[260px] sm:h-[420px] lg:h-[480px]">
                  <img
                    src={project.secondaryImage}
                    alt={`${project.title} engineering interface`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}

            {activeView === 'desktop' && (
              <div className="h-[360px] sm:h-[480px] lg:h-[520px] w-full">
                <ProjectMockup project={project} mode="hero" />
              </div>
            )}

            {activeView === 'mobile' && (
              <div className="grid gap-8 bg-[#EFECE6] p-8 sm:p-12 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 flex justify-center">
                  <ProjectMockup project={project} mode="mobile" />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <div className="font-mono text-xs text-[#264BFF]">
                    Mobile Companion
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-[#111113]">
                    Engineered for Fast Mobile Workflows
                  </h2>
                  <p className="text-base leading-relaxed text-[#52525B]">
                    {project.screenNotes[2]?.caption || project.summary}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.keyFeatures.slice(0, 4).map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 rounded-xl border border-[#111113]/10 bg-white p-4 text-sm text-[#111113]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#264BFF]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeView === 'architecture' && (
              <div className="bg-[#111113] p-8 sm:p-12 text-white">
                <div className="max-w-2xl mb-8">
                  <div className="font-mono text-xs text-[#8FA8FF] mb-2">
                    System Blueprint
                  </div>
                  <h2 className="font-display text-3xl font-semibold">
                    Three-Tier Engineering Architecture
                  </h2>
                </div>
                <div className="grid gap-5 md:grid-cols-3">
                  {project.architecture.map((tier, idx) => (
                    <div
                      key={tier.layer}
                      className="rounded-xl border border-white/10 bg-[#1A1B1F] p-6"
                    >
                      <div className="font-mono text-xs text-[#8FA8FF] mb-2">
                        Layer 0{idx + 1}
                      </div>
                      <h3 className="font-display text-xl font-medium text-white mb-2">
                        {tier.layer}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#A1A1AA]">
                        {tier.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4-Column Deep Narrative */}
      <section className="w-full border-y border-[#111113]/10 bg-white px-5 sm:px-10 lg:px-14 xl:px-20 py-14">
        <div className="grid gap-8 lg:grid-cols-4">
          <div>
            <h2 className="font-mono text-xs font-medium text-[#264BFF] mb-3">
              01 / Overview
            </h2>
            <p className="text-sm leading-relaxed text-[#52525B]">
              {project.overview}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs font-medium text-[#264BFF] mb-3">
              02 / Business Challenge
            </h2>
            <p className="text-sm leading-relaxed text-[#52525B]">
              {project.challenge}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs font-medium text-[#264BFF] mb-3">
              03 / Engineering Solution
            </h2>
            <p className="text-sm leading-relaxed text-[#52525B]">
              {project.solution}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs font-medium text-[#264BFF] mb-3">
              04 / Measurable Impact
            </h2>
            <p className="text-sm leading-relaxed text-[#52525B]">
              {project.impact}
            </p>
          </div>
        </div>
      </section>

      {/* Engineering Decisions & Sprint Milestones */}
      <section className="w-full px-5 sm:px-10 lg:px-14 xl:px-20 py-14 border-b border-[#111113]/10">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#52525B] mb-2">
            Technical Execution
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Key Engineering Decisions &amp; Delivery Milestones
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-10">
          {project.engineeringDecisions.map((dec, idx) => (
            <div
              key={dec.title}
              className="rounded-2xl border border-[#111113]/10 bg-white p-6"
            >
              <div className="font-mono text-xs text-[#264BFF] mb-2">
                Decision 0{idx + 1}
              </div>
              <h3 className="font-display text-lg font-medium text-[#111113]">
                {dec.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                {dec.rationale}
              </p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111113]/10 bg-white rounded-xl overflow-hidden">
          {project.sprintTimeline.map((item) => (
            <div
              key={item.phase}
              className="border-r border-b border-[#111113]/10 p-5"
            >
              <div className="flex items-center justify-between font-mono text-xs mb-2">
                <span className="text-[#111113] font-semibold">{item.phase}</span>
                <span className="text-[#264BFF]">{item.window}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#52525B]">
                {item.deliverable}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Capabilities, Stack & Stakeholder Outcome */}
      <section className="w-full px-5 sm:px-10 lg:px-14 xl:px-20 py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight mb-5">
                Core Capabilities Delivered
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.keyFeatures.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-3 rounded-xl border border-[#111113]/10 bg-white p-4"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#264BFF]" />
                    <span className="text-sm leading-relaxed text-[#111113]">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#111113] p-7 sm:p-8 text-white">
              <Quote className="h-6 w-6 text-[#8FA8FF] mb-4" />
              <blockquote className="font-display text-xl font-medium leading-snug sm:text-2xl">
                &ldquo;{project.stakeholderNote.quote}&rdquo;
              </blockquote>
              <div className="mt-4 font-mono text-xs text-[#A1A1AA]">
                {project.stakeholderNote.attribution}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#111113]/10 bg-white p-6">
              <h2 className="font-display text-lg font-medium mb-4">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#111113]/10 bg-[#F7F5F0] px-3.5 py-1.5 font-mono text-xs font-medium text-[#111113]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#111113]/10 bg-white p-6">
              <h2 className="font-display text-lg font-medium mb-4">
                Interface Architecture Breakdown
              </h2>
              <div className="space-y-3">
                {project.screenNotes.map((s, idx) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-[#111113]/8 bg-[#F7F5F0] p-4"
                  >
                    <div className="font-mono text-[11px] font-medium text-[#264BFF]">
                      0{idx + 1} · {s.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                      {s.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Case Study Navigation */}
      <section className="w-full border-t border-[#111113]/10 bg-white px-5 sm:px-10 lg:px-14 xl:px-20 py-10">
        <div className="grid gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigate(`/work/${prevProject.id}`)}
            className="group flex items-center justify-between rounded-xl border border-[#111113]/10 bg-[#F7F5F0] p-6 text-left transition-all hover:border-[#111113]/35 hover:bg-white"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52525B]">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                <span>Previous Case Study</span>
              </div>
              <div className="mt-1.5 font-display text-xl font-medium text-[#111113]">
                {prevProject.title}
              </div>
            </div>
            <span className="font-mono text-xs text-[#264BFF]">
              {prevProject.number}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/work/${nextProject.id}`)}
            className="group flex items-center justify-between rounded-xl border border-[#111113]/10 bg-[#111113] p-6 text-left text-white transition-all hover:bg-[#1A1B1F]"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8FA8FF]">
                <span>Next Case Study</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <div className="mt-1.5 font-display text-xl font-medium text-white">
                {nextProject.title}
              </div>
            </div>
            <span className="font-mono text-xs text-[#8FA8FF]">
              {nextProject.number}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
