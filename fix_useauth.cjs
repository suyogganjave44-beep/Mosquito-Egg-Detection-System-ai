const fs = require('fs');
let content = fs.readFileSync('src/hooks/useAuth.ts', 'utf8');

const elseBlock = `          } else {
            // Fallback for guest or new user without doc
            let fallbackRole = 'USER';
            if (firebaseUser.email?.toLowerCase() === 'suyogganjave44@gmail.com' || firebaseUser.email?.toLowerCase() === 'admin12@gmail.com') {
              fallbackRole = 'ADMIN';
              // Optionally create the doc here
              try {
                const { setDoc } = require('firebase/firestore');
                await setDoc(docRef, {
                  uid: firebaseUser.uid,
                  name: firebaseUser.displayName || 'Admin',
                  email: firebaseUser.email,
                  role: 'ADMIN',
                  createdAt: new Date().toISOString(),
                  location: ''
                });
              } catch(e) { console.log(e); }
            }
            
            setUser({
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'Guest User',
              email: firebaseUser.email || '',
              role: fallbackRole as Role,
              location: ''
            });
            setIsAuthenticated(true);
          }`;

content = content.replace(/          } else {\s*\/\/ Fallback for guest or new user without doc\s*setUser\({[\s\S]*?\}\);\s*setIsAuthenticated\(true\);\s*}/, elseBlock);

// Replace require('firebase/firestore') with direct import since it's an ES module.
// Actually, setDoc is already imported or can be imported.
content = content.replace("import { doc, getDoc, updateDoc } from 'firebase/firestore';", "import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';");
content = content.replace("const { setDoc } = require('firebase/firestore');", "");

fs.writeFileSync('src/hooks/useAuth.ts', content);
