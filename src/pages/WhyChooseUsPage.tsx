import { ArrowUpRight, Check } from 'lucide-react';
import { WHY_CHOOSE_US, type PagePath } from '../data/siteData';

interface WhyChooseUsPageProps {
  onNavigate: (path: PagePath) => void;
}

const COMPARISON_ROWS = [
  {
    aspect: 'Team Structure',
    codebrilliance: 'Direct senior engineers & designers',
    typical: 'Account managers & junior handoffs',
  },
  {
    aspect: 'Release Cadence',
    codebrilliance: 'Weekly live staging builds + Loom demos',
    typical: 'Long black-box phases before previews',
  },
  {
    aspect: 'Code Quality & IP',
    codebrilliance: 'Strict TypeScript, PR reviews, 100% client IP',
    typical: 'Minimal tests, fragile templates',
  },
  {
    aspect: 'Security Posture',
    codebrilliance: 'RBAC, input validation, audit trails by default',
    typical: 'Bolted on only after issues appear',
  },
  {
    aspect: 'Post-Launch Support',
    codebrilliance: 'SLA retainers, monitoring & clean handover docs',
    typical: 'Disappears once final invoice clears',
  },
];

export function WhyChooseUsPage({ onNavigate }: WhyChooseUsPageProps) {
  return (
    <div className="w-full bg-white">
      {/* Header Band */}
      <section className="w-full bg-[#F7F5F0] py-14 px-5 sm:px-10 lg:px-14 xl:px-20 border-b border-[#111113]/10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-mono text-xs text-[#52525B] mb-2">
              01 / Why CodeBrilliance
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.035em] leading-[1.05] sm:text-5xl">
              Engineering Discipline Paired With{' '}
              <span className="font-serif-editorial text-[#264BFF] text-[1.06em]">
                Product Taste.
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#52525B]">
              Six operational pillars that keep software builds predictable,
              maintainable, secure, and aligned with your commercial outcomes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#111113] px-5 py-3 text-sm font-medium text-white hover:bg-[#264BFF] transition-colors"
          >
            <span>Book Discovery Call</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Clean Editorial Cards */}
      <section className="w-full py-14 px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#111113]/10 bg-[#F7F5F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#264BFF]/45 hover:bg-white hover:shadow-lg"
            >
              <div className="h-52 w-full overflow-hidden bg-[#111113]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#264BFF] mb-2">
                    <span>{item.tag}</span>
                    <span className="text-[#71717A]">0{idx + 1}</span>
                  </div>
                  <h2 className="font-display text-xl font-medium tracking-tight text-[#111113]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {item.desc}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#111113]/10 pt-4">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2 text-xs font-medium text-[#111113]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#264BFF]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Studio Comparison Table */}
      <section className="w-full bg-[#111113] py-14 px-5 sm:px-10 lg:px-14 xl:px-20 text-white">
        <div className="mb-8">
          <div className="font-mono text-xs text-[#8FA8FF] mb-2">
            02 / Studio Standard
          </div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            How CodeBrilliance Compares
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#1A1B1F]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[11px] uppercase tracking-wider text-[#8FA8FF]">
                <th className="px-6 py-4">Dimension</th>
                <th className="px-6 py-4">CodeBrilliance Studio</th>
                <th className="px-6 py-4 text-[#A1A1AA]">Typical Outsourcing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect}>
                  <td className="px-6 py-4 font-display font-medium text-white">
                    {row.aspect}
                  </td>
                  <td className="px-6 py-4 text-white">
                    <span className="inline-flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#8FA8FF]" />
                      <span>{row.codebrilliance}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#71717A]">{row.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
