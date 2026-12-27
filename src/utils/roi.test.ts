import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateRoi, sanitizePositiveNumber } from './roi';

test('calculateRoi computes exact annual dollars saved and hours reclaimed', () => {
  const result = calculateRoi({
    teamSize: 10,
    hoursSavedPerWeek: 5,
    hourlyRateUsd: 80,
  });

  // 10 * 5 * 52 = 2,600 hours; 2,600 * 80 = $208,000
  assert.equal(result.annualHoursReclaimed, 2600);
  assert.equal(result.annualDollarsSaved, 208000);
  assert.equal(result.monthlyDollarsSaved, 17333);
  assert.equal(result.weeklyDollarsSaved, 4000);
  assert.equal(result.capacityReclaimedPct, 12.5);
  assert.equal(result.equivalentFte, 1.3);
});

test('calculateRoi handles zero and negative inputs safely', () => {
  const zeroResult = calculateRoi({
    teamSize: 0,
    hoursSavedPerWeek: 5,
    hourlyRateUsd: 100,
  });
  assert.equal(zeroResult.annualHoursReclaimed, 0);
  assert.equal(zeroResult.annualDollarsSaved, 0);
  assert.equal(zeroResult.capacityReclaimedPct, 0);

  const negativeResult = calculateRoi({
    teamSize: -5,
    hoursSavedPerWeek: -2,
    hourlyRateUsd: -50,
  });
  assert.equal(negativeResult.annualHoursReclaimed, 0);
  assert.equal(negativeResult.annualDollarsSaved, 0);
});

test('sanitizePositiveNumber clamps values and handles NaN', () => {
  assert.equal(sanitizePositiveNumber(Number.NaN, 10, 100), 10);
  assert.equal(sanitizePositiveNumber(500, 10, 100), 100);
  assert.equal(sanitizePositiveNumber(-4, 10, 100), 0);
});
