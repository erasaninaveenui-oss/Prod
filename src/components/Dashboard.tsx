import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Menu,
  Bell,
  Search as SearchIcon,
  TrendingUp,
  CreditCard,
  Calendar,
  Bus,
  ClipboardList,
  HeartHandshake,
  Settings,
  X
} from 'lucide-react';
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getStaff,
  addStaff,
  updateStaff,
  deleteStaff
} from '../services/sheetService';
import { Student, Staff } from '../types';
import DashboardStats from './DashboardStats';
import StudentTable from './StudentTable';
import StudentForm from './StudentForm';
import StaffForm from './StaffForm';
import AdminPinModal from './AdminPinModal';
import Spinner from './Spinner';
import Toast from './Toast';
import Sidebar from './Sidebar';
import ConfirmationModal from './ConfirmationModal';
import { TimetableModule } from './TimetableModule';
import { VisitorsModule } from './VisitorsModule';
import { ExpensesModule } from './ExpensesModule';
import { TransportModule } from './TransportModule';
import { SchoolProspectus } from './SchoolProspectus';

interface DashboardProps {
  onLogout: () => void;
}

type ToastData = {
  message: string;
  type: 'success' | 'error' | 'info';
} | null;

type ActionType = 'update' | 'delete' | null;

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [isGlobalLoading, setIsGlobalLoading] = useState(true);
  const [activeModule, setActiveModule] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isStaffFormOpen, setIsStaffFormOpen] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [pendingUpdateData, setPendingUpdateData] = useState<Student | null>(null);

  const [staffToDelete, setStaffToDelete] = useState<Staff | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [pendingStaffUpdateData, setPendingStaffUpdateData] = useState<Staff | null>(null);

  const [actionType, setActionType] = useState<ActionType>(null);
  const [toast, setToast] = useState<ToastData>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchStudents = useCallback(async () => {
    setIsGlobalLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setToast({ message: err instanceof Error ? err.message : 'Failed to fetch students.', type: 'error' });
    } finally {
      setIsGlobalLoading(false);
    }
  }, []);

  const fetchStaff = useCallback(async () => {
    setIsGlobalLoading(true);
    try {
      const data = await getStaff();
      setStaff(data);
    } catch (err) {
      setToast({ message: err instanceof Error ? err.message : 'Failed to fetch staff directory.', type: 'error' });
    } finally {
      setIsGlobalLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  useEffect(() => {
    if (activeModule === 'staff') {
      fetchStaff();
    }
  }, [activeModule, fetchStaff]);
  
  const isActionInProgress = isFormOpen || isPinModalOpen || isConfirmModalOpen;

  const filteredStudents = useMemo(() => {
    if (!searchTerm.trim()) return students;
    const lowercasedTerm = searchTerm.toLowerCase();
    return students.filter(student =>
      Object.values(student).some(value =>
        String(value).toLowerCase().includes(lowercasedTerm)
      )
    );
  }, [students, searchTerm]);

  const handleAddStudent = () => {
    setSelectedStudent(null);
    setIsFormOpen(true);
  };

  const handleAddStaff = () => {
    setIsStaffFormOpen(true);
  };

  const handleEditStaff = (member: Staff) => {
    setSelectedStaff(member);
    setIsStaffFormOpen(true);
  };

  const handleStaffDeleteRequest = (member: Staff) => {
    setStaffToDelete(member);
    setIsConfirmModalOpen(true);
  };

  const handleStaffSubmit = async (staffData: Omit<Staff, 'id'> | Staff) => {
    if ('id' in staffData && staffData.id) {
        setPendingStaffUpdateData(staffData as Staff);
        setActionType('update');
        setIsPinModalOpen(true);
        setIsStaffFormOpen(false);
    } else {
        setIsGlobalLoading(true);
        try {
          const newStaffMember = await addStaff(staffData);
          setStaff(prev => [newStaffMember, ...prev]);
          setToast({ message: 'Staff member added successfully!', type: 'success' });
          setIsStaffFormOpen(false);
        } catch (err) {
          setToast({ message: err instanceof Error ? err.message : 'Failed to add staff member.', type: 'error' });
        } finally {
          setIsGlobalLoading(false);
        }
    }
  };

  const handleEditStudent = (student: Student) => {
    setSelectedStudent(student);
    setIsFormOpen(true);
  };
  
  const handleDeleteRequest = (student: Student) => {
    setStudentToDelete(student);
    setIsConfirmModalOpen(true);
  };
  
  const handleConfirmDeletion = () => {
    setIsConfirmModalOpen(false);
    if (studentToDelete || staffToDelete) {
      setActionType('delete');
      setIsPinModalOpen(true);
    }
  };

  const handleFormSubmit = async (studentData: Omit<Student, 'id'> | Student) => {
    if ('id' in studentData && studentData.id) {
       setPendingUpdateData(studentData);
       setActionType('update');
       setIsPinModalOpen(true);
       setIsFormOpen(false);
    } else {
      setIsGlobalLoading(true);
      try {
        const studentWithTotal = {
            ...studentData,
            totalFees: (studentData.admissionFee || 0) + (studentData.tuitionFee || 0) + (studentData.cautionDeposit || 0)
        }
        const newStudent = await addStudent(studentWithTotal as Student);
        setStudents(prev => [newStudent, ...prev]);
        setToast({ message: 'Student added successfully!', type: 'success' });
        setIsFormOpen(false);
      } catch (err) {
        setToast({ message: err instanceof Error ? err.message : 'Failed to add student.', type: 'error' });
      } finally {
        setIsGlobalLoading(false);
      }
    }
  };

  const handlePinConfirm = async (pin: string) => {
    setIsPinModalOpen(false);
    setIsGlobalLoading(true);

    if (actionType === 'update' && pendingUpdateData) {
      try {
        const updatedStudent = await updateStudent(pendingUpdateData, pin);
        setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
        setToast({ message: 'Student updated successfully!', type: 'success' });
      } catch (err) {
        setToast({ message: err instanceof Error ? err.message : 'Failed to update student.', type: 'error' });
      } finally {
        setPendingUpdateData(null);
        setSelectedStudent(null);
      }
    } else if (actionType === 'update' && pendingStaffUpdateData) {
      try {
        const updatedMember = await updateStaff(pendingStaffUpdateData, pin);
        setStaff(prev => prev.map(s => s.id === updatedMember.id ? updatedMember : s));
        setToast({ message: 'Staff member updated successfully!', type: 'success' });
      } catch (err) {
        setToast({ message: err instanceof Error ? err.message : 'Failed to update staff member.', type: 'error' });
      } finally {
        setPendingStaffUpdateData(null);
        setSelectedStaff(null);
      }
    } else if (actionType === 'delete' && studentToDelete) {
      try {
        await deleteStudent(studentToDelete.id, pin);
        setStudents(prev => prev.filter(s => s.id !== studentToDelete.id));
        setToast({ message: 'Student deleted successfully!', type: 'success' });
      } catch (err) {
        setToast({ message: err instanceof Error ? err.message : 'Failed to delete student.', type: 'error' });
      } finally {
        setStudentToDelete(null);
      }
    } else if (actionType === 'delete' && staffToDelete) {
      try {
        await deleteStaff(staffToDelete.id, pin);
        setStaff(prev => prev.filter(s => s.id !== staffToDelete.id));
        setToast({ message: 'Staff member deleted successfully!', type: 'success' });
      } catch (err) {
        setToast({ message: err instanceof Error ? err.message : 'Failed to delete staff member.', type: 'error' });
      } finally {
        setStaffToDelete(null);
      }
    }
    
    setActionType(null);
    setIsGlobalLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        activeModule={activeModule} 
        setActiveModule={setActiveModule} 
        onLogout={onLogout}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30 no-print">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              {activeModule === 'timetable' ? 'Class Timetable' :
               activeModule === 'parents' ? 'Parent Directory' :
               activeModule === 'staff' ? 'Staff Management' :
               activeModule === 'visitors' ? 'Visitors Log' :
               activeModule === 'prospectus' ? 'School Prospectus' :
               activeModule.charAt(0)?.toUpperCase() + activeModule.slice(1)}
            </h1>
          </div>

          <div className="flex items-center gap-6">
            {activeModule === 'overview' && (
              <button
                onClick={handleAddStudent}
                disabled={isActionInProgress}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/20 disabled:bg-slate-400"
              >
                <Plus size={18} />
                <span className="hidden sm:inline">Add Student</span>
              </button>
            )}
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-8 overflow-y-auto">
          {isGlobalLoading && students.length === 0 && <Spinner />}
          {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeModule === 'overview' && (
                <div className="space-y-8">
                  <DashboardStats students={students} />
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Stats Column */}
                    <div className="lg:col-span-2 space-y-8">
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                          <h3 className="text-lg font-semibold">Newest Enrollments</h3>
                          <button onClick={() => setActiveModule('students')} className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All</button>
                        </div>
                        <div className="p-0">
                           {students.slice(0, 4).map((s, i) => (
                             <div key={s.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0">
                               <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-600 capitalize">
                                   {(s.name || 'S').charAt(0)}
                                 </div>
                                 <div>
                                   <p className="text-sm font-bold text-slate-900">{s.name}</p>
                                   <p className="text-xs text-slate-500">Class {s.class} • {s.admissionNumber}</p>
                                 </div>
                               </div>
                               <span className="text-xs font-bold text-slate-400">{new Date().toLocaleDateString()}</span>
                             </div>
                           ))}
                        </div>
                      </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-8">
                       <div className="bg-[#0f172a] p-6 rounded-2xl text-white shadow-xl relative overflow-hidden group">
                          <div className="relative z-10">
                            <h3 className="text-lg font-bold mb-1">Weekly Expenses</h3>
                            <p className="text-slate-400 text-xs mb-6">Calculated from school log</p>
                            <div className="flex items-baseline gap-2 mb-6">
                               <span className="text-3xl font-bold">₹42,850</span>
                               <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                                 <TrendingUp size={12} />
                                 12%
                               </span>
                            </div>
                            <button onClick={() => setActiveModule('financials')} className="w-full py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-bold rounded-xl transition-all border border-white/10">
                               Detailed Report
                            </button>
                          </div>
                          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                             <CreditCard size={120} />
                          </div>
                       </div>

                       <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                          <h3 className="text-lg font-semibold mb-4">Quick Shortcuts</h3>
                          <div className="space-y-3">
                            {[
                              { label: 'Class Timetable', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
                              { label: 'Bus Routes', icon: Bus, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                              { label: 'Visitors Log', icon: ClipboardList, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                            ].map((item, i) => (
                              <button 
                                key={i} 
                                onClick={() => {
                                  if (i === 0) setActiveModule('timetable');
                                  else if (i === 1) setActiveModule('transport');
                                  else if (i === 2) setActiveModule('visitors');
                                }}
                                className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-50 transition-all text-left"
                              >
                                <div className={`p-2 rounded-lg ${item.bg} ${item.color}`}>
                                  <item.icon size={18} />
                                </div>
                                <span className="text-sm font-bold text-slate-700">{item.label}</span>
                              </button>
                            ))}
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              )}

              {activeModule === 'students' && (
                <StudentTable 
                  students={filteredStudents} 
                  onEdit={handleEditStudent} 
                  onDelete={handleDeleteRequest} 
                  isLoading={isGlobalLoading && students.length === 0}
                  isActionInProgress={isActionInProgress}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                />
              )}

              {activeModule === 'staff' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                       <p className="text-slate-500 text-sm font-medium mb-1">Teaching Staff</p>
                       <p className="text-2xl font-bold">{staff.filter(s => s.role.toLowerCase().includes('teacher') || s.role.toLowerCase().includes('principal')).length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                       <p className="text-slate-500 text-sm font-medium mb-1">Supporting Staff</p>
                       <p className="text-2xl font-bold">{staff.filter(s => !s.role.toLowerCase().includes('teacher') && !s.role.toLowerCase().includes('principal')).length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                       <div>
                         <p className="text-slate-500 text-sm font-medium mb-1">Total Payroll</p>
                         <p className="text-2xl font-bold text-blue-600">
                           ₹{(staff.reduce((acc, s) => acc + (Number(s.salary) || 0), 0) / 100000).toFixed(1)}L
                         </p>
                       </div>
                       <TrendingUp className="text-emerald-500" />
                    </div>
                  </div>
                  
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                      <h3 className="text-lg font-bold">Staff Directory</h3>
                      <button 
                        onClick={handleAddStaff}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl uppercase tracking-wider transition-all"
                      >
                        <Plus size={14} /> Add Member
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-100">
                          <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Staff Name</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Designation</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Department</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Contact</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {staff.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                No staff members found.
                              </td>
                            </tr>
                          ) : staff.map((member) => (
                            <tr key={member.id} className="hover:bg-slate-50/50 group transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-xs font-bold uppercase">
                                    {(member.name || 'S').charAt(0)}
                                  </div>
                                  <span className="font-bold text-slate-900 text-sm">{member.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-600">{member.role}</td>
                              <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium uppercase">{member.dept}</span>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-500">{member.phoneNumber}</td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button
                                    onClick={() => handleEditStaff(member)}
                                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                  >
                                    <Settings size={16} />
                                  </button>
                                  <button
                                    onClick={() => handleStaffDeleteRequest(member)}
                                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                  >
                                    <X size={16} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeModule === 'parents' && (
                <div className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {students.slice(0, 6).map(s => (
                        <div key={s.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-200 transition-all group">
                           <div className="flex items-center gap-4 mb-4">
                             <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                               <HeartHandshake size={24} />
                             </div>
                             <div>
                               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Father's Name</p>
                               <p className="font-bold text-slate-900">{s.fatherName}</p>
                             </div>
                           </div>
                           <div className="space-y-3 pt-3 border-t border-slate-50">
                             <div className="flex items-center justify-between">
                               <span className="text-xs text-slate-500">Student</span>
                               <span className="text-xs font-bold text-slate-900">{s.name} (Class {s.class})</span>
                             </div>
                             <div className="flex items-center justify-between">
                               <span className="text-xs text-slate-500">Phone</span>
                               <span className="text-xs font-bold text-blue-600">{s.phoneNumber}</span>
                             </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              {activeModule === 'timetable' && (
                <TimetableModule setToast={setToast} />
              )}

              {activeModule === 'financials' && (
                <ExpensesModule setToast={setToast} />
              )}

              {activeModule === 'transport' && (
                <TransportModule students={students} />
              )}

              {activeModule === 'visitors' && (
                <VisitorsModule setToast={setToast} />
              )}

              {activeModule === 'prospectus' && (
                <SchoolProspectus />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Modals */}
      {isFormOpen && (
        <StudentForm
          onSubmit={handleFormSubmit}
          onCancel={() => { setIsFormOpen(false); setSelectedStudent(null); }}
          initialData={selectedStudent}
          isSubmitting={isGlobalLoading}
        />
      )}

      {isStaffFormOpen && (
        <StaffForm
          onSubmit={handleStaffSubmit}
          onCancel={() => { setIsStaffFormOpen(false); setSelectedStaff(null); }}
          initialData={selectedStaff}
          isSubmitting={isGlobalLoading}
        />
      )}
      
      {isPinModalOpen && (
        <AdminPinModal
          isOpen={isPinModalOpen}
          onConfirm={handlePinConfirm}
          onCancel={() => { 
            setIsPinModalOpen(false); 
            setPendingUpdateData(null); 
            setStudentToDelete(null); 
            setPendingStaffUpdateData(null);
            setStaffToDelete(null);
            setActionType(null); 
          }}
          actionName={
            actionType === 'update' && pendingUpdateData ? `update student ${pendingUpdateData.name}` : 
            actionType === 'update' && pendingStaffUpdateData ? `update staff ${pendingStaffUpdateData.name}` :
            actionType === 'delete' && studentToDelete ? `delete student ${studentToDelete.name}` :
            actionType === 'delete' && staffToDelete ? `delete staff ${staffToDelete.name}` :
            'confirm action'
          }
        />
      )}

      {isConfirmModalOpen && (studentToDelete || staffToDelete) && (
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          onConfirm={handleConfirmDeletion}
          onCancel={() => { setIsConfirmModalOpen(false); setStudentToDelete(null); setStaffToDelete(null); }}
          title="Confirm Deletion"
          message={<>Are you sure you want to delete <span className="font-bold">{(studentToDelete || staffToDelete)?.name}</span>?</>}
          confirmButtonText="Delete"
          confirmButtonVariant="danger"
        />
      )}
    </div>
  );
};

export default Dashboard;