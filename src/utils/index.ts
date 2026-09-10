import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Risk calculation logic
export function calculateRisk(
  temperature: number,
  humidity: number,
  rainfall: number,
  caseData: number
) {
  // T = Temperature Score
  let tScore = 0;
  if (temperature >= 18 && temperature <= 25) tScore = 100;
  else if (temperature > 25 && temperature <= 35) tScore = 55;
  else if (temperature > 35 && temperature <= 42) tScore = 20;
  else tScore = 0;

  // H = Humidity Score (100 * H / 90), clamp 0-100
  let hScore = Math.min(100, Math.max(0, (100 * humidity) / 90));

  // R = Rainfall Score (Normalized, assuming max ~ 200mm for high risk)
  let rScore = Math.min(100, Math.max(0, (100 * rainfall) / 200));

  // D = Dengue Case Score (Normalized, assuming max ~ 50 cases)
  let dScore = Math.min(100, Math.max(0, (100 * caseData) / 50));

  // Risk = 0.25T + 0.25H + 0.25R + 0.25D
  const risk = 0.25 * tScore + 0.25 * hScore + 0.25 * rScore + 0.25 * dScore;

  const clampedRisk = Math.min(100, Math.max(0, risk));

  let level: "LOW" | "MEDIUM" | "HIGH" = "LOW";
  if (clampedRisk >= 61) level = "HIGH";
  else if (clampedRisk >= 31) level = "MEDIUM";
  else level = "LOW";

  return {
    score: Math.round(clampedRisk),
    level,
    breakdown: {
      temperature: Math.round(tScore),
      humidity: Math.round(hScore),
      rainfall: Math.round(rScore),
      caseData: Math.round(dScore),
    },
  };
}
