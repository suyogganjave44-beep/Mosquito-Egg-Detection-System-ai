const fs = require('fs');

let content = fs.readFileSync('src/pages/user/Dashboard.tsx', 'utf8');

// remove formatChartDate block
const dateBlock = `
  const formatChartDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };
`;
content = content.replace(dateBlock, '');

// add it before export function Dashboard
content = content.replace('export function Dashboard() {', dateBlock + '\nexport function Dashboard() {');

fs.writeFileSync('src/pages/user/Dashboard.tsx', content);

