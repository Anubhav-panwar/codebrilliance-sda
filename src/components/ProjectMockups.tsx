import type { ProjectItem } from '../data/siteData';

interface ProjectMockupProps {
  project: ProjectItem;
  mode?: 'hero' | 'desktop' | 'mobile';
}

export function ProjectMockup({ project, mode = 'hero' }: ProjectMockupProps) {
  if (mode === 'mobile') {
    return <MobilePreview project={project} />;
  }

  switch (project.mockupType) {
    case 'property':
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#ECE8FF]">
          {project.heroImage && (
            <img
              src={project.heroImage}
              alt="Luxury contemporary London apartment interior"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#EFECFF]/95 via-[#EFECFF]/65 to-[#264BFF]/15" />

          <div className="relative z-10 flex h-full items-center justify-center p-5 sm:p-8">
            {/* Laptop mockup */}
            <div className="w-full max-w-[540px] rounded-xl border border-[#111113]/10 bg-white shadow-[0_24px_60px_rgba(17,17,19,0.18)] overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#111113]/8 bg-[#F7F5F0] px-4 py-2.5">
                <span className="font-display text-xs font-bold text-[#111113]">
                  Keystone Lettings · CRM
                </span>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#264BFF]">
                  <span>Matching Engine</span>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-3 p-4">
                <div className="col-span-7 space-y-2.5">
                  <div className="overflow-hidden rounded-lg border border-[#111113]/8 bg-[#F7F5F0]">
                    <div className="relative h-24 overflow-hidden">
                      {project.heroImage && (
                        <img
                          src={project.heroImage}
                          alt="Featured Kensington listing"
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-between p-2.5">
                      <div>
                        <div className="text-[11px] font-bold text-[#111113]">Kensington Terrace Flat</div>
                        <div className="text-[10px] text-[#52525B]">2 Bed · Furnished · SW7</div>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#264BFF]">£2,450/mo</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-[#EFF3FF] p-2.5">
                      <div className="text-[9px] font-mono text-[#264BFF]">Active Viewings</div>
                      <div className="mt-1 font-display text-sm font-bold text-[#111113]">14 Scheduled</div>
                    </div>
                    <div className="rounded-lg bg-[#F7F5F0] p-2.5 border border-[#111113]/6">
                      <div className="text-[9px] font-mono text-[#52525B]">Pipeline Stage</div>
                      <div className="mt-1 font-display text-sm font-bold text-[#111113]">Referencing</div>
                    </div>
                  </div>
                </div>
                <div className="col-span-5 rounded-lg border border-[#111113]/8 bg-[#F7F5F0] p-3 flex flex-col gap-2">
                  <div className="text-[10px] font-mono text-[#52525B]">Leasing Pipeline</div>
                  {[
                    { name: 'New Enquiries', count: '18', bar: 'w-4/5' },
                    { name: 'Viewings Booked', count: '14', bar: 'w-3/5' },
                    { name: 'Referencing', count: '6', bar: 'w-2/5' },
                    { name: 'Offers Accepted', count: '4', bar: 'w-1/4' },
                  ].map((st) => (
                    <div key={st.name}>
                      <div className="flex justify-between text-[10px] text-[#111113]">
                        <span>{st.name}</span>
                        <span className="font-mono">{st.count}</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full rounded-full bg-[#E4E4E7]">
                        <div className={`h-full rounded-full bg-[#264BFF] ${st.bar}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Phone preview */}
            {mode === 'hero' && (
              <div className="hidden sm:flex absolute right-6 bottom-5 w-36 flex-col rounded-2xl border-[3px] border-[#111113] bg-white p-2.5 shadow-[0_20px_45px_rgba(17,17,19,0.28)]">
                <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-[#111113]/80" />
                <div className="text-[9px] font-mono text-[#264BFF]">Match Profile</div>
                <div className="mt-0.5 text-[11px] font-bold text-[#111113]">96% Fit Score</div>
                <div className="mt-2 h-12 w-full overflow-hidden rounded-lg">
                  {project.heroImage && (
                    <img
                      src={project.heroImage}
                      alt="Apartment preview"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>
                <div className="mt-2 rounded-full bg-[#264BFF] py-1 text-center text-[9px] font-semibold text-white">
                  Book Viewing
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case 'puregrow':
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#E7EFE8]">
          {project.heroImage && (
            <img
              src={project.heroImage}
              alt="Fresh organic produce arranged on limestone"
              className="absolute inset-0 h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#12261A]/75 via-[#12261A]/20 to-transparent" />

          <div className="relative z-10 flex h-full items-center justify-center p-5 sm:p-8">
            <div className="flex w-full max-w-[490px] items-end gap-4">
              {/* Mobile app screen */}
              <div className="w-[175px] shrink-0 rounded-[26px] border-[5px] border-[#132419] bg-[#FBFDFB] p-3 shadow-[0_24px_55px_rgba(12,28,18,0.38)]">
                <div className="mx-auto mb-2 h-2 w-12 rounded-full bg-[#132419]" />
                <div className="font-mono text-[9px] text-[#236846]">PureGrow</div>
                <div className="font-display text-xs font-bold text-[#132419]">Weekly Harvest</div>
                <div className="mt-2.5 space-y-2">
                  {[
                    { name: 'Heirloom Tomatoes', price: '$6.40' },
                    { name: 'Organic Sourdough', price: '$5.80' },
                    { name: 'Cold-Pressed Oil', price: '$14.00' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-lg border border-[#132419]/8 bg-white px-2 py-1.5 text-[9.5px]"
                    >
                      <span className="font-medium text-[#132419] truncate pr-1">{item.name}</span>
                      <span className="font-mono font-semibold text-[#236846]">{item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-full bg-[#236846] py-1.5 text-center text-[9.5px] font-semibold text-white">
                  Manage Subscription
                </div>
              </div>

              {/* Assistant & Subscription card */}
              <div className="hidden sm:block flex-1 rounded-2xl border border-white/25 bg-[#FBFDFB]/94 p-4 shadow-xl backdrop-blur-md">
                <div className="font-mono text-[10px] text-[#236846]">Smart Pantry Assistant</div>
                <p className="mt-1 text-xs font-semibold text-[#132419]">
                  &ldquo;Add fresh basil &amp; sea salt for your tomato bruschetta list?&rdquo;
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#132419]/10 pt-2.5 text-[10px]">
                  <span className="text-[#455A4D]">Next delivery</span>
                  <span className="font-mono font-semibold text-[#132419]">Thu · 08:00–10:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-interview':
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#111113]">
          {project.heroImage && (
            <img
              src={project.heroImage}
              alt="AI screening workflow pipeline"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#111113]/95 via-[#111113]/70 to-[#264BFF]/20" />

          <div className="relative z-10 flex h-full items-center justify-center p-5 sm:p-8">
            <div className="w-full max-w-[540px] rounded-xl border border-white/15 bg-[#1A1B1F]/90 p-4 text-[#F7F5F0] shadow-[0_28px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-display text-xs font-bold">Adaptive Screening Room</span>
                <span className="font-mono text-[10px] text-[#8FA8FF]">Python · Structured Rubric</span>
              </div>
              <div className="mt-3.5 grid grid-cols-12 gap-3">
                <div className="col-span-7 space-y-2.5">
                  <div className="relative h-32 rounded-lg border border-white/10 bg-[#111113] p-3 flex flex-col justify-between">
                    <div className="text-[10px] font-mono text-[#8FA8FF]">Video Assessment</div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold">Candidate Session</div>
                      <div className="flex items-end gap-1 h-6">
                        {[45, 75, 55, 92, 62, 48, 80, 70, 38, 66, 84, 52].map((h, i) => (
                          <div
                            key={i}
                            className="w-1.5 rounded-full bg-[#264BFF]"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-[10.5px] text-[#E4E4E7]">
                    <span className="text-[#8FA8FF] font-mono mr-1.5">Prompt:</span>
                    Walk us through how you scaled a relational database under concurrent traffic.
                  </div>
                </div>
                <div className="col-span-5 rounded-lg border border-white/10 bg-white/5 p-3 space-y-2.5">
                  <div className="text-[10px] font-mono text-[#A1A1AA]">Rubric Checklist</div>
                  {[
                    { k: 'System Design', v: 'Strong' },
                    { k: 'Clarity', v: 'Reviewed' },
                    { k: 'API Trade-offs', v: 'Noted' },
                    { k: 'Recruiter Override', v: 'Enabled' },
                  ].map((r) => (
                    <div key={r.k} className="flex items-center justify-between text-[10px]">
                      <span className="text-[#E4E4E7]">{r.k}</span>
                      <span className="font-mono text-[#8FA8FF]">{r.v}</span>
                    </div>
                  ))}
                  <div className="pt-1 border-t border-white/10 text-[9px] text-[#A3AEC7]">
                    Human reviewer approves all final decisions.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'workforce':
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#0F2442] p-5 sm:p-8 flex items-center justify-center">
          {project.heroImage && (
            <img
              src={project.heroImage}
              alt="Enterprise compliance and operations workspace"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#090D16]/90 via-[#0F2442]/70 to-[#2563EB]/25" />
          <div className="relative z-10 w-full max-w-[560px] rounded-xl border border-[#0B1020]/10 bg-white shadow-[0_24px_60px_rgba(11,16,32,0.28)] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#0B1020]/8 bg-[#0F2442] px-4 py-2.5 text-white">
              <span className="font-display text-xs font-bold">Workforce Compliance Console</span>
              <span className="font-mono text-[10px] text-[#9CC0F5]">Laravel · MySQL</span>
            </div>
            <div className="p-4 space-y-3.5">
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Active Contractors', val: '184', note: 'Cleared for site' },
                  { label: 'Pending Review', val: '12', note: 'Docs submitted' },
                  { label: 'Expiring (30d)', val: '7', note: 'Alert sent' },
                ].map((m) => (
                  <div key={m.label} className="rounded-lg border border-[#0B1020]/8 bg-[#F8FAFD] p-2.5">
                    <div className="text-[9.5px] text-[#5B657C]">{m.label}</div>
                    <div className="mt-0.5 font-display text-lg font-bold text-[#0B1020]">{m.val}</div>
                    <div className="text-[9px] font-mono text-[#234B8A]">{m.note}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-[#0B1020]/8 overflow-hidden">
                <div className="grid grid-cols-12 bg-[#F1F5FA] px-3 py-1.5 text-[9.5px] font-mono text-[#4B556B]">
                  <span className="col-span-5">Contractor</span>
                  <span className="col-span-4">Certification</span>
                  <span className="col-span-3 text-right">Status</span>
                </div>
                {[
                  { name: 'Northgate Electrical', cert: 'Site Safety Card', status: 'Verified', cls: 'text-[#1E7A58]' },
                  { name: 'Morrow Civil Works', cert: 'Working at Height', status: 'In Review', cls: 'text-[#234B8A]' },
                  { name: 'Harbour HVAC Ltd', cert: 'Liability Policy', status: 'Renewal Due', cls: 'text-[#B45309]' },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-12 border-t border-[#0B1020]/6 px-3 py-2 text-[10.5px] items-center"
                  >
                    <span className="col-span-5 font-semibold text-[#0B1020] truncate">{row.name}</span>
                    <span className="col-span-4 text-[#5B657C] truncate">{row.cert}</span>
                    <span className={`col-span-3 text-right font-mono font-semibold text-[9.5px] ${row.cls}`}>
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'virtual-tour':
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#111622]">
          {project.heroImage && (
            <img
              src={project.heroImage}
              alt="Cantilevered modern glass villa at dusk"
              className="absolute inset-0 h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/80 via-transparent to-[#0A0A0B]/25" />

          {/* Spatial Hotspots */}
          <div className="absolute top-[42%] left-[38%] flex items-center gap-2 rounded-full bg-[#0A0A0B]/85 px-3 py-1.5 text-[10px] font-medium text-white border border-white/25 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
            <span>Cantilever Terrace</span>
          </div>
          <div className="absolute top-[52%] right-[24%] flex items-center gap-2 rounded-full bg-[#0A0A0B]/85 px-3 py-1.5 text-[10px] font-medium text-white border border-white/25 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            <span>Main Living Pavilion</span>
          </div>

          {/* Minimap & Controls */}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
            <div className="rounded-xl border border-white/20 bg-[#0A0A0B]/85 px-4 py-2.5 text-white backdrop-blur-md">
              <div className="font-mono text-[9.5px] text-[#60A5FA]">360° Interactive View</div>
              <div className="text-xs font-semibold">Drag to orbit · Room navigation</div>
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-xl border border-white/20 bg-[#0A0A0B]/85 p-2 backdrop-blur-md">
              <svg width="78" height="42" viewBox="0 0 78 42" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="74" height="38" rx="4" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                <line x1="32" y1="2" x2="32" y2="40" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                <line x1="32" y1="22" x2="76" y2="22" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                <circle cx="52" cy="12" r="3.5" fill="#2563EB" />
                <circle cx="17" cy="21" r="2.5" fill="rgba(255,255,255,0.6)" />
                <circle cx="54" cy="31" r="2.5" fill="rgba(255,255,255,0.6)" />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'taxi':
      return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#16171A]">
          {project.heroImage && (
            <img
              src={project.heroImage}
              alt="Aerial dusk city street with taxi-yellow highlights"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#141518]/92 via-[#141518]/55 to-[#F5C400]/18" />

          <div className="relative z-10 flex h-full items-center justify-center p-5 sm:p-8 gap-5">
            <div className="w-[180px] rounded-[26px] border-[5px] border-[#0E0F12] bg-[#1C1E22] p-3.5 text-white shadow-[0_24px_55px_rgba(0,0,0,0.5)]">
              <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/25" />
              <div className="text-[9px] font-mono text-[#F5C400]">Live Dispatch</div>
              <div className="mt-0.5 text-xs font-bold">Driver 4 min away</div>
              <div className="mt-3 rounded-xl bg-white/8 p-2.5 space-y-1.5 text-[10px]">
                <div className="flex justify-between">
                  <span className="text-white/60">Pickup</span>
                  <span className="font-medium">Central Station</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Drop-off</span>
                  <span className="font-medium">Tech Park West</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-1.5">
                  <span className="text-white/60">Est. Fare</span>
                  <span className="font-mono font-bold text-[#F5C400]">$18.50</span>
                </div>
              </div>
              <div className="mt-3 rounded-full bg-[#F5C400] py-1.5 text-center text-[10px] font-bold text-[#141518]">
                Confirm Ride
              </div>
            </div>

            <div className="hidden sm:block w-56 rounded-2xl border border-white/15 bg-[#1B1D21]/92 p-4 text-white backdrop-blur-md">
              <div className="font-mono text-[10px] text-[#F5C400]">Fleet Operations</div>
              <div className="mt-1 text-xs font-semibold">Zone Oversight Console</div>
              <div className="mt-3 space-y-2 text-[10px]">
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-white/65">Executive Sedan</span>
                  <span className="font-mono">Active</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-white/65">Airport Schedule</span>
                  <span className="font-mono text-[#F5C400]">Queued</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Fare Estimation</span>
                  <span className="font-mono">Real-time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

function MobilePreview({ project }: { project: ProjectItem }) {
  const isDark =
    project.mockupType === 'ai-interview' ||
    project.mockupType === 'virtual-tour' ||
    project.mockupType === 'taxi';

  return (
    <div
      className={`mx-auto w-[230px] rounded-[34px] border-[6px] p-4 shadow-2xl ${
        isDark
          ? 'border-[#27272A] bg-[#111113] text-[#F7F5F0]'
          : 'border-[#111113] bg-white text-[#111113]'
      }`}
    >
      <div
        className={`mx-auto mb-3 h-1.5 w-14 rounded-full ${
          isDark ? 'bg-white/25' : 'bg-[#111113]'
        }`}
      />
      <div
        className="font-mono text-[10px] mb-1"
        style={{ color: project.accent }}
      >
        {project.statusLabel}
      </div>
      <div className="font-display text-sm font-bold leading-tight">
        {project.title}
      </div>
      <div className="mt-3 space-y-2">
        {project.keyFeatures.slice(0, 3).map((feat) => (
          <div
            key={feat}
            className={`rounded-xl px-2.5 py-2 text-[10.5px] leading-snug ${
              isDark ? 'bg-white/8 text-[#DCE2F0]' : 'bg-[#F4F5FA] text-[#2A3347]'
            }`}
          >
            {feat}
          </div>
        ))}
      </div>
      <div
        className="mt-4 rounded-full py-2 text-center text-[11px] font-semibold"
        style={{
          backgroundColor: project.accent,
          color: project.accent === '#F5C400' ? '#141518' : '#FFFFFF',
        }}
      >
        Open Preview
      </div>
    </div>
  );
}
