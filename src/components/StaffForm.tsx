import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, User, Briefcase, Phone, IndianRupee, Landmark } from 'lucide-react';
import { Staff } from '../types';

interface StaffFormProps {
  onSubmit: (data: Omit<Staff, 'id'> | Staff) => void;
  onCancel: () => void;
  initialData?: Staff | null;
  isSubmitting?: boolean;
}

const StaffForm: React.FC<StaffFormProps> = ({ onSubmit, onCancel, initialData, isSubmitting }) => {
  const [formData, setFormData] = useState<Omit<Staff, 'id'>>({
    name: '',
    role: '',
    dept: '',
    phoneNumber: '',
    salary: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        role: initialData.role || '',
        dept: initialData.dept || '',
        phoneNumber: initialData.phoneNumber || '',
        salary: initialData.salary || '',
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Required';
    if (!formData.role.trim()) newErrors.role = 'Required';
    if (!formData.dept.trim()) newErrors.dept = 'Required';
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Required';
    else if (!/^\d{10}$/.test(formData.phoneNumber.trim())) newErrors.phoneNumber = 'Invalid format';
    if (!String(formData.salary).trim()) newErrors.salary = 'Required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const staffToSend = {
        ...formData,
        salary: Number(formData.salary) || 0
      };
      onSubmit(initialData ? { ...staffToSend, id: initialData.id } as Staff : staffToSend);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const { [name]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onCancel}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{initialData ? 'Edit Staff Member' : 'New Staff Registration'}</h2>
            <p className="text-sm text-slate-500">Manage employee personal and professional details</p>
          </div>
          <button onClick={onCancel} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-8 py-8 space-y-8">
          {/* Identity Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-blue-600">
              <User size={18} />
              <h3 className="text-sm font-bold uppercase tracking-wider">Identity & Role</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 ml-1">Full Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  className={`w-full h-11 px-4 bg-slate-50 border ${errors.name ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700 ml-1">Designation / Role</label>
                <input
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="e.g. Principal / HOD / Teacher"
                  className={`w-full h-11 px-4 bg-slate-50 border ${errors.role ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 ml-1">Department</label>
                    <select
                        name="dept"
                        value={formData.dept}
                        onChange={handleChange}
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.dept ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
                    >
                        <option value="">Select Department</option>
                        <option value="Administration">Administration</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Science">Science</option>
                        <option value="Social Studies">Social Studies</option>
                        <option value="English">English</option>
                        <option value="Telugu">Telugu</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Sports">Sports</option>
                        <option value="Support Staff">Support Staff</option>
                    </select>
                </div>
                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 ml-1">Contact Number</label>
                    <input
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.phoneNumber ? 'border-red-500' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
                    />
                </div>
            </div>
          </div>

          {/* Financial Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-emerald-600">
              <Landmark size={18} />
              <h3 className="text-sm font-bold uppercase tracking-wider">Salary Configuration</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-emerald-50/30 border border-emerald-100">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-emerald-700 ml-1 uppercase">Monthly Base Salary (₹)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-emerald-600">
                    <IndianRupee size={14} />
                  </div>
                  <input
                    type="number"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="0.00"
                    className={`w-full h-11 pl-10 pr-4 bg-white border ${errors.salary ? 'border-red-500' : 'border-emerald-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all`}
                  />
                </div>
              </div>
              <div className="flex items-end pb-1 px-4 italic text-xs text-slate-500">
                Salary details are secure and visible only to authorized personal.
              </div>
            </div>
          </div>
        </form>

        <div className="px-8 py-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-4">
          <button 
            type="button" 
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 disabled:bg-slate-400"
          >
            {isSubmitting ? 'Processing...' : (
              <>
                <Save size={18} />
                <span>{initialData ? 'Update Record' : 'Add Staff'}</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default StaffForm;
