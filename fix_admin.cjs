const fs = require('fs');

function updateAdmin(file) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(
        /firebaseUser\.email\?\.toLowerCase\(\) === 'suyogganjave44@gmail\.com'/g,
        "(firebaseUser.email?.toLowerCase() === 'suyogganjave44@gmail.com' || firebaseUser.email?.toLowerCase() === 'admin12@gmail.com')"
    );
    content = content.replace(
        /user\.email\?\.toLowerCase\(\) === 'suyogganjave44@gmail\.com'/g,
        "(user.email?.toLowerCase() === 'suyogganjave44@gmail.com' || user.email?.toLowerCase() === 'admin12@gmail.com')"
    );
    content = content.replace(
        /email\.toLowerCase\(\) === 'suyogganjave44@gmail\.com'/g,
        "(email.toLowerCase() === 'suyogganjave44@gmail.com' || email.toLowerCase() === 'admin12@gmail.com')"
    );
    fs.writeFileSync(file, content);
}

updateAdmin('src/hooks/useAuth.ts');
updateAdmin('src/pages/auth/Login.tsx');
updateAdmin('src/pages/auth/Register.tsx');
