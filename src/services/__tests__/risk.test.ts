import { describe, it, expect } from 'vitest';
import { calculateRiskScore } from '../riskEngine';

describe('Logic Test', () => {
  it('checks high risk', () => {
    const res = calculateRiskScore({ temp: 22, humidity: 90, rainfall: 40, caseData: 100 });
    expect(res.level).toBe('HIGH');
  });
});
