import React, { useEffect, useState } from 'react';
import { ShieldAlert, CheckCircle, XCircle, Clock, MapPin, Loader2 } from 'lucide-react';
import { fetchReports } from '../../services/firebaseService';
import { useAuth } from '../../hooks/useAuth';
import { logAdminAction } from '../../services/auditService';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { Report } from '../../types';
import { cn } from '../../utils';

export function AdminReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'VERIFIED' | 'REJECTED' | 'RESOLVED'>('PENDING');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setIsLoading(true);
    try {
      const data = await fetchReports();
      setReports(data);
    } catch (error) {
      console.error("Failed to load reports", error);
    } finally {
      setIsLoading(false);
    }
  };

    const handleUpdateStatus = async (reportId: string, newStatus: string) => {
    try {
      const report = reports.find(r => r.id === reportId);
      const previousStatus = report?.status || 'UNKNOWN';

      await updateDoc(doc(db, 'reports', reportId), {
        status: newStatus
      });
      // Optimistically update
      setReports(reports.map(r => r.id === reportId ? { ...r, status: newStatus as any } : r));
      
      // Log audit
      if (user) {
        let actionType = 'Report edited';
        if (newStatus === 'VERIFIED') actionType = 'Report verified';
        else if (newStatus === 'REJECTED') actionType = 'Report rejected';
        else if (newStatus === 'RESOLVED') actionType = 'Report marked resolved';
        
        logAdminAction({
          adminId: user.uid,
          adminName: user.name,
          adminEmail: user.email,
          actionType: actionType as any,
          module: 'Reports',
          recordId: reportId,
          description: `Changed report status to ${newStatus}`,
          previousValue: previousStatus,
          newValue: newStatus,
          location: report?.locationName
        });
      }
    } catch (error) {
      console.error("Failed to update report", error);
    }
  };

  const filteredReports = reports.filter(r => filter === 'ALL' || r.status === filter);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-green-600" />
            Report Management
          </h1>
          <p className="text-slate-500 mt-1">Verify and manage user-submitted reports.</p>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {['ALL', 'PENDING', 'VERIFIED', 'RESOLVED', 'REJECTED'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                filter === f 
                  ? "bg-slate-800 text-white" 
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredReports.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-500">
              No reports found for the selected filter.
            </div>
          ) : (
            filteredReports.map(report => (
              <div key={report.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
                <div className="aspect-video relative bg-slate-100">
                  {report.photoUrl ? (
                    <img src={report.photoUrl} alt="Report evidence" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
                  )}
                  <div className="absolute top-2 right-2">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold shadow-sm",
                      report.status === 'PENDING' ? "bg-amber-500 text-white" :
                      report.status === 'VERIFIED' ? "bg-green-500 text-white" :
                      report.status === 'RESOLVED' ? "bg-blue-500 text-white" :
                      "bg-slate-500 text-white"
                    )}>
                      {report.status}
                    </span>
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900">{report.problemType}</h3>
                    <span className="text-xs font-medium text-slate-500">
                      {new Date(report.date).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <p className="text-sm text-slate-500 flex items-start gap-1 mb-3">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    {report.locationName}
                  </p>
                  
                  {report.description && (
                    <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg mb-3">
                      "{report.description}"
                    </p>
                  )}
                  
                  <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-lg mb-4 text-xs text-blue-900">
                    <span className="font-bold">AI Note:</span> {report.aiObservation || 'None'}
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100 grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => handleUpdateStatus(report.id, 'VERIFIED')}
                      disabled={report.status === 'VERIFIED'}
                      className="flex flex-col items-center gap-1 text-green-600 disabled:opacity-30 hover:bg-green-50 p-2 rounded-lg transition-colors"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-[10px] font-bold uppercase">Verify</span>
                    </button>
                    
                    <button 
                      onClick={() => handleUpdateStatus(report.id, 'RESOLVED')}
                      disabled={report.status === 'RESOLVED'}
                      className="flex flex-col items-center gap-1 text-blue-600 disabled:opacity-30 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                    >
                      <ShieldAlert className="w-5 h-5" />
                      <span className="text-[10px] font-bold uppercase">Resolve</span>
                    </button>
                    
                    <button 
                      onClick={() => handleUpdateStatus(report.id, 'REJECTED')}
                      disabled={report.status === 'REJECTED'}
                      className="flex flex-col items-center gap-1 text-slate-500 disabled:opacity-30 hover:bg-slate-100 p-2 rounded-lg transition-colors"
                    >
                      <XCircle className="w-5 h-5" />
                      <span className="text-[10px] font-bold uppercase">Reject</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
