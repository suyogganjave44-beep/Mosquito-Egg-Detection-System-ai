const fs = require('fs');
let content = fs.readFileSync('src/pages/admin/AdminRiskAreas.tsx', 'utf8');

content = content.replace(
  "import { collection, addDoc, getDocs } from 'firebase/firestore';",
  "import { collection, addDoc, getDocs } from 'firebase/firestore';\nimport { logAdminAction } from '../../services/auditService';"
);

// handleAdd function
const newHandleAdd = `  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'ADMIN') return;
    setIsAdding(true);
    try {
      const docRef = await addDoc(collection(db, 'riskAreas'), {
        ...formData,
        verifiedReports: 0,
        lastUpdated: new Date().toISOString()
      });
      await loadAreas();
      
      // Log audit
      logAdminAction({
        adminId: user.uid,
        adminName: user.name,
        adminEmail: user.email,
        actionType: 'Risk area added',
        module: 'Risk Areas',
        recordId: docRef.id,
        description: \`Added new risk area: \${formData.name}\`,
        newValue: JSON.stringify(formData),
        location: formData.name
      });
      
      setFormData({
        name: '', state: '', district: '', riskScore: 50, riskLevel: 'MEDIUM', mainFactor: '', latitude: 0, longitude: 0
      });
    } catch (err: any) {
      console.warn(err.code || err.message);
    } finally {
      setIsAdding(false);
    }
  };`;

content = content.replace(
  /const handleAdd = async \(e: React\.FormEvent\) => \{[\s\S]*?\}\s*?\};\s*const seedDemoData =/,
  newHandleAdd + '\n\n  const seedDemoData ='
);

fs.writeFileSync('src/pages/admin/AdminRiskAreas.tsx', content);
