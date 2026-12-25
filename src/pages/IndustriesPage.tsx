import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES, TECH_STACK, type PagePath } from '../data/siteData';
import { TechIcon } from '../components/TechIcons';

interface IndustriesPageProps {
  onNavigate: (path: PagePath) => void;
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  return (
    <div className="w-full bg-[#F7F5F0]">
      {/* Top Header */}
      <section className="w-full bg-[#111113] py-14 px-5 sm:px-10 lg:px-14 xl:px-20 text-[#F7F5F0] border-b border-white/10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-mono text-xs text-[#8FA8FF] mb-2">
              01 / Industries &amp; Engineering Stack
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Domain Experience Backed by{' '}
              <span className="font-serif-editorial text-[#8FA8FF] text-[1.06em]">
                Modern Stack.
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              We build compliant, high-throughput platforms across eight core
              sectors using proven, long-term maintainable technologies.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#264BFF] px-5 py-3 text-sm font-medium text-white hover:bg-[#1D3FE0] transition-colors"
          >
            <span>Discuss Your Domain</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Core Technologies Grid */}
      <section className="w-full bg-white py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-b border-[#111113]/10">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#52525B] mb-1.5">
            02 / Engineering Stack
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Our Production Technology Toolkit
          </h2>
        </div>

        <div className="grid gap-3.5 grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.id}
              className="flex flex-col justify-between rounded-xl border bg-[#F7F5F0] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              style={{
                borderColor: tech.border,
              }}
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg mb-3"
                style={{ backgroundColor: tech.bg, color: tech.color }}
              >
                <TechIcon id={tech.id} className="h-[18px] w-[18px]" />
              </div>
              <div>
                <div className="font-display text-sm font-medium text-[#111113]">
                  {tech.name}
                </div>
                <div
                  className="font-mono text-[10px] font-medium uppercase tracking-wider mt-0.5"
                  style={{ color: tech.color }}
                >
                  {tech.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8-Industry Showcase Grid */}
      <section className="w-full py-14 px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#52525B] mb-1.5">
            03 / Industries We Serve
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Sector-Specific Software Capabilities
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#111113]/10 bg-white transition-all hover:-translate-y-1 hover:border-[#264BFF]/45 hover:shadow-lg"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#111113]">
                {ind.image && (
                  <img
                    src={ind.image}
                    alt={`${ind.name} software showcase`}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111113]/85 via-transparent to-transparent" />
                <h3 className="absolute bottom-3.5 left-4 right-4 font-display text-xl font-medium text-white">
                  {ind.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm leading-relaxed text-[#52525B]">
                  {ind.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-[#111113]/8">
                  {ind.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded-md bg-[#F7F5F0] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#111113]"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
