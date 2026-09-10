const fs = require('fs');

let content = fs.readFileSync('src/data/demo.ts', 'utf8');

const newRiskAreas = `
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
`;

content = content.replace(/export const DEMO_RISK_AREAS: RiskArea\[\] = \[[\s\S]*?\];/g, newRiskAreas.trim());
fs.writeFileSync('src/data/demo.ts', content);
