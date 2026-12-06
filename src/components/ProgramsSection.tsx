import {useState} from 'react';
import {BossXContent} from '../content/bossxContent';

interface ProgramsSectionProps {
  programs: BossXContent['programs'];
}

export function ProgramsSection({programs}: ProgramsSectionProps) {
  const [filter, setFilter] = useState<'all' | 'earning' | 'tech'>('all');
  const [selectedId, setSelectedId] = useState<string>(programs.items[0]?.id ?? 'tap-to-earn');

  const filteredItems = programs.items.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const getSpanClass = (index: number) => {
    if (filter !== 'all') {
      return filteredItems.length === 3 ? 'lg:col-span-2' : 'lg:col-span-3';
    }
    if (index === 0 || index === 1 || index === 5 || index === 6) {
      return 'lg:col-span-3';
    }
    return 'lg:col-span-2';
  };

  return (
    <section id="programs" className="border-b border-white/10 bg-[#0C0C0F] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D4AF37]">{programs.sectionLabel}</p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              {programs.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">{programs.lead}</p>
          </div>

          <div
            role="group"
            aria-label={programs.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#141418] p-1 self-start"
          >
            {(
              [
                {key: 'all', label: programs.filters.all},
                {key: 'earning', label: programs.filters.earning},
                {key: 'tech', label: programs.filters.tech},
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#D4AF37] text-[#09090B]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {filteredItems.map((item, idx) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`group flex flex-col justify-between rounded-xl border p-6 text-left transition-colors duration-150 cursor-pointer sm:p-7 ${getSpanClass(
                  idx,
                )} ${
                  isSelected
                    ? 'border-[#D4AF37]/60 bg-[#15151B]'
                    : 'border-white/10 bg-[#111114] hover:border-[#D4AF37]/35'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono font-semibold text-[#F6E27F] tabular-nums">
                      {item.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.subtitle}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-white group-hover:text-[#F6E27F] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
                  {item.pillars.join('  ·  ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
