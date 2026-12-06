import React from 'react';
import { calculateRiskScore } from '../services/riskEngine';

const Dashboard = () => {
  const data = { temp: 24, humidity: 85, rainfall: 30, caseData: 12 }; // Demo Data
  const risk = calculateRiskScore(data);

  return (
    <div className="max-w-md mx-auto">
      <header className="mb-6">
        <h2 className="text-2xl font-bold">Mosquito Breeding Risk</h2>
        <p className="text-sm text-gray-600">Location: Pune, Maharashtra (Live)</p>
      </header>

      <section className="p-4 bg-red-50 rounded-xl border border-red-200 mb-4">
        <h3 className="font-bold text-red-700 uppercase text-xs">Current Risk Status</h3>
        <p className="text-4xl font-black text-red-600">{risk.level}</p>
        <p className="text-sm">Risk Score: {risk.score}/100</p>
      </section>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="p-3 bg-gray-50 rounded shadow-sm">
          <p className="text-xs font-bold text-gray-500">DENGUE CASES</p>
          <p className="text-xl font-bold">{data.caseData}</p>
        </div>
        <div className="p-3 bg-gray-50 rounded shadow-sm">
          <p className="text-xs font-bold text-gray-500">7-DAY FORECAST</p>
          <p className="text-sm font-bold text-green-600">Stable Risk</p>
        </div>
      </div>

      <footer className="mt-10 p-4 bg-yellow-50 border border-yellow-100 rounded text-[10px] text-gray-600 italic">
        "This application provides an estimated environmental risk based on available environmental and reported data. It is not a medical diagnosis and does not guarantee mosquito or dengue prediction."
      </footer>
    </div>
  );
};
export default Dashboard;
