export interface RoiInputs {
  teamSize: number;
  hoursSavedPerWeek: number;
  hourlyRateUsd: number;
}

export interface RoiResult {
  annualHoursReclaimed: number;
  annualDollarsSaved: number;
  monthlyDollarsSaved: number;
  weeklyDollarsSaved: number;
  capacityReclaimedPct: number;
  equivalentFte: number;
}

export const WEEKS_PER_YEAR = 52;
export const STANDARD_WORK_HOURS_PER_YEAR = 2080;

export function sanitizePositiveNumber(value: number, fallback: number, max: number): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return fallback;
  }
  return Math.min(Math.max(value, 0), max);
}

export function calculateRoi(inputs: RoiInputs): RoiResult {
  const teamSize = sanitizePositiveNumber(inputs.teamSize, 0, 10000);
  const hoursSavedPerWeek = sanitizePositiveNumber(inputs.hoursSavedPerWeek, 0, 40);
  const hourlyRateUsd = sanitizePositiveNumber(inputs.hourlyRateUsd, 0, 1000);

  const weeklyHours = teamSize * hoursSavedPerWeek;
  const annualHoursReclaimed = Math.round(weeklyHours * WEEKS_PER_YEAR);
  const weeklyDollarsSaved = Math.round(weeklyHours * hourlyRateUsd);
  const annualDollarsSaved = Math.round(weeklyHours * WEEKS_PER_YEAR * hourlyRateUsd);
  const monthlyDollarsSaved = Math.round(annualDollarsSaved / 12);

  const totalTeamHoursPerYear = teamSize * STANDARD_WORK_HOURS_PER_YEAR;
  const capacityReclaimedPct =
    totalTeamHoursPerYear > 0
      ? Math.min(Math.round((annualHoursReclaimed / totalTeamHoursPerYear) * 1000) / 10, 100)
      : 0;

  const equivalentFte =
    STANDARD_WORK_HOURS_PER_YEAR > 0
      ? Math.round((annualHoursReclaimed / STANDARD_WORK_HOURS_PER_YEAR) * 10) / 10
      : 0;

  return {
    annualHoursReclaimed,
    annualDollarsSaved,
    monthlyDollarsSaved,
    weeklyDollarsSaved,
    capacityReclaimedPct,
    equivalentFte,
  };
}

export const ROI_PRESETS: Array<{ label: string; inputs: RoiInputs }> = [
  { label: 'Startup (5)', inputs: { teamSize: 5, hoursSavedPerWeek: 5, hourlyRateUsd: 80 } },
  { label: 'Scale-up (25)', inputs: { teamSize: 25, hoursSavedPerWeek: 6, hourlyRateUsd: 95 } },
  { label: 'Enterprise (100)', inputs: { teamSize: 100, hoursSavedPerWeek: 4, hourlyRateUsd: 110 } },
];
