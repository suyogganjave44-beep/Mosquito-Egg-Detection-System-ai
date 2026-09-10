const fs = require('fs');

const content = `import { collection, addDoc, getDocs, doc, setDoc, query, orderBy, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Report, RiskArea } from '../types';

// Helper to compress image to base64 so it fits within Firestore document limit
const compressImage = (base64Str, maxWidth = 600, maxHeight = 600) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64Str;
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxWidth) {
          height *= maxWidth / width;
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width *= maxHeight / height;
          height = maxHeight;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.5));
    };
    img.onerror = () => resolve(base64Str); // Fallback to original if error
  });
};

export const uploadImage = async (dataUrl: string, userId: string): Promise<string> => {
  // Instead of Firebase Storage, we just compress and return the base64 string 
  // so it gets saved directly to Firestore! No billing required.
  const compressed = await compressImage(dataUrl);
  return compressed;
};

export const submitReport = async (reportData: Omit<Report, 'id' | 'date'>) => {
  const reportsRef = collection(db, 'reports');
  const docRef = await addDoc(reportsRef, {
    ...reportData,
    date: serverTimestamp()
  });
  return docRef.id;
};

export const fetchReports = async (): Promise<Report[]> => {
  const reportsRef = collection(db, 'reports');
  const q = query(reportsRef, orderBy('date', 'desc'));
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      date: data.date?.toDate?.()?.toISOString() || new Date().toISOString()
    } as Report;
  });
};

export const fetchRiskAreas = async (): Promise<RiskArea[]> => {
  const areasRef = collection(db, 'riskAreas');
  const snapshot = await getDocs(areasRef);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      lastUpdated: data.lastUpdated?.toDate?.()?.toISOString() || new Date().toISOString()
    } as RiskArea;
  });
};
`;

fs.writeFileSync('src/services/firebaseService.ts', content);
