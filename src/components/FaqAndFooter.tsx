import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {BossXContent, Language} from '../content/bossxContent';

interface FaqAndFooterProps {
  faq: BossXContent['faq'];
  footer: BossXContent['footer'];
  nav: BossXContent['nav'];
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function FaqAndFooter({
  faq,
  footer,
  nav,
  language,
  onChangeLanguage,
}: FaqAndFooterProps) {
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <>
      <section id="faq" className="border-b border-white/10 bg-[#09090B] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#D4AF37]">{faq.sectionLabel}</p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{textWrap: 'balance'}}
              >
                {faq.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">{faq.lead}</p>
            </div>

            <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#111114] lg:col-span-7">
              {faq.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
                    >
                      <span className="font-display text-base font-semibold text-white">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#D4AF37] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-zinc-300">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#09090B] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md">
              <a
                href="#top"
                className="inline-flex items-center gap-3 font-display text-2xl font-bold tracking-tight gold-gradient-text"
              >
                <img
                  src="/assets/aistudio/logo_bossx_53fdd180.png"
                  alt="BossX logo"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full object-cover ring-1 ring-[#D4AF37]/45 shrink-0"
                />
                <span>BossX</span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {footer.tagline}
              </p>
              <p className="mt-2 font-mono text-xs text-zinc-400">{footer.networkNote}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-300">
              <a href="#education" className="hover:text-[#F6E27F] whitespace-nowrap">
                {nav.education}
              </a>
              <a href="#masteraccess" className="hover:text-[#F6E27F] whitespace-nowrap">
                {nav.masterAccess}
              </a>
              <a href="#programs" className="hover:text-[#F6E27F] whitespace-nowrap">
                {nav.programs}
              </a>
              <a href="#tokenomics" className="hover:text-[#F6E27F] whitespace-nowrap">
                {nav.tokenomics}
              </a>
              <a href="#roadmap" className="hover:text-[#F6E27F] whitespace-nowrap">
                {nav.roadmap}
              </a>
              <a href="#faq" className="hover:text-[#F6E27F] whitespace-nowrap">
                {nav.faq}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-400">{footer.languageLabel}:</span>
              <div className="inline-flex rounded-lg border border-white/10 bg-[#121216] p-1">
                <button
                  type="button"
                  onClick={() => onChangeLanguage('id')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    language === 'id'
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-[#111114] p-6">
            <p className="text-xs font-semibold tracking-wide text-[#F6E27F]">
              {footer.disclaimerTitle}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              {footer.disclaimerBody}
            </p>
          </div>

          <p className="mt-8 text-xs text-zinc-500">{footer.copyright}</p>
        </div>
      </footer>
    </>
  );
}
