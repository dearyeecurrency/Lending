import {useState} from 'react';
import {BossXContent} from '../content/bossxContent';

interface RoadmapSectionProps {
  roadmap: BossXContent['roadmap'];
}

export function RoadmapSection({roadmap}: RoadmapSectionProps) {
  const [filter, setFilter] = useState<'all' | 'active' | 'upcoming'>('all');

  const filteredPhases = roadmap.phases.filter((phase) => {
    if (filter === 'all') return true;
    if (filter === 'active') {
      return phase.statusKey === 'completed' || phase.statusKey === 'active';
    }
    return phase.statusKey === 'upcoming';
  });

  return (
    <section id="roadmap" className="border-b border-white/10 bg-[#0C0C0F] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D4AF37]">{roadmap.sectionLabel}</p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              {roadmap.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">{roadmap.lead}</p>
          </div>

          <div
            role="group"
            aria-label={roadmap.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#121216] p-1 self-start"
          >
            {(
              [
                {key: 'all', label: roadmap.filters.all},
                {key: 'active', label: roadmap.filters.active},
                {key: 'upcoming', label: roadmap.filters.upcoming},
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredPhases.map((item) => (
            <article
              key={item.phase}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono font-semibold text-[#F6E27F]">
                    {item.phase}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      item.statusKey === 'upcoming'
                        ? 'text-zinc-300'
                        : 'font-medium text-[#D4AF37]'
                    }
                  >
                    {item.statusLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {item.summary}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                {item.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <span aria-hidden="true" className="font-mono text-[#D4AF37]">
                      —
                    </span>
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
