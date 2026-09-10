import { EnvironmentalData, Report, Alert, RiskArea } from "../types";
import { calculateRisk } from "../utils";

export const DEMO_ENV_DATA: EnvironmentalData = {
  location: "Pune, Maharashtra",
  temperature: 28,
  humidity: 81,
  rainfall: 36,
  recentRainfall: 12,
  caseData: 18,
  timestamp: new Date().toISOString(),
  source: "Demo Meteorological API",
  isLive: false,
};

export const DEMO_REPORTS: Report[] = [
  {
    id: "REP-1234",
    userId: "user-1",
    userName: "Rahul Sharma",
    photoUrl: "https://images.unsplash.com/photo-1587840134446-96b6e4e04918?q=80&w=600&auto=format&fit=crop",
    locationName: "Kothrud, Pune",
    latitude: 18.5362,
    longitude: 73.8055,
    problemType: "Stagnant Water",
    description: "Water accumulated in an empty plot next to the society.",
    status: "PENDING",
    date: new Date(Date.now() - 86400000).toISOString(),
    riskScore: 78,
    aiObservation: "Stagnant water detected. Breeding potential: HIGH",
  },
  {
    id: "REP-1235",
    userId: "user-2",
    userName: "Sneha Patil",
    photoUrl: "https://images.unsplash.com/photo-1605333140505-1a3b1db1eb4b?q=80&w=600&auto=format&fit=crop",
    locationName: "Viman Nagar, Pune",
    latitude: 18.5665,
    longitude: 73.9122,
    problemType: "Water-filled Tire",
    description: "Old tires discarded on the footpath filled with rainwater.",
    status: "VERIFIED",
    date: new Date(Date.now() - 172800000).toISOString(),
    riskScore: 82,
    aiObservation: "Water-filled tires detected. Breeding potential: HIGH",
  }
];

export const DEMO_ALERTS: Alert[] = [
  {
    id: "ALT-1",
    title: "HIGH RISK ALERT",
    message: "High environmental mosquito-breeding risk has been detected in your selected area (Pune).",
    date: new Date().toISOString(),
    type: "HIGH_RISK",
    read: false,
  },
  {
    id: "ALT-2",
    title: "Heavy Rainfall Expected",
    message: "Recent rainfall increases the risk of stagnant water. Please check surroundings.",
    date: new Date(Date.now() - 43200000).toISOString(),
    type: "RAINFALL",
    read: true,
  }
];

export const DEMO_RISK_AREAS: RiskArea[] = [
  {
    id: "RA-1", name: "Pune", state: "Maharashtra", district: "Pune",
    riskScore: 85, riskLevel: "HIGH", mainFactor: "Recent Rainfall & High Case Data",
    verifiedReports: 12, lastUpdated: new Date().toISOString(),
    latitude: 18.5204, longitude: 73.8567,
    temperature: 28, humidity: 81, rainfall: 36, dengueCases: 18, precautions: "Remove stagnant water from containers and tires."
  },
  {
    id: "RA-2", name: "Mumbai", state: "Maharashtra", district: "Mumbai",
    riskScore: 78, riskLevel: "HIGH", mainFactor: "High Humidity & Rainfall",
    verifiedReports: 25, lastUpdated: new Date().toISOString(),
    latitude: 19.0760, longitude: 72.8777,
    temperature: 30, humidity: 88, rainfall: 45, dengueCases: 42, precautions: "Clear open drains and wear long sleeves."
  },
  {
    id: "RA-3", name: "Delhi", state: "Delhi", district: "New Delhi",
    riskScore: 42, riskLevel: "MEDIUM", mainFactor: "Temperature",
    verifiedReports: 5, lastUpdated: new Date().toISOString(),
    latitude: 28.6139, longitude: 77.2090,
    temperature: 35, humidity: 60, rainfall: 5, dengueCases: 8, precautions: "Use mosquito repellents during evening hours."
  },
  {
    id: "RA-4", name: "Bengaluru", state: "Karnataka", district: "Bengaluru Urban",
    riskScore: 65, riskLevel: "HIGH", mainFactor: "Stagnant Water Reports",
    verifiedReports: 18, lastUpdated: new Date().toISOString(),
    latitude: 12.9716, longitude: 77.5946,
    temperature: 26, humidity: 75, rainfall: 22, dengueCases: 15, precautions: "Empty plant saucers and bird baths regularly."
  },
  {
    id: "RA-5", name: "Hyderabad", state: "Telangana", district: "Hyderabad",
    riskScore: 55, riskLevel: "MEDIUM", mainFactor: "Humidity",
    verifiedReports: 10, lastUpdated: new Date().toISOString(),
    latitude: 17.3850, longitude: 78.4867,
    temperature: 32, humidity: 70, rainfall: 15, dengueCases: 12, precautions: "Ensure water storage tanks are tightly covered."
  },
  {
    id: "RA-6", name: "Chennai", state: "Tamil Nadu", district: "Chennai",
    riskScore: 82, riskLevel: "HIGH", mainFactor: "Recent Rainfall",
    verifiedReports: 20, lastUpdated: new Date().toISOString(),
    latitude: 13.0827, longitude: 80.2707,
    temperature: 33, humidity: 85, rainfall: 50, dengueCases: 28, precautions: "Clean blocked gutters and apply mosquito nets."
  },
  {
    id: "RA-7", name: "Kolkata", state: "West Bengal", district: "Kolkata",
    riskScore: 75, riskLevel: "HIGH", mainFactor: "High Humidity & Case Data",
    verifiedReports: 15, lastUpdated: new Date().toISOString(),
    latitude: 22.5726, longitude: 88.3639,
    temperature: 31, humidity: 82, rainfall: 30, dengueCases: 22, precautions: "Maintain clean surroundings and dispose of garbage properly."
  }
];

export const DEMO_FORECAST = Array.from({ length: 7 }).map((_, i) => {
  const date = new Date();
  date.setDate(date.getDate() + i);
  const t = 25 + Math.random() * 10;
  const h = 70 + Math.random() * 20;
  const r = Math.random() * 50;
  const risk = calculateRisk(t, h, r, 20);
  
  return {
    date: date.toISOString(),
    temperature: Math.round(t),
    humidity: Math.round(h),
    rainfall: Math.round(r),
    riskScore: risk.score,
    riskLevel: risk.level,
  };
});
