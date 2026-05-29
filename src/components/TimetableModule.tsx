import React, { useState, useEffect, useCallback } from 'react';
import { Edit2, Check, X, RefreshCw, Trash2, Clock, Coffee, Utensils } from 'lucide-react';
import { getTimetables, addTimetable, updateTimetable } from '../services/sheetService';
import { TimetableEntry } from '../types';
import AdminPinModal from './AdminPinModal';
import Spinner from './Spinner';

interface TimetableModuleProps {
  setToast: (toast: { message: string; type: 'success' | 'error' | 'info' } | null) => void;
}

const DAYS_OF_WEEK = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

const PERIODS = [
  { id: 'period1', label: 'I', time: '9:10 -9.55' },
  { id: 'period2', label: 'II', time: '9:55-10:40' },
  { id: 'break1', label: 'BREAK', time: '10:40-10.50', isBreak: true },
  { id: 'period3', label: 'III', time: '10:50-11.30' },
  { id: 'period4', label: 'IV', time: '11:30-12.10' },
  { id: 'period5', label: 'V', time: '12:10-12.50' },
  { id: 'lunch', label: 'LUNCH', time: '12:50-1:30', isLunch: true },
  { id: 'period6', label: 'VI', time: '01:30-2.10' },
  { id: 'period7', label: 'VII', time: '02:10-2.50' },
  { id: 'break2', label: 'BREAK', time: '02:50-3.00', isBreak: true },
  { id: 'period8', label: 'VIII', time: '03:00-3.40' },
  { id: 'period9', label: 'IX', time: '03:40-4.20' }
];

const DEFAULT_TIMETABLE_DATA: Record<string, Record<string, string>> = {
  'MONDAY': {
    period1: 'EVS', period2: 'TEL', period3: 'MAT', period4: 'ENG', period5: 'HIN', period6: 'COM', period7: 'MAT', period8: 'Moral Education', period9: 'DAIRY PERIOD'
  },
  'TUESDAY': {
    period1: 'EVS', period2: 'TEL', period3: 'MAT', period4: 'ENG', period5: 'HIN', period6: 'CW(TEL)', period7: 'MAT', period8: 'PET', period9: 'DAIRY PERIOD'
  },
  'WEDNESDAY': {
    period1: 'YOGA', period2: 'A&C', period3: 'MAT', period4: 'ENG', period5: 'EVS', period6: 'COM', period7: 'EEL', period8: 'PET', period9: 'DAIRY PERIOD'
  },
  'THURSDAY': {
    period1: 'EVS', period2: 'TEL', period3: 'MAT', period4: 'ENG', period5: 'HIN', period6: 'GK', period7: 'Moral Education', period8: 'EEL', period9: 'DAIRY PERIOD'
  },
  'FRIDAY': {
    period1: 'EVS', period2: 'Abacus', period3: 'MAT', period4: 'ENG', period5: 'HIN', period6: 'CW(HIN)', period7: 'TEL', period8: 'TEL', period9: 'DAIRY PERIOD'
  },
  'SATURDAY': {
    period1: 'EVS', period2: 'MUSIC', period3: 'MAT', period4: 'ENG', period5: 'HIN', period6: 'CW(ENG)', period7: 'TEL', period8: 'PET', period9: 'DAIRY PERIOD'
  }
};

