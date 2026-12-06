import {ArrowRight} from 'lucide-react';
import {BossXContent, Language} from '../content/bossxContent';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  hero: BossXContent['hero'];
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function HeroSection({
  hero,
  language,
  onChangeLanguage,
}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-white/10 bg-[#09090B] pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <p className="text-xs font-medium tracking-wide text-zinc-400">
            {hero.eyebrow}
          </p>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-white/10 bg-[#121216] p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('id')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'id'
                  ? 'bg-[#D4AF37] text-[#09090B]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Indonesia
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#D4AF37] text-[#09090B]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1
                className="font-display font-bold tracking-tight text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                {hero.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300">
                {hero.subheadline}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#masteraccess"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E5C158] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6E27F]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#tokenomics"
                className="inline-flex items-center py-2 text-sm font-semibold text-[#F6E27F] hover:text-white transition-colors duration-150 underline underline-offset-8 decoration-[#D4AF37]/50 whitespace-nowrap shrink-0"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#16161B] via-[#0B0B0E] to-[#1A1407] p-8 sm:p-12">
              <span
                aria-hidden="true"
                className="bossx-beam-top pointer-events-none absolute top-0 left-0 z-20 h-[3px] w-1/3 bg-gradient-to-r from-transparent via-[#F6E27F] to-[#FFF6CC] shadow-[0_0_16px_rgba(246,226,127,0.95)]"
              />
              <span
                aria-hidden="true"
                className="bossx-beam-right pointer-events-none absolute top-0 right-0 z-20 w-[3px] h-1/3 bg-gradient-to-b from-transparent via-[#F6E27F] to-[#FFF6CC] shadow-[0_0_16px_rgba(246,226,127,0.95)]"
              />
              <span
                aria-hidden="true"
                className="bossx-beam-bottom pointer-events-none absolute bottom-0 left-0 z-20 h-[3px] w-1/3 bg-gradient-to-l from-transparent via-[#F6E27F] to-[#FFF6CC] shadow-[0_0_16px_rgba(246,226,127,0.95)]"
              />
              <span
                aria-hidden="true"
                className="bossx-beam-left pointer-events-none absolute top-0 left-0 z-20 w-[3px] h-1/3 bg-gradient-to-t from-transparent via-[#F6E27F] to-[#FFF6CC] shadow-[0_0_16px_rgba(246,226,127,0.95)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18)_0%,transparent_64%)]"
              />
              <div className="relative rounded-full p-2 ring-1 ring-[#D4AF37]/25 bg-[#09090B]/70 shadow-[0_24px_80px_rgba(212,175,55,0.2)]">
                <ResilientImage
                  src="/assets/aistudio/logo_bossx_53fdd180.png"
                  alt={hero.imageAlt}
                  fallbackTitle="BossX Token (TRC-20)"
                  className="h-56 w-56 sm:h-72 sm:w-72 rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {hero.kpis.map((kpi) => (
            <div key={kpi.label} className="bg-[#111114] p-6">
              <p className="text-xs font-medium text-zinc-400">{kpi.label}</p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-[#F6E27F] tabular-nums">
                {kpi.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{kpi.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
