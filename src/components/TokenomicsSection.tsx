import {ArrowDown, ArrowRight, CheckCircle2, Clock, RefreshCw, Wallet} from 'lucide-react';
import {useState} from 'react';
import {BossXContent} from '../content/bossxContent';
import {ResilientImage} from './ResilientImage';

interface TokenomicsSectionProps {
  tokenomics: BossXContent['tokenomics'];
}

const MAX_SUPPLY = 100_000_000;
const INITIAL_SUPPLY = 1_000_000;
const CONTRACT_RESERVE = 99_000_000;
const SECONDS_PER_MONTH = 30 * 86400;
const EMISSION_PER_VALIDATOR_PER_SEC = 0.0005;

export function TokenomicsSection({tokenomics}: TokenomicsSectionProps) {
  const [validators, setValidators] = useState(2500);
  const [months, setMonths] = useState(12);

  const rawMinted = Math.round(
    validators * months * SECONDS_PER_MONTH * EMISSION_PER_VALIDATOR_PER_SEC,
  );
  const mintedFromContract = Math.min(CONTRACT_RESERVE, rawMinted);
  const remainingLocked = CONTRACT_RESERVE - mintedFromContract;
  const totalCirculating = INITIAL_SUPPLY + mintedFromContract;

  const initialPct = (INITIAL_SUPPLY / MAX_SUPPLY) * 100;
  const mintedPct = (mintedFromContract / MAX_SUPPLY) * 100;
  const circulatingPct = (totalCirculating / MAX_SUPPLY) * 100;

  return (
    <section id="tokenomics" className="border-b border-white/10 bg-[#09090B] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#111114]">
              <ResilientImage
                src="/src/assets/images/bossx_vault_contract_1796538880901.jpg"
                alt={tokenomics.imageAlt}
                fallbackTitle="99M Smart Contract Vault"
                className="h-full w-full object-cover aspect-[4/3] lg:aspect-auto"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-[#D4AF37]">
                {tokenomics.sectionLabel}
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{textWrap: 'balance'}}
              >
                {tokenomics.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {tokenomics.lead}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {tokenomics.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-[#121216] p-5"
                >
                  <p className="text-xs font-medium text-zinc-400">{stat.label}</p>
                  <p className="mt-2 font-mono text-base font-semibold text-[#F6E27F] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#111114] p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-white">
              {tokenomics.smartContractTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {tokenomics.smartContractBody}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111114] p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#F6E27F]">
              {tokenomics.scarcityTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {tokenomics.scarcityBody}
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-[#D4AF37]/30 bg-[#111114] p-6 sm:p-8">
          <div className="max-w-3xl border-b border-white/10 pb-6">
            <h3
              className="font-display text-2xl font-semibold text-white"
              style={{textWrap: 'balance'}}
            >
              {tokenomics.claimLifecycle.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {tokenomics.claimLifecycle.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {tokenomics.claimLifecycle.stages.map((stage, idx) => {
              const Icon = idx === 0 ? Clock : idx === 1 ? RefreshCw : Wallet;
              return (
                <div
                  key={stage.step}
                  className={`relative flex flex-col justify-between rounded-xl border p-6 ${
                    stage.isOnChain
                      ? 'border-[#D4AF37]/60 bg-gradient-to-b from-[#1A160B] to-[#0B0B0E]'
                      : 'border-white/10 bg-[#0B0B0E]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-2xl font-bold tabular-nums ${
                          stage.isOnChain ? 'gold-gradient-text' : 'text-zinc-500'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          stage.isOnChain
                            ? 'border-[#D4AF37]/50 bg-[#231D0F] text-[#F6E27F]'
                            : 'border-white/10 bg-[#151519] text-zinc-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <p
                      className={`mt-4 font-mono text-xs font-semibold ${
                        stage.isOnChain ? 'text-[#F6E27F]' : 'text-zinc-400'
                      }`}
                    >
                      {stage.scope}
                    </p>

                    <h4 className="mt-2 font-display text-lg font-semibold text-white">
                      {stage.title}
                    </h4>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {stage.description}
                    </p>
                  </div>

                  <div
                    className={`mt-5 border-t pt-4 font-mono text-xs font-medium ${
                      stage.isOnChain
                        ? 'border-[#D4AF37]/30 text-[#F6E27F]'
                        : 'border-white/10 text-zinc-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {stage.isOnChain ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F6E27F]" />
                      ) : idx < 2 ? (
                        <ArrowRight className="hidden h-4 w-4 shrink-0 text-zinc-500 lg:inline-block" />
                      ) : null}
                      {!stage.isOnChain && (
                        <ArrowDown className="h-4 w-4 shrink-0 text-zinc-500 lg:hidden" />
                      )}
                      <span>{stage.chainState}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#09090B] p-4">
              <p className="font-mono text-xs text-zinc-400">
                {tokenomics.claimLifecycle.boundaryLeftLabel}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-zinc-200">
                {tokenomics.claimLifecycle.boundaryLeftValue}
              </p>
            </div>
            <div className="rounded-lg border border-[#D4AF37]/40 bg-[#14110A] p-4">
              <p className="font-mono text-xs text-[#D4AF37]">
                {tokenomics.claimLifecycle.boundaryRightLabel}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F6E27F]">
                {tokenomics.claimLifecycle.boundaryRightValue}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-[#D4AF37]/30 bg-[#111114] p-6 sm:p-8">
          <div className="max-w-3xl">
            <h3 className="font-display text-2xl font-semibold text-white">
              {tokenomics.explorer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {tokenomics.explorer.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="validators-slider" className="font-medium text-zinc-300">
                  {tokenomics.explorer.validatorsLabel}
                </label>
                <span className="font-mono font-semibold text-[#F6E27F] tabular-nums">
                  {validators.toLocaleString('en-US')}
                </span>
              </div>
              <input
                id="validators-slider"
                type="range"
                min="250"
                max="15000"
                step="250"
                value={validators}
                onChange={(e) => setValidators(Number(e.target.value))}
                className="mt-2 w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="months-slider" className="font-medium text-zinc-300">
                  {tokenomics.explorer.monthsLabel}
                </label>
                <span className="font-mono font-semibold text-[#F6E27F] tabular-nums">
                  {months}
                </span>
              </div>
              <input
                id="months-slider"
                type="range"
                min="1"
                max="60"
                step="1"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="mt-2 w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-7">
            <div className="h-4 w-full overflow-hidden rounded-full border border-white/10 bg-[#09090B] flex">
              <div
                style={{width: `${Math.max(initialPct, 1.2)}%`}}
                className="h-full bg-[#F6E27F]"
                title={tokenomics.explorer.initialPoolLabel}
              />
              <div
                style={{width: `${mintedPct}%`}}
                className="h-full bg-[#B8860B]"
                title={tokenomics.explorer.validatorMintedLabel}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-white/10 bg-[#09090B] p-4">
              <p className="text-xs text-zinc-400">{tokenomics.explorer.initialPoolLabel}</p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-[#F6E27F] tabular-nums">
                {INITIAL_SUPPLY.toLocaleString('en-US')}
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#09090B] p-4">
              <p className="text-xs text-zinc-400">
                {tokenomics.explorer.validatorMintedLabel}
              </p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-white tabular-nums">
                {mintedFromContract.toLocaleString('en-US')}
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#09090B] p-4">
              <p className="text-xs text-zinc-400">
                {tokenomics.explorer.remainingContractLabel}
              </p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-zinc-300 tabular-nums">
                {remainingLocked.toLocaleString('en-US')}
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#09090B] p-4">
              <p className="text-xs text-zinc-400">
                {tokenomics.explorer.circulatingShareLabel}
              </p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-[#F6E27F] tabular-nums">
                {circulatingPct.toFixed(2)}%
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-zinc-400">
            {tokenomics.explorer.note}
          </p>
        </div>
      </div>
    </section>
  );
}
