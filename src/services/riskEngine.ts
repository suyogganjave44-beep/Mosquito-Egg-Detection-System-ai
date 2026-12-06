/**
 * FORMULA: Risk = 0.25T + 0.25H + 0.25R + 0.25D
 * This follows the official requirement for Mosquito Breeding Risk Estimation.
 */
export const calculateRiskScore = (data: {
  temp: number;
  humidity: number;
  rainfall: number;
  caseData: number;
}) => {
  const T = data.temp >= 18 && data.temp <= 25 ? 100 : data.temp > 25 && data.temp <= 35 ? 55 : 20;
  const H = Math.min(100, (100 * data.humidity) / 90);
  const R = Math.min(100, data.rainfall * 2.5);
  const D = Math.min(100, data.caseData); // Dengue/Case data contribution

  const score = Math.round((0.25 * T) + (0.25 * H) + (0.25 * R) + (0.25 * D));
  
  return {
    score,
    level: score <= 30 ? 'LOW' : score <= 60 ? 'MEDIUM' : 'HIGH',
    breakdown: { temperature: T, humidity: H, rainfall: R, dengueCases: D }
  };
};
