import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Cpu,
  KeyRound,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {useState} from 'react';
import {BossXContent} from '../content/bossxContent';
import {ResilientImage} from './ResilientImage';

interface MasterAccessSectionProps {
  masterAccess: BossXContent['masterAccess'];
}

export function MasterAccessSection({masterAccess}: MasterAccessSectionProps) {
  const [activeStsIndex, setActiveStsIndex] = useState(0);

  return (
    <section id="masteraccess" className="border-b border-white/10 bg-[#09090B] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#D4AF37]">
                {masterAccess.sectionLabel}
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{textWrap: 'balance'}}
              >
                {masterAccess.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {masterAccess.lead}
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-[#D4AF37]/25 bg-[#121216] p-6">
              <h3 className="font-display text-lg font-semibold text-[#F6E27F]">
                {masterAccess.analogyTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {masterAccess.analogyBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-xl border border-white/10 bg-[#121216]">
              <ResilientImage
                src="/src/assets/images/bossx_accesskey_voucher_1796538881119.jpg"
                alt={masterAccess.imageAlt}
                fallbackTitle="AccessKey 20-Digit STS"
                className="h-full w-full object-cover aspect-[4/3] lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {masterAccess.steps.map((step) => (
            <div key={step.number} className="bg-[#111114] p-6">
              <p className="font-mono text-sm font-semibold text-[#D4AF37] tabular-nums">
                {step.number}
              </p>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-[#D4AF37]/25 bg-[#111114] p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h3 className="font-display text-2xl font-semibold text-white">
                {masterAccess.stsProtocol.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {masterAccess.stsProtocol.subtitle}
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={masterAccess.stsProtocol.title}
            className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3"
          >
            {masterAccess.stsProtocol.stages.map((stage, idx) => {
              const isActive = idx === activeStsIndex;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStsIndex(idx)}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'border-[#D4AF37] bg-[#181611]'
                      : 'border-white/10 bg-[#0B0B0E] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-base font-bold tabular-nums ${
                        isActive ? 'text-[#F6E27F]' : 'text-zinc-500'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span
                      className={`truncate font-display text-sm font-semibold ${
                        isActive ? 'text-white' : 'text-zinc-300'
                      }`}
                    >
                      {stage.shortTitle}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#D4AF37]' : 'text-zinc-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {(() => {
            const currentStage =
              masterAccess.stsProtocol.stages[activeStsIndex] ??
              masterAccess.stsProtocol.stages[0];
            const dl = masterAccess.stsProtocol.diagramLabels;

            return (
              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B0B0E] p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl font-bold gold-gradient-text tabular-nums">
                        {currentStage.number}
                      </span>
                      <h4 className="font-display text-xl font-semibold text-white sm:text-2xl">
                        {currentStage.title}
                      </h4>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {currentStage.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {currentStage.items.map((item) => (
                        <div
                          key={item.tag}
                          className="rounded-lg border border-white/10 bg-[#121216] p-4"
                        >
                          <p className="font-mono text-xs font-semibold text-[#F6E27F]">
                            {item.tag}
                          </p>
                          <p className="mt-1.5 font-display text-sm font-semibold text-white">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <button
                      type="button"
                      disabled={activeStsIndex === 0}
                      onClick={() => setActiveStsIndex((prev) => Math.max(0, prev - 1))}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-[#D4AF37]/50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>{masterAccess.stsProtocol.prevBtn}</span>
                    </button>

                    <button
                      type="button"
                      disabled={activeStsIndex === masterAccess.stsProtocol.stages.length - 1}
                      onClick={() =>
                        setActiveStsIndex((prev) =>
                          Math.min(masterAccess.stsProtocol.stages.length - 1, prev + 1),
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#E5C158] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{masterAccess.stsProtocol.nextBtn}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#13120F] to-[#08080A] p-6 sm:p-7 lg:col-span-5">
                  {activeStsIndex === 0 && (
                    <div className="flex h-full flex-col justify-between gap-4">
                      <p className="font-mono text-xs font-semibold text-[#D4AF37]">
                        {dl.stage1Input}
                      </p>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-lg border border-white/10 bg-[#0B0B0E] p-3">
                          <p className="font-mono text-xs text-zinc-400">UID</p>
                          <p className="mt-1 font-mono text-sm font-semibold text-white">
                            884219
                          </p>
                        </div>
                        <div className="rounded-lg border border-white/10 bg-[#0B0B0E] p-3">
                          <p className="font-mono text-xs text-zinc-400">NET (After Fee)</p>
                          <p className="mt-1 font-mono text-sm font-semibold text-white">
                            03 Units
                          </p>
                        </div>
                        <div className="rounded-lg border border-white/10 bg-[#0B0B0E] p-3">
                          <p className="font-mono text-xs text-zinc-400">KID</p>
                          <p className="mt-1 font-mono text-sm font-semibold text-white">
                            1042
                          </p>
                        </div>
                        <div className="rounded-lg border border-white/10 bg-[#0B0B0E] p-3">
                          <p className="font-mono text-xs text-zinc-400">NKK</p>
                          <p className="mt-1 font-mono text-sm font-semibold text-white">
                            Checksum
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-center gap-1.5 py-1 text-[#D4AF37]">
                        <ArrowDown className="h-4 w-4" />
                        <div className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#1B170C] px-4 py-2">
                          <Lock className="h-4 w-4 text-[#F6E27F]" />
                          <span className="font-mono text-xs font-semibold text-[#F6E27F]">
                            {dl.stage1Key}
                          </span>
                        </div>
                        <ArrowDown className="h-4 w-4" />
                      </div>

                      <div className="rounded-lg border border-[#D4AF37]/50 bg-[#09090B] p-4 text-center">
                        <p className="text-xs text-zinc-400">{dl.stage1Output}</p>
                        <p className="mt-2 font-mono text-base font-bold tracking-wider text-[#F6E27F] tabular-nums">
                          8842 1903 1042 2691 0294
                        </p>
                      </div>
                    </div>
                  )}

                  {activeStsIndex === 1 && (
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div className="rounded-lg border border-white/10 bg-[#0B0B0E] p-4 text-center">
                        <p className="text-xs text-zinc-400">{dl.stage2Input}</p>
                        <p className="mt-1.5 font-mono text-sm font-semibold tracking-wider text-[#F6E27F] tabular-nums">
                          8842 1903 1042 2691 0294
                        </p>
                      </div>

                      <div className="flex flex-col items-center gap-1.5 text-[#D4AF37]">
                        <ArrowDown className="h-4 w-4" />
                        <div className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#1B170C] px-4 py-2.5">
                          <KeyRound className="h-4 w-4 text-[#F6E27F]" />
                          <span className="font-mono text-xs font-semibold text-[#F6E27F]">
                            {dl.stage2Verify}
                          </span>
                        </div>
                        <ArrowDown className="h-4 w-4" />
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-center gap-3 rounded-lg border border-[#D4AF37]/45 bg-[#12110B] p-3.5">
                          <ShieldCheck className="h-5 w-5 shrink-0 text-[#F6E27F]" />
                          <span className="font-mono text-xs font-semibold text-[#F6E27F]">
                            {dl.stage2Pass}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 rounded-lg border border-amber-500/35 bg-amber-950/25 p-3.5">
                          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400" />
                          <span className="font-mono text-xs font-semibold text-amber-200">
                            {dl.stage2Fail}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStsIndex === 2 && (
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div className="flex items-center gap-3 rounded-lg border border-[#D4AF37]/45 bg-[#12110B] p-4">
                        <ShieldCheck className="h-5 w-5 shrink-0 text-[#F6E27F]" />
                        <span className="font-mono text-xs font-semibold text-[#F6E27F]">
                          {dl.stage3Trigger}
                        </span>
                      </div>

                      <div className="flex flex-col items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#09090B] p-6 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#1B170C]">
                          <Cpu className="h-7 w-7 text-[#F6E27F]" />
                        </div>
                        <p className="mt-4 font-display text-base font-semibold text-white">
                          {dl.stage3Core}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#D4AF37] tabular-nums">
                          +0.0015 BOSSX / sec · Active
                        </p>
                      </div>

                      <div className="rounded-lg border border-white/10 bg-[#0B0B0E] p-3.5 text-center">
                        <p className="font-mono text-xs text-zinc-300">{dl.stage3Output}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
