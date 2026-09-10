import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { AuditActionType, AuditModule } from '../types';

export interface AuditLogParams {
  adminId: string;
  adminName: string;
  adminEmail: string;
  actionType: AuditActionType;
  module: AuditModule;
  recordId?: string;
  description: string;
  previousValue?: string;
  newValue?: string;
  location?: string;
  reason?: string;
}

export const logAdminAction = async (params: AuditLogParams) => {
  try {
    const adminActionsRef = collection(db, 'adminActions');
    await addDoc(adminActionsRef, {
      ...params,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Failed to log admin action:', error);
  }
};