const getSubjectBgColor = (subject: string): string => {
  if (!subject) return 'bg-slate-50/50 text-slate-400 border-slate-100/70';
  const sub = subject.toUpperCase().trim();
  if (sub === '-' || sub === '') return 'bg-slate-50/50 text-slate-400 border-slate-100/70';
  
  if (sub.includes('MATH') || sub.includes('MAT')) {
    return 'bg-blue-50 text-blue-700 border-blue-200/60 border-l-4 border-l-blue-500 font-bold';
  }
  if (sub.includes('ENG')) {
    return 'bg-purple-50 text-purple-700 border-purple-200/60 border-l-4 border-l-purple-500 font-bold';
  }
  if (sub.includes('SCI') || sub.includes('EVS') || sub.includes('YOGA')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200/60 border-l-4 border-l-emerald-500 font-bold';
  }
  if (sub.includes('SOC') || sub.includes('GK') || sub.includes('MORAL')) {
    return 'bg-amber-50 text-amber-800 border-amber-200/60 border-l-4 border-l-amber-600 font-bold';
  }
  if (sub.includes('PET') || sub.includes('SPORTS') || sub.includes('MUSIC') || sub.includes('A&C') || sub.includes('ABACUS')) {
    return 'bg-rose-50 text-rose-700 border-rose-200/60 border-l-4 border-l-rose-500 font-bold';
  }
  if (sub.includes('COM')) {
    return 'bg-indigo-50 text-indigo-700 border-indigo-200/60 border-l-4 border-l-indigo-500 font-bold';
  }
  if (sub.includes('TEL') || sub.includes('TELUGU')) {
    return 'bg-cyan-50 text-cyan-700 border-cyan-200/60 border-l-4 border-l-cyan-500 font-bold';
  }
  if (sub.includes('HIN') || sub.includes('HINDI')) {
    return 'bg-orange-50 text-orange-700 border-orange-200/60 border-l-4 border-l-orange-500 font-bold';
  }
  if (sub.includes('DAIRY') || sub.includes('PERIOD')) {
    return 'bg-slate-100 text-slate-800 border-slate-300 border-l-4 border-l-slate-600 font-extrabold shadow-sm';
  }

  return 'bg-slate-50/80 text-slate-700 border-slate-200 border-l-4 border-l-slate-400 font-medium';
};

