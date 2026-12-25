import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ABOUT_CONTENT,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  SERVICES,
  SITE_CONFIG,
  WHY_CHOOSE_US,
  type PagePath,
  type ProjectCategory,
  type ProjectItem,
  type ServiceItem,
} from '../data/siteData';
import { ServiceIllustration } from '../components/ServiceIllustration';

interface HomePageProps {
  onNavigate: (path: PagePath) => void;
  onSelectService: (svc: ServiceItem) => void;
  onSelectProject: (proj: ProjectItem) => void;
}

const HERO_DISCIPLINES = [
  {
    code: '01',
    title: 'Web Platforms',
    detail: 'High-speed marketing flagships & editorial web applications.',
    targetServiceId: 'custom-websites',
  },
  {
    code: '02',
    title: 'Mobile Apps',
    detail: 'Cross-platform iOS & Android products with 60fps native feel.',
    targetServiceId: 'mobile-apps',
  },
  {
    code: '03',
    title: 'Custom SaaS',
    detail: 'Multi-tenant cloud software, billing, RBAC & partner APIs.',
    targetServiceId: 'custom-saas',
  },
  {
    code: '04',
    title: 'AI & Automation',
    detail: 'Practical LLM orchestration, semantic search & workflows.',
    targetServiceId: 'ai-automation',
  },
];

