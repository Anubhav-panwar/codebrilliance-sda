import { ArrowUpRight, Check, Globe2 } from 'lucide-react';
import { ABOUT_CONTENT, SITE_CONFIG, type PagePath } from '../data/siteData';

interface AboutPageProps {
  onNavigate: (path: PagePath) => void;
}

const REGIONS = [
  { region: 'United Kingdom & Europe', tz: 'GMT / CET', focus: 'PropTech, FinTech & Enterprise Platforms' },
  { region: 'United States & Canada', tz: 'EST / PST', focus: 'SaaS Products, AI Workflows & E-Commerce' },
  { region: 'Australia & APAC', tz: 'AEST / AWST', focus: 'Mobile Apps, Marketplaces & Operations Tools' },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="w-full bg-[#F7F5F0]">
      {/* Studio Manifesto */}
      <section className="w-full py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-b border-[#111113]/10">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <div className="font-mono text-xs text-[#52525B] mb-3">
              01 / About Studio
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.035em] leading-[1.05] sm:text-5xl">
              {ABOUT_CONTENT.heading}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#111113]">
              {ABOUT_CONTENT.lead}
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#52525B]">
              {ABOUT_CONTENT.body}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-5 py-3 text-sm font-medium text-white hover:bg-[#264BFF] transition-colors"
              >
                <span>Work With Our Team</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/process')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#111113]/15 bg-white px-5 py-3 text-sm font-medium text-[#111113] hover:border-[#111113]/40 transition-colors"
              >
                <span>See How We Deliver</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#111113]/10 bg-white">
              <img
                src={SITE_CONFIG.studioImage}
                alt="CodeBrilliance software design and engineering studio workspace"
                className="h-[340px] sm:h-[440px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Principles Grid */}
      <section className="w-full bg-white py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-b border-[#111113]/10">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#52525B] mb-2">
            02 / Core Principles
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            How We Think About Software Delivery
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#111113]/10">
          {ABOUT_CONTENT.pillars.map((pillar, i) => (
            <div
              key={pillar.label}
              className="border-r border-b border-[#111113]/10 p-6 sm:p-7"
            >
              <div className="font-mono text-xs text-[#264BFF] mb-3">
                0{i + 1}
              </div>
              <h3 className="font-display text-lg font-medium text-[#111113]">
                {pillar.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Standards & Global Collaboration */}
      <section className="w-full py-14 px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-[#111113]/10 bg-white p-7 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#111113] mb-6">
              Our Engineering Standards
            </h2>
            <div className="divide-y divide-[#111113]/10">
              {ABOUT_CONTENT.standards.map((std) => (
                <div key={std.label} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#264BFF]" />
                  <div>
                    <div className="font-display text-base font-medium text-[#111113]">
                      {std.label}
                    </div>
                    <p className="mt-0.5 text-sm text-[#52525B]">{std.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#111113] p-7 sm:p-8 text-white">
            <div className="flex items-center gap-2 font-mono text-xs text-[#8FA8FF] mb-3">
              <Globe2 className="h-4 w-4" />
              <span>International Collaboration</span>
            </div>
            <h2 className="font-display text-2xl font-semibold mb-6">
              Built for Async &amp; Real-Time Time Zones
            </h2>
            <div className="space-y-3">
              {REGIONS.map((item) => (
                <div
                  key={item.region}
                  className="rounded-xl border border-white/10 bg-[#1A1B1F] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <div className="font-display text-base font-medium text-white">
                      {item.region}
                    </div>
                    <div className="text-xs text-[#A1A1AA] mt-0.5">{item.focus}</div>
                  </div>
                  <span className="self-start sm:self-center font-mono text-xs text-[#8FA8FF]">
                    {item.tz}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
