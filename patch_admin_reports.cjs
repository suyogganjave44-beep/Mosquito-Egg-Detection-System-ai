const fs = require('fs');

let content = fs.readFileSync('src/pages/admin/AdminReports.tsx', 'utf8');

// We need to inject useAuth and logAdminAction
content = content.replace(
  "import { fetchReports } from '../../services/firebaseService';",
  "import { fetchReports } from '../../services/firebaseService';\nimport { useAuth } from '../../hooks/useAuth';\nimport { logAdminAction } from '../../services/auditService';"
);

content = content.replace(
  "export function AdminReports() {\n  const [reports, setReports] = useState<Report[]>([]);",
  "export function AdminReports() {\n  const { user } = useAuth();\n  const [reports, setReports] = useState<Report[]>([]);"
);

const handleUpdateStatusContent = `  const handleUpdateStatus = async (reportId: string, newStatus: string) => {
    try {
      const report = reports.find(r => r.id === reportId);
      const previousStatus = report?.status || 'UNKNOWN';

      await updateDoc(doc(db, 'reports', reportId), {
        status: newStatus
      });
      // Optimistically update
      setReports(reports.map(r => r.id === reportId ? { ...r, status: newStatus as any } : r));
      
      // Log audit
      if (user) {
        let actionType = 'Report edited';
        if (newStatus === 'VERIFIED') actionType = 'Report verified';
        else if (newStatus === 'REJECTED') actionType = 'Report rejected';
        else if (newStatus === 'RESOLVED') actionType = 'Report marked resolved';
        
        logAdminAction({
          adminId: user.uid,
          adminName: user.name,
          adminEmail: user.email,
          actionType: actionType as any,
          module: 'Reports',
          recordId: reportId,
          description: \`Changed report status to \${newStatus}\`,
          previousValue: previousStatus,
          newValue: newStatus,
          location: report?.locationName
        });
      }
    } catch (error) {
      console.error("Failed to update report", error);
    }
  };`;

content = content.replace(
  /const handleUpdateStatus = async \(reportId: string, newStatus: string\) => \{[\s\S]*?\};\n/,
  handleUpdateStatusContent + '\n'
);

fs.writeFileSync('src/pages/admin/AdminReports.tsx', content);
