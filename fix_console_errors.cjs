const fs = require('fs');

function replaceInFile(filePath) {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/console\.error\(err\);/g, 'console.warn(err.code || err.message);');
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${filePath}`);
  }
}

replaceInFile('src/pages/user/Report.tsx');
replaceInFile('src/pages/auth/Register.tsx');
replaceInFile('src/pages/auth/Login.tsx');
replaceInFile('src/pages/admin/AdminRiskAreas.tsx');
