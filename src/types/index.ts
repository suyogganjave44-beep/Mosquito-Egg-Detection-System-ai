export type Role = 'USER' | 'ADMIN';

export type User = {
  uid: string;
  name: string;
  email: string;
  role: Role;
  location: string;
};

export type ReportStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'RESOLVED';

export type ReportType = 
  | 'Stagnant Water'
  | 'Open Drain'
  | 'Water Container'
  | 'Water-filled Tire'
  | 'Garbage'
  | 'Other';

export type Report = {
  id: string;
  userId: string;
  userName: string;
  photoUrl: string;
  locationName: string;
  latitude: number;
  longitude: number;
  problemType: ReportType;
  description: string;
  status: ReportStatus;
  date: string;
  riskScore: number;
  aiObservation: string;
};

export type EnvironmentalData = {
  location: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  recentRainfall: number;
  caseData: number;
  timestamp: string;
  source: string;
  isLive: boolean;
};

export type Alert = {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'HIGH_RISK' | 'INCREASE' | 'RAINFALL' | 'REPORT' | 'STATUS_CHANGE';
  read: boolean;
};

export type RiskArea = {
  id: string;
  name: string;
  state: string;
  district: string;
  riskScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  mainFactor: string;
  verifiedReports: number;
  lastUpdated: string;
  latitude: number;
  longitude: number;
  temperature?: number;
  humidity?: number;
  rainfall?: number;
  dengueCases?: number;
  precautions?: string;
  photoUrl?: string;
};
