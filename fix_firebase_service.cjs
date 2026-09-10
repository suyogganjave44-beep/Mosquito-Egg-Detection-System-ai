const fs = require('fs');

const content = `import { collection, addDoc, getDocs, doc, setDoc, query, orderBy, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Report, RiskArea } from '../types';

export const uploadImage = async (dataUrl: string, userId: string): Promise<string> => {
  // Instead of Firebase Storage, we just return a local reference token.
  // The actual photo will be stored in sessionStorage for the demonstration.
  const tempId = 'local_' + Date.now();
  try {
    sessionStorage.setItem(tempId, dataUrl);
  } catch (e) {
    console.warn("Could not save image to sessionStorage (possibly too large).");
  }
  return tempId;
};

export const submitReport = async (reportData: Omit<Report, 'id' | 'date'>) => {
  const reportsRef = collection(db, 'reports');
  
  const docRef = await addDoc(reportsRef, {
    ...reportData,
    date: serverTimestamp()
  });
  
  // If we stored the image under a tempId, let's remap it to the actual docRef.id 
  // so it's reliably associated with this specific report.
  if (reportData.photoUrl && reportData.photoUrl.startsWith('local_')) {
    const dataUrl = sessionStorage.getItem(reportData.photoUrl);
    if (dataUrl) {
      sessionStorage.removeItem(reportData.photoUrl);
      sessionStorage.setItem('report_photo_' + docRef.id, dataUrl);
    }
    // Update the document to point to the canonical local ID
    await updateDoc(doc(db, 'reports', docRef.id), {
      photoUrl: 'report_photo_' + docRef.id
    });
  }

  return docRef.id;
};

export const fetchReports = async (): Promise<Report[]> => {
  const reportsRef = collection(db, 'reports');
  const q = query(reportsRef, orderBy('date', 'desc'));
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    
    // Check if the photo is supposed to be in local session storage
    let photoUrl = data.photoUrl || '';
    if (photoUrl.startsWith('report_photo_')) {
      const localDataUrl = sessionStorage.getItem(photoUrl);
      if (localDataUrl) {
        photoUrl = localDataUrl;
      } else {
        // If it's missing from this session, we can't show it, so clear it out or show a placeholder.
        photoUrl = ''; 
      }
    }

    return {
      id: doc.id,
      ...data,
      photoUrl,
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
