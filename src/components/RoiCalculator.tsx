import { useMemo, useState } from 'react';
import { calculateRoi, ROI_PRESETS, type RoiInputs } from '../utils/roi';
import { formatFullNumber, formatUsd } from '../utils/format';

export function RoiCalculator() {
  const [inputs, setInputs] = useState<RoiInputs>({
    teamSize: 12,
    hoursSavedPerWeek: 5,
    hourlyRateUsd: 85,
  });

  const result = useMemo(() => calculateRoi(inputs), [inputs]);

  const updateField = (field: keyof RoiInputs, rawValue: string) => {
    const parsed = Number(rawValue);
    if (rawValue === '') {
      setInputs((prev) => ({ ...prev, [field]: 0 }));
      return;
    }
    if (!Number.isFinite(parsed)) {
      return;
    }
    const maxMap: Record<keyof RoiInputs, number> = {
      teamSize: 1000,
      hoursSavedPerWeek: 40,
      hourlyRateUsd: 500,
    };
    setInputs((prev) => ({
      ...prev,
      [field]: Math.min(Math.max(parsed, 0), maxMap[field]),
    }));
  };

  return (
    <section id="roi-calculator" className="border-b border-[#222B36] bg-[#0D1218] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">Interactive estimator</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
            AI Workflow ROI Calculator
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA7B8] sm:text-base">
            Model the annual productivity dividend across your engineering, product, or operations team using conservative weekly time-savings assumptions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Inputs Panel */}
          <div className="rounded-xl border border-[#222B36] bg-[#11161D] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222B36] pb-5">
              <span className="text-sm font-medium text-[#E2E8F0]">Quick team presets</span>
              <div className="flex flex-wrap gap-2">
                {ROI_PRESETS.map((preset) => {
                  const isActive =
                    inputs.teamSize === preset.inputs.teamSize &&
                    inputs.hoursSavedPerWeek === preset.inputs.hoursSavedPerWeek &&
                    inputs.hourlyRateUsd === preset.inputs.hourlyRateUsd;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setInputs(preset.inputs)}
                      className={`h-9 rounded-md border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                        isActive
                          ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-[#F1F5F9]'
                          : 'border-[#2A3544] bg-[#0D1218] text-[#9AA7B8] hover:border-[#313E4E] hover:text-[#F1F5F9]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 space-y-8">
              {/* Team Size */}
              <div>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="roi-team-size" className="text-sm font-medium text-[#F1F5F9]">
                    Team Size (people)
                  </label>
                  <input
                    id="roi-team-size"
                    type="number"
                    min={1}
                    max={1000}
                    step={1}
                    value={inputs.teamSize}
                    onChange={(event) => updateField('teamSize', event.target.value)}
                    className="h-10 w-24 rounded-md border border-[#2A3544] bg-[#0B0F14] px-3 text-right font-mono text-sm tabular-nums text-[#F1F5F9] focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25"
                  />
                </div>
                <input
                  aria-label="Team Size slider"
                  type="range"
                  min={1}
                  max={250}
                  step={1}
                  value={Math.min(inputs.teamSize, 250)}
                  onChange={(event) => updateField('teamSize', event.target.value)}
                  className="radar-slider mt-3"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-[#7B8A9E]">
                  <span>1</span>
                  <span>250+</span>
                </div>
              </div>

              {/* Hours Saved / Week */}
              <div>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="roi-hours-week" className="text-sm font-medium text-[#F1F5F9]">
                    Hours Saved / Week (per person)
                  </label>
                  <input
                    id="roi-hours-week"
                    type="number"
                    min={0}
                    max={40}
                    step={0.5}
                    value={inputs.hoursSavedPerWeek}
                    onChange={(event) => updateField('hoursSavedPerWeek', event.target.value)}
                    className="h-10 w-24 rounded-md border border-[#2A3544] bg-[#0B0F14] px-3 text-right font-mono text-sm tabular-nums text-[#F1F5F9] focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25"
                  />
                </div>
                <input
                  aria-label="Hours saved per week slider"
                  type="range"
                  min={0}
                  max={20}
                  step={0.5}
                  value={Math.min(inputs.hoursSavedPerWeek, 20)}
                  onChange={(event) => updateField('hoursSavedPerWeek', event.target.value)}
                  className="radar-slider mt-3"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-[#7B8A9E]">
                  <span>0 hrs</span>
                  <span>20 hrs</span>
                </div>
              </div>

              {/* Avg Hourly Rate (USD) */}
              <div>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="roi-hourly-rate" className="text-sm font-medium text-[#F1F5F9]">
                    Avg Hourly Rate (USD)
                  </label>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-[#7B8A9E]"
                    >
                      $
                    </span>
                    <input
                      id="roi-hourly-rate"
                      type="number"
                      min={1}
                      max={500}
                      step={5}
                      value={inputs.hourlyRateUsd}
                      onChange={(event) => updateField('hourlyRateUsd', event.target.value)}
                      className="h-10 w-28 rounded-md border border-[#2A3544] bg-[#0B0F14] pl-7 pr-3 text-right font-mono text-sm tabular-nums text-[#F1F5F9] focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25"
                    />
                  </div>
                </div>
                <input
                  aria-label="Average hourly rate slider"
                  type="range"
                  min={20}
                  max={250}
                  step={5}
                  value={Math.min(Math.max(inputs.hourlyRateUsd, 20), 250)}
                  onChange={(event) => updateField('hourlyRateUsd', event.target.value)}
                  className="radar-slider mt-3"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-[#7B8A9E]">
                  <span>$20/hr</span>
                  <span>$250/hr</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-[#2A3544] bg-[#11161D] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#9AA7B8]">Annual Dollars Saved</p>
              <p
                data-testid="roi-annual-savings"
                className="mt-2 font-mono text-4xl font-medium tracking-tight tabular-nums text-[#38BDF8] sm:text-5xl"
              >
                {formatUsd(result.annualDollarsSaved)}
              </p>

              <div className="mt-8 border-t border-[#222B36] pt-6">
                <p className="text-sm font-medium text-[#9AA7B8]">Hours Reclaimed / Year</p>
                <p
                  data-testid="roi-annual-hours"
                  className="mt-1.5 font-mono text-3xl font-medium tabular-nums text-[#F1F5F9]"
                >
                  {formatFullNumber(result.annualHoursReclaimed)} hrs
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-[#222B36] pt-6">
                <div>
                  <dt className="text-xs text-[#7B8A9E]">Monthly Savings</dt>
                  <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#F1F5F9]">
                    {formatUsd(result.monthlyDollarsSaved)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#7B8A9E]">Equivalent FTE</dt>
                  <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#F1F5F9]">
                    {result.equivalentFte.toFixed(1)}
                  </dd>
                </div>
              </dl>

              {/* Reclaimed Capacity Visual Bar */}
              <div className="mt-6 border-t border-[#222B36] pt-5">
                <div className="flex items-center justify-between text-xs text-[#9AA7B8]">
                  <span>Team capacity reclaimed</span>
                  <span className="font-mono tabular-nums text-[#F1F5F9]">
                    {result.capacityReclaimedPct.toFixed(1)}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Team capacity reclaimed percentage"
                  aria-valuenow={result.capacityReclaimedPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#222B36]"
                >
                  <div
                    className="h-full rounded-full bg-[#38BDF8] transition-all duration-150"
                    style={{ width: `${Math.min(result.capacityReclaimedPct, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] leading-relaxed text-[#7B8A9E]">
              Formula: {inputs.teamSize} people × {inputs.hoursSavedPerWeek} hrs/wk × 52 wks × ${inputs.hourlyRateUsd}/hr
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
