const fs = require('fs');

let dash = fs.readFileSync('src/pages/user/Dashboard.tsx', 'utf8');

const oldTrendBlock = `      {/* 7-Day Risk Forecast */}
      <div className="mb-8 bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
        <h2 className="text-sm font-bold text-slate-800 mb-4">7-Day Risk Trend</h2>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">`;

const newTrendBlock = `      {/* 7-Day Risk Forecast */}
      <div className="mb-8 bg-white p-5 rounded-3xl shadow-sm border border-slate-100 relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-bold text-slate-800">7-Day Risk Trend</h2>
          <button onClick={() => navigate('/env-data')} className="text-xs text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full hover:bg-green-100">View Data Store</button>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">`;

if(dash.includes('<h2 className="text-sm font-bold text-slate-800 mb-4">7-Day Risk Trend</h2>')) {
    dash = dash.replace(oldTrendBlock, newTrendBlock);
}


const oldTipsBlock = `      {/* Prevention Tips */}
      <div className="mb-8">
        <h2 className="text-sm font-bold text-slate-800 mb-3 ml-1">Prevention Tips</h2>`;

const newTipsBlock = `      {/* Prevention Tips */}
      <div className="mb-8 relative">
        <div className="flex justify-between items-center mb-3 ml-1">
          <h2 className="text-sm font-bold text-slate-800">Prevention Tips</h2>
          <button onClick={() => navigate('/prevention')} className="text-xs text-blue-600 font-bold px-2 py-1 hover:bg-blue-50 rounded-lg">See All</button>
        </div>`;

if(dash.includes('<h2 className="text-sm font-bold text-slate-800 mb-3 ml-1">Prevention Tips</h2>')) {
    dash = dash.replace(oldTipsBlock, newTipsBlock);
}

fs.writeFileSync('src/pages/user/Dashboard.tsx', dash);
