const fs = require('fs');
for (const file of ['src/pages/user/Report.tsx', 'src/pages/user/Camera.tsx']) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/@ts-ignore/g, '{/* @ts-expect-error */}');
  fs.writeFileSync(file, content);
}