export function HomePage({
  onNavigate,
  onSelectService,
  onSelectProject,
}: HomePageProps) {
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState<number>(0);
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeProcessIdx, setActiveProcessIdx] = useState<number>(0);

  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0];

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS.slice(0, 4)
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  return (
    <div className="w-full">
      {/* 1. EXACT 100VH EDITORIAL HERO */}
      <section className="w-full bg-[#F7F5F0] lg:h-[calc(100dvh-70px)] min-h-[610px] flex flex-col justify-between py-6 lg:py-7">
        <div className="flex flex-1 min-h-0 flex-col w-full px-5 sm:px-10 lg:px-14 xl:px-20">
          {/* Headline & Action Split */}
          <div className="shrink-0 grid gap-5 lg:grid-cols-12 lg:items-end pb-5 border-b border-[#111113]/10">
            <div className="lg:col-span-8">
              <div className="font-mono text-[11px] text-[#52525B] mb-2">
                {SITE_CONFIG.companyName} — {SITE_CONFIG.regions}
              </div>
              <h1 className="font-display text-[clamp(2.45rem,4.6vw,4.65rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#111113] text-balance">
                We Build Digital Products{' '}
                <span className="font-serif-editorial text-[#264BFF] text-[1.06em]">
                  That Matter.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <p className="text-[14.5px] leading-relaxed text-[#52525B]">
                An independent engineering and design studio partnering with
                founders and enterprises to ship resilient websites, mobile
                apps, SaaS platforms, and AI systems.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-5 py-2.5 text-sm font-medium text-[#F7F5F0] transition-all duration-150 hover:bg-[#264BFF] hover:text-white active:scale-[0.98]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="/work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#111113]/15 bg-white px-5 py-2.5 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113]/40"
                >
                  <span>View Case Studies</span>
                </a>
              </div>
            </div>
          </div>

          {/* Flex-Fill Studio Showcase + Interactive Discipline Selector */}
          <div className="mt-5 flex-1 min-h-[260px] flex flex-col overflow-hidden rounded-2xl border border-[#111113]/12 bg-[#111113]">
            <div className="relative flex-1 min-h-[180px] w-full overflow-hidden">
              <img
                src={SITE_CONFIG.heroImage}
                alt="Senior software engineer working at modern studio workstation"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111113]/85 via-[#111113]/15 to-transparent" />

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-[10.5px] text-[#8FA8FF]">
                    {HERO_DISCIPLINES[activeDisciplineIdx].code} / Active Focus
                  </span>
                  <div className="mt-0.5 font-display text-lg font-medium text-white sm:text-xl">
                    {HERO_DISCIPLINES[activeDisciplineIdx].title} —{' '}
                    <span className="font-normal text-[#D4D4D8]">
                      {HERO_DISCIPLINES[activeDisciplineIdx].detail}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-[#264BFF] hover:text-white"
                >
                  <span>Explore Capability</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="shrink-0 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 border-t border-white/10 bg-[#111113]">
              {HERO_DISCIPLINES.map((item, idx) => {
                const active = idx === activeDisciplineIdx;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setActiveDisciplineIdx(idx);
                      setActiveServiceId(item.targetServiceId);
                    }}
                    className={`relative px-5 py-3.5 text-left transition-colors ${
                      active ? 'bg-[#1A1B1F]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-discipline-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute top-0 left-0 right-0 h-[2px] bg-[#264BFF]"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] text-[#8FA8FF]">
                        {item.code}
                      </span>
                      <span className="font-mono text-[10px] text-[#71717A]">
                        {active ? 'Active' : 'Select'}
                      </span>
                    </div>
                    <div className="mt-0.5 font-display text-sm font-medium text-white">
                      {item.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES & SERVICES */}
      <section className="w-full bg-white py-16 border-t border-[#111113]/10">
        <div className="w-full px-5 sm:px-10 lg:px-14 xl:px-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="max-w-3xl">
              <div className="font-mono text-xs text-[#52525B] mb-2">
                01 / Capabilities
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] leading-[1.06] sm:text-4xl">
                Everything Required to Take Products{' '}
                <span className="font-serif-editorial text-[#264BFF] text-[1.06em]">
                  From Concept to Scale.
                </span>
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="cb-link-line inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#111113]"
            >
              <span>All services &amp; scope planner</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 divide-y divide-[#111113]/10 border-y border-[#111113]/10">
              {SERVICES.map((svc) => {
                const isActive = svc.id === activeServiceId;
                return (
                  <div
                    key={svc.id}
                    onClick={() => setActiveServiceId(svc.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveServiceId(svc.id);
                      }
                    }}
                    className={`relative cursor-pointer py-4 px-4 transition-colors duration-150 ${
                      isActive ? 'bg-[#F7F5F0]' : 'hover:bg-[#F7F5F0]/60'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-svc-bar"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#264BFF]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span
                          className={`font-mono text-xs mt-1 ${
                            isActive ? 'text-[#264BFF]' : 'text-[#71717A]'
                          }`}
                        >
                          {svc.number}
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-medium tracking-tight text-[#111113]">
                            {svc.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#52525B] line-clamp-2">
                            {svc.shortDesc}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                          isActive
                            ? 'text-[#264BFF] translate-x-0.5'
                            : 'text-[#A1A1AA]'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl border border-[#111113]/10 bg-[#F7F5F0]"
                >
                  <div className="h-[270px] sm:h-[330px] p-3 pb-0">
                    <ServiceIllustration
                      id={activeService.id}
                      image={activeService.image}
                      title={activeService.title}
                      accent={activeService.accent}
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between font-mono text-xs text-[#52525B] mb-2">
                      <span>Service {activeService.number}</span>
                      <span className="text-[#264BFF]">
                        {activeService.typicalTimeline}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl font-semibold text-[#111113]">
                      {activeService.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                      {activeService.fullDesc}
                    </p>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2 border-t border-[#111113]/10 pt-5">
                      {activeService.deliverables.map((d) => (
                        <div
                          key={d}
                          className="flex items-start gap-2 text-xs text-[#111113]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#264BFF]" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectService(activeService)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#264BFF] transition-colors"
                      >
                        <span>Inspect Full Specification</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono text-[11px] text-[#71717A]">
                        {activeService.technologies.slice(0, 4).join(' · ')}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED CASE STUDIES */}
      <section className="w-full bg-[#111113] py-16 text-[#F7F5F0]">
        <div className="w-full px-5 sm:px-10 lg:px-14 xl:px-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs text-[#8FA8FF] mb-2">
                02 / Selected Work
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] leading-[1.06] sm:text-4xl">
                Case Studies Built for{' '}
                <span className="font-serif-editorial text-[#8FA8FF] text-[1.06em]">
                  Real Production.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PROJECT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-work-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#264BFF]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
              <a
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/work');
                }}
                className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white hover:border-[#264BFF] hover:bg-[#264BFF] transition-colors"
              >
                <span>All 6 Case Studies</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <motion.div layout className="grid gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => onSelectProject(project)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#1A1B1F] transition-colors hover:border-[#264BFF]"
                >
                  <div className="relative h-[260px] sm:h-[310px] w-full overflow-hidden bg-[#111113]">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1B1F] via-transparent to-transparent opacity-75" />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA] mb-2">
                      <span>
                        {project.number} · {project.statusLabel}
                      </span>
                      <span className="text-[#8FA8FF]">{project.duration}</span>
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-mono text-xs text-[#71717A]">
                        {project.technologies.slice(0, 4).join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#8FA8FF] transition-colors">
                        <span>Read Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. ABOUT STUDIO & METRICS */}
      <section className="w-full bg-[#F7F5F0] py-16 border-b border-[#111113]/10">
        <div className="w-full px-5 sm:px-10 lg:px-14 xl:px-20">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="font-mono text-xs text-[#52525B] mb-2">
                03 / About Studio
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                {ABOUT_CONTENT.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                {ABOUT_CONTENT.lead}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-5 sm:grid-cols-4 border-y border-[#111113]/10 py-5">
                {SITE_CONFIG.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-2xl font-semibold text-[#111113]">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#52525B]">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid sm:grid-cols-2 border-t border-l border-[#111113]/10 bg-white">
                {ABOUT_CONTENT.standards.map((std) => (
                  <div
                    key={std.label}
                    className="border-r border-b border-[#111113]/10 p-4.5"
                  >
                    <div className="font-display text-sm font-semibold text-[#111113]">
                      {std.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                      {std.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-5 py-3 text-sm font-medium text-[#F7F5F0] hover:bg-[#264BFF] hover:text-white transition-colors"
                >
                  <span>About CodeBrilliance</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/why-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/why-us');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#111113]/15 bg-white px-5 py-3 text-sm font-medium text-[#111113] hover:border-[#111113]/40 transition-colors"
                >
                  <span>Why Teams Choose Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#111113]/10 bg-white">
                <img
                  src={SITE_CONFIG.studioImage}
                  alt="CodeBrilliance engineering and product design studio workspace"
                  className="h-[340px] sm:h-[460px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="w-full bg-white py-16 border-b border-[#111113]/10">
        <div className="w-full px-5 sm:px-10 lg:px-14 xl:px-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <div className="font-mono text-xs text-[#52525B] mb-2">
                04 / Engineering Standards
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Built for Clarity, Security &amp;{' '}
                <span className="font-serif-editorial text-[#264BFF] text-[1.06em]">
                  Longevity.
                </span>
              </h2>
            </div>
            <a
              href="/why-us"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/why-us');
              }}
              className="cb-link-line inline-flex items-center gap-1.5 text-sm font-medium text-[#111113]"
            >
              <span>All 6 Studio Pillars</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {WHY_CHOOSE_US.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-[#111113]/10 bg-[#F7F5F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#264BFF]/45 hover:bg-white"
              >
                <div className="h-48 overflow-hidden bg-[#111113]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="font-mono text-[11px] text-[#264BFF] mb-1.5">
                    {item.tag}
                  </div>
                  <h3 className="font-display text-lg font-medium text-[#111113]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE PROCESS PIPELINE */}
      <section className="w-full bg-[#EFECE6] py-16">
        <div className="w-full px-5 sm:px-10 lg:px-14 xl:px-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <div className="font-mono text-xs text-[#52525B] mb-2">
                05 / Delivery Process
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Seven Structured Stages From Brief to Launch.
              </h2>
            </div>
            <a
              href="/process"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/process');
              }}
              className="cb-link-line inline-flex items-center gap-1.5 text-sm font-medium text-[#111113]"
            >
              <span>Inspect Full Methodology</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-2 grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 mb-6">
            {PROCESS_STEPS.map((step, idx) => {
              const active = idx === activeProcessIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveProcessIdx(idx)}
                  className={`relative text-left rounded-xl border p-4 transition-colors ${
                    active
                      ? 'border-[#111113] text-white'
                      : 'border-[#111113]/10 bg-white text-[#111113] hover:border-[#111113]/35'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-process-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#111113]"
                    />
                  )}
                  <div className="relative z-10">
                    <div
                      className={`font-mono text-[11px] mb-1.5 ${
                        active ? 'text-[#8FA8FF]' : 'text-[#264BFF]'
                      }`}
                    >
                      {step.number} · {step.cadence}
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
              key={PROCESS_STEPS[activeProcessIdx].number}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="rounded-2xl border border-[#111113]/10 bg-white p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="max-w-2xl">
                <div className="font-mono text-xs text-[#264BFF] mb-1.5">
                  Phase {PROCESS_STEPS[activeProcessIdx].number} ·{' '}
                  {PROCESS_STEPS[activeProcessIdx].cadence}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#111113]">
                  {PROCESS_STEPS[activeProcessIdx].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  {PROCESS_STEPS[activeProcessIdx].summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                {PROCESS_STEPS[activeProcessIdx].outputs.map((out) => (
                  <span
                    key={out}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#111113]/10 bg-[#F7F5F0] px-4 py-2.5 text-xs font-medium text-[#111113]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#264BFF]" />
                    <span>{out}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