export const TimetableModule: React.FC<TimetableModuleProps> = ({ setToast }) => {
  const [dbEntries, setDbEntries] = useState<TimetableEntry[]>([]);
  const [tableData, setTableData] = useState<Record<string, Record<string, string>>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);

  // Load the current timetable entries
  const loadTimetables = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getTimetables();
      setDbEntries(data);

      // Initialize the daily cells. Filter only Class 1/01 schedules from database.
      const class01Schedules = data.filter(
        t => String(t.class).trim() === '1' || String(t.class).trim() === '01'
      );

      const parsedData: Record<string, Record<string, string>> = {};
      
      DAYS_OF_WEEK.forEach(day => {
        const found = class01Schedules.find(
          s => s.day && s.day.trim().toUpperCase() === day.trim().toUpperCase()
        );

        if (found) {
          parsedData[day] = {
            period1: found.period1 || '',
            period2: found.period2 || '',
            period3: found.period3 || '',
            period4: found.period4 || '',
            period5: found.period5 || '',
            period6: found.period6 || '',
            period7: found.period7 || '',
            period8: found.period8 || '',
            period9: found.period9 || ''
          };
        } else {
          // Fall back to default static school image values
          parsedData[day] = { ...DEFAULT_TIMETABLE_DATA[day] };
        }
      });

      setTableData(parsedData);
    } catch (err: any) {
      setToast({
        message: err?.message || 'Error occurred while loading timetable.',
        type: 'error'
      });
      // Fallback local init in case backend/spreadsheet is unreachable
      const fallback: Record<string, Record<string, string>> = {};
      DAYS_OF_WEEK.forEach(day => {
        fallback[day] = { ...DEFAULT_TIMETABLE_DATA[day] };
      });
      setTableData(fallback);
    } finally {
      setIsLoading(false);
    }
  }, [setToast]);

  useEffect(() => {
    loadTimetables();
  }, [loadTimetables]);

  // Handle local cell edit changes in Edit Mode
  const handleCellChange = (day: string, periodKey: string, newValue: string) => {
    setTableData(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [periodKey]: newValue
      }
    }));
  };

  const handleSaveClick = () => {
    setIsPinModalOpen(true);
  };

  const handlePinConfirm = async (pin: string) => {
    setIsPinModalOpen(false);
    setIsLoading(true);
    try {
      // Loop over each day of week and match or create the rows in database
      for (const day of DAYS_OF_WEEK) {
        const dayCells = tableData[day];
        
        // Find existing record in the spreadsheet db
        const existingRecord = dbEntries.find(
          t => (String(t.class).trim() === '1' || String(t.class).trim() === '01') && 
               t.day && t.day.trim().toUpperCase() === day.trim().toUpperCase()
        );

        const newPayload: any = {
          class: '1',
          section: 'A',
          day: day,
          period1: dayCells.period1 || '',
          period2: dayCells.period2 || '',
          period3: dayCells.period3 || '',
          period4: dayCells.period4 || '',
          period5: dayCells.period5 || '',
          period6: dayCells.period6 || '',
          period7: dayCells.period7 || '',
          period8: dayCells.period8 || '',
          period9: dayCells.period9 || ''
        };

        if (existingRecord) {
          // Update the spreadsheet row
          newPayload.id = existingRecord.id;
          await updateTimetable(newPayload, pin);
        } else {
          // Add a new row to the spreadsheet
          await addTimetable(newPayload);
        }
      }

      setToast({
        message: 'School timetable saved and synced successfully!',
        type: 'success'
      });
      setIsEditing(false);
      await loadTimetables();
    } catch (err: any) {
      setToast({
        message: err?.message || 'Authorization failed. Timetable modification requires valid PIN.',
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPinModal 
        isOpen={isPinModalOpen}
        onConfirm={handlePinConfirm}
        onCancel={() => setIsPinModalOpen(false)}
        actionName="Modify Timetable"
      />

      {/* Simplified Controller Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Class Timetable</h2>
          <p className="text-sm text-slate-500 mt-0.5">Classic periodic layout with full editing capabilities.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadTimetables}
            disabled={isLoading || isEditing}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all disabled:opacity-50"
            title="Refresh Data"
          >
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
          </button>
          
          {!isEditing ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const resetData: Record<string, Record<string, string>> = {};
                  DAYS_OF_WEEK.forEach(day => {
                    resetData[day] = { ...DEFAULT_TIMETABLE_DATA[day] };
                  });
                  setTableData(resetData);
                  setIsEditing(true);
                  setToast({
                    message: 'Timetable loaded with system default periods! Click "Save Changes" to sync to the spreadsheet database.',
                    type: 'info'
                  });
                }}
                className="h-10 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-all border border-slate-200"
                title="Populate table with default school template"
              >
                <RefreshCw size={13} />
                <span>Reset to Defaults</span>
              </button>

              <button
                onClick={() => setIsEditing(true)}
                className="h-10 px-4 bg-slate-950 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-xs"
              >
                <Edit2 size={13} />
                <span>Edit Timetable</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => {
                  const resetData: Record<string, Record<string, string>> = {};
                  DAYS_OF_WEEK.forEach(day => {
                    resetData[day] = { ...DEFAULT_TIMETABLE_DATA[day] };
                  });
                  setTableData(resetData);
                  setToast({
                    message: 'Restored default timetable periods in editor slots.',
                    type: 'info'
                  });
                }}
                className="h-10 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-2 transition-all border border-slate-200"
                title="Reset editor cells to classic template"
              >
                <RefreshCw size={13} />
                <span>Default Template</span>
              </button>

              <button
                onClick={() => {
                  const emptyData: Record<string, Record<string, string>> = {};
                  DAYS_OF_WEEK.forEach(day => {
                    emptyData[day] = {
                      period1: '', period2: '', period3: '', period4: '',
                      period5: '', period6: '', period7: '', period8: '', period9: ''
                    };
                  });
                  setTableData(emptyData);
                  setToast({
                    message: 'Cleared all cells in the editor grid.',
                    type: 'info'
                  });
                }}
                className="h-10 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-2 transition-all border border-slate-200"
                title="Wipe current layout to a blank state"
              >
                <Trash2 size={13} className="text-red-500" />
                <span>Clear Table</span>
              </button>

              <div className="w-[1px] h-6 bg-slate-200 mx-1 hidden sm:block" />

              <button
                onClick={() => {
                  setIsEditing(false);
                  loadTimetables();
                }}
                className="h-10 px-3 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-xl text-xs flex items-center gap-1 transition-all border border-red-100"
              >
                <X size={14} />
                <span>Cancel</span>
              </button>
              <button
                onClick={handleSaveClick}
                className="h-10 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1 transition-all shadow-xs"
              >
                <Check size={14} />
                <span>Save Changes</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {isLoading && Object.keys(tableData).length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white border border-slate-200 rounded-2xl">
          <Spinner />
          <p className="mt-4 text-xs font-semibold text-slate-400 uppercase tracking-widest animate-pulse">Loading School Schedule...</p>
        </div>
      ) : (
        <div className="bg-white p-2 sm:p-5 rounded-2xl border border-slate-200 overflow-x-auto w-full shadow-sm">
          {/* Spectular Modern Calendar-Style School Timetable Grid */}
          <table className="w-full lg:min-w-0 md:min-w-[1000px] min-w-[1000px] border-collapse border border-slate-200 text-slate-800 font-sans bg-white table-fixed rounded-2xl overflow-hidden">
            <thead>
              {/* Modern Gradient Table Header */}
              <tr>
                <th colSpan={13} className="text-center font-extrabold text-sm md:text-base py-3.5 uppercase tracking-widest border-b border-slate-200 select-none bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-t-2xl shadow-xs">
                  <div className="flex items-center justify-center gap-2">
                    <Clock size={16} className="text-amber-400 animate-pulse" />
                    <span>IRA SPARKS SCHOOL : CLASS 01 TIMETABLE</span>
                  </div>
                </th>
              </tr>
              {/* Dynamic timings row */}
              <tr className="border-b border-slate-200 text-[10px] select-none text-center bg-slate-50/50">
                <th className="py-2.5 font-bold uppercase tracking-wider text-slate-400 border-r border-slate-200 w-[100px] bg-slate-100/40">
                  Timings
                </th>
                {PERIODS.map((p, idx) => (
                  <th key={idx} className="py-2.5 font-bold text-slate-500 font-mono border-r border-slate-200 last:border-r-0">
                    {p.time}
                  </th>
                ))}
              </tr>
              {/* Subheader Day labels / Period Index block */}
              <tr className="border-b border-slate-200 text-[11px] text-center font-extrabold uppercase select-none bg-slate-100/50 text-slate-600">
                <td className="py-2 border-r border-slate-200 font-black text-rose-600 bg-slate-100/30">DAYS</td>
                {PERIODS.map((p, idx) => (
                  <td 
                    key={idx} 
                    className={`py-2 text-center border-r border-slate-200 last:border-r-0 font-extrabold ${p.isBreak || p.isLunch ? 'text-amber-600' : 'text-slate-700'}`}
                  >
                    {p.label}
                  </td>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {DAYS_OF_WEEK.map(day => {
                const rowCells = tableData[day] || {};
                return (
                  <tr key={day} className="text-center items-stretch leading-relaxed hover:bg-slate-50/30 transition-colors">
                    {/* Day Prefix Column */}
                    <td className="py-4 bg-slate-50/80 text-[10.5px] font-black uppercase text-slate-700 text-center select-none px-2 border-r border-slate-200">
                      {day}
                    </td>
 
                    {/* Period details loop */}
                    {PERIODS.map((period, index) => {
                      if (period.isBreak || period.isLunch) {
                        const isBreak = period.isBreak;
                        return (
                          <td key={index} className={`border-r border-slate-200 last:border-r-0 text-center select-none py-2 ${isBreak ? 'bg-amber-50/25' : 'bg-emerald-50/25'}`}>
                            <div className="flex flex-col items-center justify-center gap-1">
                              {isBreak ? (
                                <Coffee size={12} className="text-amber-500/80 animate-pulse" />
                              ) : (
                                <Utensils size={12} className="text-emerald-500/80" />
                              )}
                              <span className={`text-[9px] font-black tracking-wider ${isBreak ? 'text-amber-700/90' : 'text-emerald-700/90'}`}>
                                {isBreak ? 'BREAK' : 'LUNCH'}
                              </span>
                              <span className={`text-[8px] font-medium font-mono leading-none ${isBreak ? 'text-amber-500/60' : 'text-emerald-500/60'}`}>
                                {period.time}
                              </span>
                            </div>
                          </td>
                        );
                      }
 
                      const value = rowCells[period.id] || '';
                      const colorClass = getSubjectBgColor(value);
 
                      return (
                        <td 
                          key={index} 
                          className={`p-1.5 border-r border-slate-100 last:border-r-0 text-center align-middle relative min-h-[52px] border-b border-slate-100 transition-all ${colorClass}`}
                        >
                          {isEditing ? (
                            <input 
                              type="text"
                              value={value}
                              onChange={(e) => handleCellChange(day, period.id, e.target.value)}
                              className="w-full text-center bg-white border border-slate-200 rounded-lg font-sans uppercase p-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-[10px] font-bold text-slate-800"
                              maxLength={18}
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full py-1">
                              <span className="uppercase text-center leading-tight whitespace-normal break-words block font-sans text-[10px] font-extrabold tracking-wide">
                                {value || '-'}
                              </span>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
 
          {isEditing && (
            <div className="mt-4 p-3 bg-amber-50 text-amber-800 text-xs rounded-xl border border-amber-100 flex items-center gap-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-ping shrink-0" />
              <span>Edit Mode is Active. You can modify any period value in the table cells directly. Click "Save Changes" when done.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
