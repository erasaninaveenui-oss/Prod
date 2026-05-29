import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Users, 
  Plus, 
  Edit2, 
  Trash2, 
  Clock, 
  Search, 
  RefreshCw, 
  AlertCircle,
  HelpCircle,
  LogIn,
  LogOut,
  UserCheck,
  UserX,
  Filter
} from 'lucide-react';
import { 
  getVisitors, 
  addVisitor, 
  updateVisitor, 
  deleteVisitor 
} from '../services/sheetService';
import { Visitor } from '../types';
import AdminPinModal from './AdminPinModal';
import Spinner from './Spinner';

interface VisitorsModuleProps {
  setToast: (toast: { message: string; type: 'success' | 'error' | 'info' } | null) => void;
}

export const VisitorsModule: React.FC<VisitorsModuleProps> = ({ setToast }) => {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'still_in_school' | 'checked_out'>('all');
  
  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  
  // Pin states
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [pinAction, setPinAction] = useState<'update' | 'delete' | 'checkout' | null>(null);
  const [targetVisitor, setTargetVisitor] = useState<Visitor | null>(null);

  // Form Fields State
  const [formData, setFormData] = useState<Omit<Visitor, 'id'>>({
    name: '',
    reason: '',
    checkIn: '',
    checkOut: 'STILL IN SCHOOL'
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch visitors
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getVisitors();
      setVisitors(data);
    } catch (err: any) {
      setToast({
        message: err?.message || 'Failed to fetch visitor logs.',
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  }, [setToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Format current HH:MM AM/PM helper
  const getFormattedTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // first hour is 12
    const strMinutes = minutes < 10 ? '0' + minutes : minutes;
    const strHours = hours < 10 ? '0' + hours : hours;
    return `${strHours}:${strMinutes} ${ampm}`;
  };

  // Convert raw/ISO/24h timestamps into standard 12-hour AM/PM format
  const formatTo12Hour = (timeVal: string | undefined | null): string => {
    if (!timeVal) return '';
    const val = timeVal.trim();
    if (val === 'STILL IN SCHOOL' || val.toUpperCase().includes('STILL')) {
      return 'STILL IN SCHOOL';
    }

    try {
      // First try to match standard ISO time format part like "T11:18:50"
      const match = val.match(/T(\d{2}):(\d{2})/);
      if (match) {
        let hours = parseInt(match[1], 10);
        const minutes = parseInt(match[2], 10);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        const strMinutes = minutes < 10 ? '0' + minutes : minutes;
        const strHours = hours < 10 ? '0' + hours : hours;
        return `${strHours}:${strMinutes} ${ampm}`;
      }

      // If it looks like a parseable ISO date / timestamp with T or hyphens/slashes
      if (val.includes('-') || val.includes('/') || val.includes('T')) {
        const date = new Date(val);
        if (!isNaN(date.getTime())) {
          let hours = date.getUTCHours();
          const minutes = date.getUTCMinutes();
          const ampm = hours >= 12 ? 'PM' : 'AM';
          hours = hours % 12;
          hours = hours ? hours : 12;
          const strMinutes = minutes < 10 ? '0' + minutes : minutes;
          const strHours = hours < 10 ? '0' + hours : hours;
          return `${strHours}:${strMinutes} ${ampm}`;
        }
      }
    } catch (e) {
      // Fallback to regex pattern matching
    }

    // Try standard fallback match for HH:MM style which may or may not have AM/PM
    const timeRegex = /(?:(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM|am|pm)?)/i;
    const matches = val.match(timeRegex);
    if (matches) {
      let hours = parseInt(matches[1], 10);
      const minutes = parseInt(matches[2], 10);
      let ampm = matches[3] ? matches[3].toUpperCase() : '';

      if (!ampm) {
        ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
      } else {
        hours = hours % 12;
        hours = hours ? hours : 12;
      }

      const strMinutes = minutes < 10 ? '0' + minutes : minutes;
      const strHours = hours < 10 ? '0' + hours : hours;
      return `${strHours}:${strMinutes} ${ampm}`;
    }

    return val;
  };

  // Filter schedules
  const filteredVisitors = useMemo(() => {
    return visitors.filter(v => {
      // Search text match
      const query = searchQuery.toLowerCase().trim();
      const formattedCheckIn = formatTo12Hour(v.checkIn);
      const formattedCheckOut = formatTo12Hour(v.checkOut);

      const matchesSearch = !query || 
        v.name?.toLowerCase().includes(query) || 
        v.reason?.toLowerCase().includes(query) || 
        formattedCheckIn.toLowerCase().includes(query) || 
        formattedCheckOut.toLowerCase().includes(query);

      // Status filter match
      const isStillInSchool = v.checkOut === 'STILL IN SCHOOL' || v.checkOut?.toUpperCase().includes('STILL');
      const matchesStatus = 
        statusFilter === 'all' ||
        (statusFilter === 'still_in_school' && isStillInSchool) ||
        (statusFilter === 'checked_out' && !isStillInSchool);

      return matchesSearch && matchesStatus;
    });
  }, [visitors, searchQuery, statusFilter]);

  // Open Form modal
  const handleOpenCreate = () => {
    setFormMode('create');
    setEditingId(null);
    setFormData({
      name: '',
      reason: '',
      checkIn: getFormattedTime(),
      checkOut: 'STILL IN SCHOOL'
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (visitor: Visitor) => {
    setFormMode('edit');
    setEditingId(visitor.id);
    setFormData({
      name: visitor.name,
      reason: visitor.reason,
      checkIn: formatTo12Hour(visitor.checkIn),
      checkOut: formatTo12Hour(visitor.checkOut)
    });
    setIsFormOpen(true);
  };

  const handleOpenDelete = (visitor: Visitor) => {
    setTargetVisitor(visitor);
    setPinAction('delete');
    setIsPinModalOpen(true);
  };

  const handleOpenCheckOut = (visitor: Visitor) => {
    setTargetVisitor(visitor);
    setPinAction('checkout');
    setIsPinModalOpen(true);
  };

  // Form Submission
  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.reason || !formData.checkIn) {
      setToast({ message: 'Name, Purpose, and Check-In and are strictly mandatory.', type: 'error' });
      return;
    }

    if (formMode === 'create') {
      setIsLoading(true);
      setIsFormOpen(false);
      try {
        const item = await addVisitor(formData);
        setVisitors(prev => [item, ...prev]);
        setToast({ message: 'Visitor entry added successfully!', type: 'success' });
      } catch (err: any) {
        setToast({ message: err?.message || 'Error occurred while saving.', type: 'error' });
      } finally {
        setIsLoading(false);
      }
    } else {
      // Edit requires PIN
      setPinAction('update');
      setIsPinModalOpen(true);
      setIsFormOpen(false);
    }
  };

  // Process actions requiring PIN
  const handlePinConfirm = async (pin: string) => {
    setIsPinModalOpen(false);
    setIsLoading(true);

    if (pinAction === 'update' && editingId) {
      try {
        const updatedObj: Visitor = {
          id: editingId,
          ...formData
        };
        const result = await updateVisitor(updatedObj, pin);
        setVisitors(prev => prev.map(v => v.id === editingId ? result : v));
        setToast({ message: 'Visitor log updated successfully!', type: 'success' });
      } catch (err: any) {
        setToast({ message: err?.message || 'Authorization failed or update rejected.', type: 'error' });
      } finally {
        setEditingId(null);
        setPinAction(null);
        setIsLoading(false);
      }
    } else if (pinAction === 'checkout' && targetVisitor) {
      try {
        const updatedObj: Visitor = {
          ...targetVisitor,
          checkOut: getFormattedTime()
        };
        const result = await updateVisitor(updatedObj, pin);
        setVisitors(prev => prev.map(v => v.id === targetVisitor.id ? result : v));
        setToast({ message: `${targetVisitor.name} checked out successfully.`, type: 'success' });
      } catch (err: any) {
        setToast({ message: err?.message || 'Authorization failed or checkout rejected.', type: 'error' });
      } finally {
        setTargetVisitor(null);
        setPinAction(null);
        setIsLoading(false);
      }
    } else if (pinAction === 'delete' && targetVisitor) {
      try {
        await deleteVisitor(targetVisitor.id, pin);
        setVisitors(prev => prev.filter(v => v.id !== targetVisitor.id));
        setToast({ message: 'Visitor log deleted successfully!', type: 'success' });
      } catch (err: any) {
        setToast({ message: err?.message || 'Authorization failed or delete rejected.', type: 'error' });
      } finally {
        setTargetVisitor(null);
        setPinAction(null);
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      <AdminPinModal 
        isOpen={isPinModalOpen}
        onConfirm={handlePinConfirm}
        onCancel={() => {
          setIsPinModalOpen(false);
          setPinAction(null);
          setTargetVisitor(null);
        }}
        actionName={
          pinAction === 'delete' ? 'Delete Visitor Log' : 
          pinAction === 'checkout' ? 'Check-out Visitor' : 
          'Update Visitor Log'
        }
      />

      {/* Control Panel Header */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center border border-indigo-100">
            <Users size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Visitor Entrance Log</h3>
            <p className="text-xs text-slate-500">Record and monitor all guest entries and departures securely.</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Visitors</option>
              <option value="still_in_school">Still in School</option>
              <option value="checked_out">Checked Out</option>
            </select>
          </div>

          <div className="flex gap-2 ml-auto md:ml-0">
            <button
              onClick={loadData}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all"
              title="Refresh Visitors List"
            >
              <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
            </button>
            <button 
              onClick={handleOpenCreate}
              className="h-10 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm flex items-center gap-2 transition-all"
            >
              <Plus size={16} />
              New Entry
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid View */}
      {isLoading && visitors.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white border border-slate-200 rounded-2xl">
          <Spinner />
          <p className="mt-4 text-sm text-slate-500 font-medium font-sans">Connecting to security database...</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold text-slate-800">
                Active Logs ({filteredVisitors.length} shown)
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">Physical security logs synced from main sheet.</p>
            </div>

            {/* Local search in page */}
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search visitor or reason..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 w-64 pl-9 pr-4 bg-slate-100 border border-transparent hover:border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-sans"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/20">
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Visitor Name</th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Purpose of Visit</th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Check-in Time</th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Check-out Status</th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredVisitors.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400 text-sm">
                      No visitor records found matching criteria.
                    </td>
                  </tr>
                ) : (
                  filteredVisitors.map(v => {
                    const isStillHere = v.checkOut === 'STILL IN SCHOOL' || v.checkOut?.toUpperCase().includes('STILL');
                    return (
                      <tr key={v.id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="py-4 px-6 font-bold text-slate-800 text-sm align-middle flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            isStillHere ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {v.name ? v.name.slice(0, 2).toUpperCase() : 'V'}
                          </div>
                          <span>{v.name}</span>
                        </td>
                        <td className="py-4 px-6 text-slate-600 text-sm align-middle">
                          {v.reason}
                        </td>
                        <td className="py-4 px-6 text-slate-500 font-mono text-xs align-middle">
                          <div className="flex items-center gap-1.5">
                            <LogIn size={13} className="text-emerald-500 inline" />
                            <span>{formatTo12Hour(v.checkIn)}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm align-middle">
                          {isStillHere ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-600 border border-amber-100">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                              Still in School
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-slate-600 font-medium bg-slate-50 border border-slate-100">
                              <LogOut size={11} className="text-slate-400" />
                              <span>{formatTo12Hour(v.checkOut)}</span>
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-right align-middle">
                          <div className="flex items-center justify-end gap-1.5">
                            {isStillHere && (
                              <button
                                onClick={() => handleOpenCheckOut(v)}
                                className="px-3 py-1 text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-all shadow-sm"
                              >
                                Check Out
                              </button>
                            )}
                            <button
                              onClick={() => handleOpenEdit(v)}
                              className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-100 rounded-lg transition-all"
                              title="Edit Entry"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleOpenDelete(v)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-lg transition-all"
                              title="Delete Record"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE & EDIT VISITOR MODAL */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsFormOpen(false)} />
          
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center border border-indigo-100">
                  <Users size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {formMode === 'create' ? 'Register New Visitor' : 'Modify Visitor Record'}
                  </h4>
                  <p className="text-xs text-slate-500">Document visitor check-in coordinates reliably.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all font-semibold text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Visitor Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Verma or Anita Reddy"
                  value={formData.name}
                  onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Purpose / Reason of Visit</label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. Meeting with Headmaster regarding fees or Admission inquiry..."
                  value={formData.reason}
                  onChange={(e) => setFormData(p => ({ ...p, reason: e.target.value }))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Check-In Time</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. 10:30 AM"
                      value={formData.checkIn}
                      onChange={(e) => setFormData(p => ({ ...p, checkIn: e.target.value }))}
                      className="w-full h-11 pl-3 pr-10 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, checkIn: getFormattedTime() }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                      title="Set to Current Time"
                    >
                      Now
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Check-Out Status</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. STILL IN SCHOOL or time"
                    value={formData.checkOut}
                    onChange={(e) => setFormData(p => ({ ...p, checkOut: e.target.value }))}
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="h-11 px-5 border border-slate-200 hover:bg-slate-50 rounded-xl text-sm font-semibold text-slate-500 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all"
                >
                  {formMode === 'create' ? 'Create Log Entry' : 'Proceed Update'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
