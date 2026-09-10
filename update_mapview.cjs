const fs = require('fs');

let mapview = fs.readFileSync('src/pages/user/MapView.tsx', 'utf8');

// 1. Update imports
mapview = mapview.replace(
  "import { fetchRiskAreas } from '../../services/firebaseService';",
  "import { fetchRiskAreas, fetchReports } from '../../services/firebaseService';"
);

// 2. Add properties to RiskArea dynamically or just cast
// Let's modify the loadAreas function
const loadAreasOld = `
  useEffect(() => {
    const loadAreas = async () => {
      setIsLoading(true);
      try {
        const data = await fetchRiskAreas();
        setAreas(data.length > 0 ? data : DEMO_RISK_AREAS);
      } catch (error) {
        setAreas(DEMO_RISK_AREAS);
      } finally {
        setIsLoading(false);
      }
    };
    loadAreas();
  }, []);
`;

const loadAreasNew = `
  useEffect(() => {
    const loadAreas = async () => {
      setIsLoading(true);
      try {
        const [areasData, reportsData] = await Promise.all([
          fetchRiskAreas(),
          fetchReports()
        ]);
        
        let merged = [...(areasData.length > 0 ? areasData : DEMO_RISK_AREAS)];
        
        // Map reports to risk areas to show them on the map
        const reportAreas = reportsData.map(r => ({
          id: r.id,
          name: r.locationName || 'User Report',
          state: 'User Submitted',
          district: r.problemType,
          riskScore: r.riskScore,
          riskLevel: r.riskScore >= 70 ? 'HIGH' : r.riskScore >= 40 ? 'MEDIUM' : 'LOW',
          mainFactor: r.description || r.problemType,
          verifiedReports: 1,
          lastUpdated: r.date,
          latitude: r.latitude,
          longitude: r.longitude,
          photoUrl: r.photoUrl
        }));

        setAreas([...reportAreas, ...merged]);
      } catch (error) {
        console.error(error);
        setAreas(DEMO_RISK_AREAS);
      } finally {
        setIsLoading(false);
      }
    };
    loadAreas();
  }, []);
`;

mapview = mapview.replace(loadAreasOld.trim(), loadAreasNew.trim());

// 3. Display photo if it exists
const displayPrecautionsOld = `{selectedArea.precautions && (
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Recommended Precautions</h3>
                    <p className="text-sm text-blue-900">{selectedArea.precautions}</p>
                  </div>
                )}`;

const displayPrecautionsNew = `{/* @ts-ignore */}
                {selectedArea.photoUrl && (
                  <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 mt-2">
                    {/* @ts-ignore */}
                    <img src={selectedArea.photoUrl} alt="Report" className="w-full h-40 object-cover" />
                  </div>
                )}
                {selectedArea.precautions && (
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mt-2">
                    <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Recommended Precautions</h3>
                    <p className="text-sm text-blue-900">{selectedArea.precautions}</p>
                  </div>
                )}`;

mapview = mapview.replace(displayPrecautionsOld.trim(), displayPrecautionsNew.trim());

fs.writeFileSync('src/pages/user/MapView.tsx', mapview);
