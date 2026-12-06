import {useState} from 'react';
import {BossXContent} from '../content/bossxContent';

interface EducationSectionProps {
  education: BossXContent['education'];
}

export function EducationSection({education}: EducationSectionProps) {
  const [selectedModelId, setSelectedModelId] = useState<'pow' | 'pos' | 'masteraccess'>('masteraccess');

  const activeModel =
    education.models.find((m) => m.id === selectedModelId) ?? education.models[0];

  return (
    <section id="education" className="border-b border-white/10 bg-[#0C0C0F] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#D4AF37]">{education.sectionLabel}</p>
          <h2
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            {education.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">{education.lead}</p>
        </div>

        <div className="mt-10">
          <div
            role="tablist"
            aria-label={education.sectionLabel}
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#141418] p-1.5"
          >
            {education.models.map((model) => {
              const isSelected = model.id === activeModel.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedModelId(model.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {model.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 rounded-xl border border-white/10 bg-[#121216] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-semibold text-white">
                {activeModel.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                {activeModel.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                {activeModel.points.map((point, index) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-200">
                    <span className="font-mono text-xs font-semibold text-[#D4AF37] pt-0.5 tabular-nums">
                      0{index + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs font-medium text-zinc-400">
                  {education.tableRows[0].aspect}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {activeModel.hardwareCost}
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-xs font-medium text-zinc-400">
                  {education.tableRows[1].aspect}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {activeModel.yieldProfile}
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-xs font-medium text-zinc-400">
                  {education.tableRows[2].aspect}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#F6E27F]">
                  {activeModel.priceRisk}
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-sm leading-relaxed text-zinc-300">
                  {activeModel.keyChallengeOrAdvantage}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="font-display text-xl font-semibold text-white">
            {education.tableTitle}
          </h3>
          <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#111114]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#16161B]">
                  <th className="px-5 py-4 font-semibold text-zinc-300">
                    {education.tableHeaders.aspect}
                  </th>
                  <th className="px-5 py-4 font-semibold text-zinc-300">
                    {education.tableHeaders.pow}
                  </th>
                  <th className="px-5 py-4 font-semibold text-zinc-300">
                    {education.tableHeaders.pos}
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#F6E27F]">
                    {education.tableHeaders.masterAccess}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {education.tableRows.map((row) => (
                  <tr key={row.aspect} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-medium text-white">{row.aspect}</td>
                    <td className="px-5 py-4 text-zinc-400">{row.pow}</td>
                    <td className="px-5 py-4 text-zinc-400">{row.pos}</td>
                    <td className="px-5 py-4 font-medium text-[#F6E27F]">{row.masterAccess}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
