import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCt7SP8Di9RVRhSlwbSOnG00xbhstutPc8",
  authDomain: "gen-lang-client-0685815376.firebaseapp.com",
  projectId: "gen-lang-client-0685815376",
  storageBucket: "gen-lang-client-0685815376.firebasestorage.app",
  messagingSenderId: "53641963268",
  appId: "1:53641963268:web:ff74dd8285d8db0fa6d251"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app, "ai-studio-d9774195-3cd2-4691-9795-f2c32abb5c83");

const demoRiskAreas = [
  {
    name: "Kothrud",
    state: "Maharashtra",
    district: "Pune",
    riskScore: 85,
    riskLevel: "HIGH",
    mainFactor: "Recent Rainfall & High Case Data",
    verifiedReports: 12,
    lastUpdated: new Date().toISOString(),
    latitude: 18.5362,
    longitude: 73.8055,
  },
  {
    name: "Baner",
    state: "Maharashtra",
    district: "Pune",
    riskScore: 65,
    riskLevel: "HIGH",
    mainFactor: "Stagnant Water Reports",
    verifiedReports: 8,
    lastUpdated: new Date().toISOString(),
    latitude: 18.5590,
    longitude: 73.7868,
  },
  {
    name: "Wakad",
    state: "Maharashtra",
    district: "Pune",
    riskScore: 45,
    riskLevel: "MEDIUM",
    mainFactor: "Humidity",
    verifiedReports: 2,
    lastUpdated: new Date().toISOString(),
    latitude: 18.5987,
    longitude: 73.7688,
  },
  {
    name: "Shivajinagar",
    state: "Maharashtra",
    district: "Pune",
    riskScore: 25,
    riskLevel: "LOW",
    mainFactor: "Temperature",
    verifiedReports: 0,
    lastUpdated: new Date().toISOString(),
    latitude: 18.5314,
    longitude: 73.8446,
  }
];

async function seed() {
  const areasRef = collection(db, 'riskAreas');
  const existing = await getDocs(areasRef);
  if (existing.empty) {
    for (const area of demoRiskAreas) {
      await addDoc(areasRef, area);
    }
    console.log('Seeded risk areas');
  } else {
    console.log('Risk areas already exist');
  }
  process.exit(0);
}
seed();
