import React, { useEffect, useState } from 'react';
import { Settings as SettingsIcon, Search, Filter, Loader2, Calendar, FileText, Map, Users, Bell, AlertTriangle } from 'lucide-react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { AdminAction } from '../../types';
import { cn } from '../../utils';

export function AdminAudit() {
  const [logs, setLogs] = useState<AdminAction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('All Actions');
  const [dateFilter, setDateFilter] = useState<'All' | 'Today' | 'Last 7 Days' | 'Last 30 Days'>('All');
  const [selectedLog, setSelectedLog] = useState<AdminAction | null>(null);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setIsLoading(true);
    setError(false);
    try {
      const q = query(collection(db, 'adminActions'), orderBy('timestamp', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as AdminAction[];
      
      // Inject demo data if empty
      if (data.length === 0) {
        setLogs([
          {
            id: 'demo-1',
            adminId: 'admin123',
            adminName: 'Demo Admin',
            adminEmail: 'admin@demo.com',
            actionType: 'Report verified',
            module: 'Reports',
            recordId: 'report-999',
            description: 'Changed report status to VERIFIED',
            previousValue: 'PENDING',
            newValue: 'VERIFIED',
            location: 'Kothrud, Pune',
            reason: 'Verified via photo evidence.',
            timestamp: new Date().toISOString()
          },
          {
            id: 'demo-2',
            adminId: 'admin123',
            adminName: 'Demo Admin',
            adminEmail: 'admin@demo.com',
            actionType: 'Risk level changed',
            module: 'Risk Areas',
            recordId: 'area-888',
            description: 'Risk level escalated due to multiple reports',
            previousValue: 'MEDIUM - 54',
            newValue: 'HIGH - 78',
            location: 'Shivajinagar, Pune',
            reason: 'Multiple verified stagnant-water reports.',
            timestamp: new Date(Date.now() - 86400000).toISOString()
          }
        ]);
      } else {
        setLogs(data);
      }
    } catch (err) {
      console.error('Failed to load audit logs:', err);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const getFilteredLogs = () => {
    return logs.filter(log => {
      // Search
      const matchesSearch = 
        log.adminName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.adminEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.actionType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.recordId && log.recordId.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (log.location && log.location.toLowerCase().includes(searchTerm.toLowerCase()));
        
      // Module
      const matchesModule = moduleFilter === 'All Actions' || log.module === moduleFilter;
      
      // Date
      let matchesDate = true;
      const logDate = new Date(log.timestamp);
      const now = new Date();
      if (dateFilter === 'Today') {
        matchesDate = logDate.toDateString() === now.toDateString();
      } else if (dateFilter === 'Last 7 Days') {
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        matchesDate = logDate >= sevenDaysAgo;
      } else if (dateFilter === 'Last 30 Days') {
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        matchesDate = logDate >= thirtyDaysAgo;
      }
      
      return matchesSearch && matchesModule && matchesDate;
    });
  };

  const filteredLogs = getFilteredLogs();

  // Metrics
  const totalActions = logs.length;
  const todayActions = logs.filter(l => new Date(l.timestamp).toDateString() === new Date().toDateString()).length;
  const last7DaysActions = logs.filter(l => new Date(l.timestamp) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length;
  const reportActions = logs.filter(l => l.module === 'Reports').length;
  const riskActions = logs.filter(l => l.module === 'Risk Areas').length;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-green-600" />
          Admin Audit Log
        </h1>
        <p className="text-slate-500 mt-1">Track administrative actions and system changes.</p>
      </header>

      {/* Metrics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Actions', value: totalActions },
          { label: 'Actions Today', value: todayActions },
          { label: 'Risk Changes', value: riskActions },
          { label: 'Report Actions', value: reportActions }
        ].map((metric, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-xs text-slate-500 font-medium">{metric.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search admin, action, ID, location..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <div className="flex gap-2">
              <select 
                value={moduleFilter}
                onChange={e => setModuleFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-green-500"
              >
                <option>All Actions</option>
                <option>Reports</option>
                <option>Risk Areas</option>
                <option>Users</option>
                <option>Alerts</option>
                <option>Settings</option>
              </select>

              <select 
                value={dateFilter}
                onChange={e => setDateFilter(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-green-500"
              >
                <option>All</option>
                <option>Today</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table/List */}
        <div className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500">
              <Loader2 className="w-8 h-8 text-green-600 animate-spin mb-4" />
              Loading audit history...
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-20 text-red-500">
              <AlertTriangle className="w-8 h-8 mb-4" />
              Unable to load audit history. Please try again.
            </div>
          ) : filteredLogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500">
              <FileText className="w-12 h-12 text-slate-300 mb-4" />
              No administrative activity recorded yet.
            </div>
          ) : (
            <div className="hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                    <th className="p-4 font-medium">Date & Time</th>
                    <th className="p-4 font-medium">Admin</th>
                    <th className="p-4 font-medium">Action</th>
                    <th className="p-4 font-medium">Module</th>
                    <th className="p-4 font-medium">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLogs.map(log => (
                    <tr 
                      key={log.id} 
                      onClick={() => setSelectedLog(log)}
                      className="hover:bg-slate-50/50 transition-colors cursor-pointer"
                    >
                      <td className="p-4 text-sm text-slate-600 whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleString()}
                        {log.id.startsWith('demo') && <span className="ml-2 text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-bold">DEMO</span>}
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-900">
                        {log.adminName}
                        <div className="text-xs text-slate-500 font-normal">{log.adminEmail}</div>
                      </td>
                      <td className="p-4 text-sm font-medium text-slate-900">{log.actionType}</td>
                      <td className="p-4">
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">
                          {log.module}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">{log.location || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Mobile Cards */}
          {!isLoading && !error && filteredLogs.length > 0 && (
            <div className="md:hidden divide-y divide-slate-100">
              {filteredLogs.map(log => (
                <div 
                  key={log.id} 
                  onClick={() => setSelectedLog(log)}
                  className="p-4 hover:bg-slate-50 cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {log.module}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(log.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900">{log.actionType}</h3>
                  <p className="text-sm text-slate-600 mt-1">By: {log.adminName}</p>
                  {log.location && <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Map className="w-3 h-3" />{log.location}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="font-bold text-slate-900">ADMIN AUDIT DETAILS</h2>
              <button onClick={() => setSelectedLog(null)} className="text-slate-400 hover:text-slate-600">
                <SettingsIcon className="w-5 h-5 rotate-45" /> {/* Just an X-like icon or use standard lucide X if imported */}
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-500 font-medium uppercase">Admin</label>
                  <p className="font-bold text-slate-900">{selectedLog.adminEmail}</p>
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-medium uppercase">Date & Time</label>
                  <p className="text-sm text-slate-900">{new Date(selectedLog.timestamp).toLocaleString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-500 font-medium uppercase">Action</label>
                  <p className="font-bold text-green-700">{selectedLog.actionType}</p>
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-medium uppercase">Module</label>
                  <p className="text-sm text-slate-900">{selectedLog.module}</p>
                </div>
              </div>

              {selectedLog.location && (
                <div>
                  <label className="text-xs text-slate-500 font-medium uppercase">Location / Area</label>
                  <p className="text-sm text-slate-900">{selectedLog.location}</p>
                </div>
              )}

              {selectedLog.recordId && (
                <div>
                  <label className="text-xs text-slate-500 font-medium uppercase">Record ID</label>
                  <p className="text-xs font-mono text-slate-600 bg-slate-50 p-2 rounded border border-slate-100 break-all">{selectedLog.recordId}</p>
                </div>
              )}

              {(selectedLog.previousValue || selectedLog.newValue) && (
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 space-y-3">
                  {selectedLog.previousValue && (
                    <div>
                      <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Previous Value</label>
                      <p className="text-sm text-slate-700 line-through opacity-70">{selectedLog.previousValue}</p>
                    </div>
                  )}
                  {selectedLog.newValue && (
                    <div>
                      <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">New Value</label>
                      <p className="text-sm font-bold text-green-700">{selectedLog.newValue}</p>
                    </div>
                  )}
                </div>
              )}

              {selectedLog.reason && (
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                  <label className="text-[10px] text-amber-700 font-bold uppercase tracking-wider">Reason provided</label>
                  <p className="text-sm text-amber-900 mt-1">"{selectedLog.reason}"</p>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button 
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
