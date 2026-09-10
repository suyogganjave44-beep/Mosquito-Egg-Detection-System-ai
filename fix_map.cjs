const fs = require('fs');

let content = fs.readFileSync('src/pages/user/MapView.tsx', 'utf8');

const riskColorFunc = `
const getRiskAreaColor = (level: string) => {
  if (level === 'HIGH') return { color: '#ef4444', fillColor: '#ef4444' };
  if (level === 'MEDIUM') return { color: '#f59e0b', fillColor: '#f59e0b' };
  return { color: '#22c55e', fillColor: '#22c55e' };
};
`;

if (!content.includes('getRiskAreaColor')) {
  content = content.replace('export function MapView', riskColorFunc + '\nexport function MapView');
}

const originalMap = `
            {filteredAreas.map((area) => (
              <Marker
                key={area.id}
                position={[area.latitude, area.longitude]}
                icon={createCustomIcon(area.riskLevel, selectedArea?.id === area.id)}
                eventHandlers={{
                  click: () => setSelectedArea(area),
                }}
              />
            ))}
`;

const newMap = `
            {filteredAreas.map((area) => (
              <React.Fragment key={area.id}>
                <Circle 
                  center={[area.latitude, area.longitude]}
                  radius={30000}
                  pathOptions={{
                    ...getRiskAreaColor(area.riskLevel),
                    fillOpacity: 0.25,
                    weight: 2
                  }}
                  eventHandlers={{
                    click: () => setSelectedArea(area),
                  }}
                />
                <Marker
                  position={[area.latitude, area.longitude]}
                  icon={createCustomIcon(area.riskLevel, selectedArea?.id === area.id)}
                  eventHandlers={{
                    click: () => setSelectedArea(area),
                  }}
                />
              </React.Fragment>
            ))}
`;

content = content.replace(originalMap.trim(), newMap.trim());
fs.writeFileSync('src/pages/user/MapView.tsx', content);

