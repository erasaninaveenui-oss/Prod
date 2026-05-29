import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Save, 
  User, 
  GraduationCap, 
  MapPin, 
  Phone, 
  IndianRupee,
  Heart,
  Bus,
  FileText,
  Users,
  Briefcase,
  Calendar,
  Globe,
  Map,
  ShieldAlert
} from 'lucide-react';
import { Student } from '../types';

const standardRoutes = [
  'YSR nagar',
  'Kumari gunta colony',
  'Sramika Nagar',
  'Kothur',
  'Ramakotaiah nagar',
  'Anjani modern city',
  'Teachers colony',
  'Police colony',
  'Revenue colony',
  'Gandhi Nagar road',
  'Dycus road',
  'Chanakya Puri street'
];

interface StudentFormProps {
  onSubmit: (student: Omit<Student, 'id'> | Student) => void;
  onCancel: () => void;
  initialData?: Student | null;
  isSubmitting: boolean;
}

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit, onCancel, initialData, isSubmitting }) => {
  const [activeTab, setActiveTab] = useState<'basic' | 'family' | 'address' | 'medical' | 'fees'>('basic');

  const [formData, setFormData] = useState({
    name: '',
    class: '',
    section: '',
    admissionNumber: '',
    fatherName: '',
    phoneNumber: '',
    address: '',
    
    // Personal details
    gender: '',
    dob: '',
    bloodGroup: '',
    nationality: 'Indian',
    religion: '',
    motherTongue: '',

    // Parent information
    motherName: '',
    motherPhone: '',
    fatherOccupation: '',
    parentEmail: '',

    // Address breakdown
    street: '',
    city: '',
    state: '',
    pinCode: '',

    // Transport
    transportMode: 'Private/Self',
    busRoute: '',
    pickupPoint: '',

    // Medical
    allergies: '',
    medicalConditions: '',
    emergencyContactName: '',
    emergencyContactPhone: '',

    // Academic data
    prevSchool: '',
    prevClass: '',
    prevYear: '',
    academicRemarks: '',

    // Improved fee fields
    admissionFee: '' as number | '',
    tuitionFee: '' as number | '',
    cautionDeposit: '' as number | '',
    transportFee: '' as number | '',
    activityFee: '' as number | '',
    terminalFee: '' as number | '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      // Intelligently seed street/city/state/pincode from long legacy address string if they are empty
      let parsedStreet = initialData.street || '';
      let parsedCity = initialData.city || '';
      let parsedState = initialData.state || '';
      let parsedPin = initialData.pinCode || '';

      if (initialData.address && !parsedStreet && !parsedCity) {
        const parts = initialData.address.split(',').map(s => s.trim());
        if (parts.length >= 1) parsedStreet = parts[0];
        if (parts.length >= 2) parsedCity = parts[1];
        if (parts.length >= 3) {
          const zipMatch = parts[2].match(/(.*)-\s*(\d{6})/);
          if (zipMatch) {
            parsedState = zipMatch[1].trim();
            parsedPin = zipMatch[2].trim();
          } else {
            parsedState = parts[2];
          }
        }
      }

      setFormData({
        name: initialData.name || '',
        class: initialData.class || '',
        section: initialData.section || '',
        admissionNumber: initialData.admissionNumber || '',
        fatherName: initialData.fatherName || '',
        phoneNumber: initialData.phoneNumber || '',
        address: initialData.address || '',
        
        gender: initialData.gender || '',
        dob: initialData.dob || '',
        bloodGroup: initialData.bloodGroup || '',
        nationality: initialData.nationality || 'Indian',
        religion: initialData.religion || '',
        motherTongue: initialData.motherTongue || '',

        motherName: initialData.motherName || '',
        motherPhone: initialData.motherPhone || '',
        fatherOccupation: initialData.fatherOccupation || '',
        parentEmail: initialData.parentEmail || '',

        street: parsedStreet,
        city: parsedCity,
        state: parsedState,
        pinCode: parsedPin,

        transportMode: initialData.transportMode || 'Private/Self',
        busRoute: initialData.busRoute || '',
        pickupPoint: initialData.pickupPoint || '',

        allergies: initialData.allergies || '',
        medicalConditions: initialData.medicalConditions || '',
        emergencyContactName: initialData.emergencyContactName || '',
        emergencyContactPhone: initialData.emergencyContactPhone || '',

        prevSchool: initialData.prevSchool || '',
        prevClass: initialData.prevClass || '',
        prevYear: initialData.prevYear || '',
        academicRemarks: initialData.academicRemarks || '',

        admissionFee: initialData.admissionFee ?? '',
        tuitionFee: initialData.tuitionFee ?? '',
        cautionDeposit: initialData.cautionDeposit ?? '',
        transportFee: initialData.transportFee ?? '',
        activityFee: initialData.activityFee ?? '',
        terminalFee: initialData.terminalFee ?? '',
      });
    }
  }, [initialData]);

  // Synchronize address breakdown changes back to master address for backward compatibility
  const combinedAddress = useMemo(() => {
    const s = formData.street.trim();
    const c = formData.city.trim();
    const st = formData.state.trim();
    const p = formData.pinCode.trim();
    if (!s && !c && !st && !p) return formData.address;
    return [s, c, st, p ? `- ${p}` : ''].filter(Boolean).join(', ').replace(', - ', ' - ');
  }, [formData.street, formData.city, formData.state, formData.pinCode, formData.address]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Required';
    if (!formData.class.trim()) newErrors.class = 'Required';
    if (!formData.admissionNumber.trim()) newErrors.admissionNumber = 'Required';
    if (!formData.fatherName.trim()) newErrors.fatherName = 'Required';
    if (!formData.section.trim()) newErrors.section = 'Required';
    
    const phone = formData.phoneNumber.trim();
    if (!phone) {
      newErrors.phoneNumber = 'Required';
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phoneNumber = 'Must be 10 digits';
    }

    if (formData.parentEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.parentEmail.trim())) {
      newErrors.parentEmail = 'Invalid email';
    }

    if (formData.motherPhone.trim() && !/^\d{10}$/.test(formData.motherPhone.trim())) {
      newErrors.motherPhone = 'Must be 10 digits';
    }

    if (formData.emergencyContactPhone.trim() && !/^\d{10}$/.test(formData.emergencyContactPhone.trim())) {
      newErrors.emergencyContactPhone = 'Must be 10 digits';
    }

    setErrors(newErrors);

    // Auto-focus the tab having the invalid inputs
    if (newErrors.name || newErrors.admissionNumber || newErrors.class || newErrors.section) {
      setActiveTab('basic');
    } else if (newErrors.fatherName || newErrors.phoneNumber || newErrors.motherPhone || newErrors.parentEmail) {
      setActiveTab('family');
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const finalFormData = {
        ...formData,
        address: combinedAddress,
        admissionFee: Number(formData.admissionFee) || 0,
        tuitionFee: Number(formData.tuitionFee) || 0,
        cautionDeposit: Number(formData.cautionDeposit) || 0,
        transportFee: Number(formData.transportFee) || 0,
        activityFee: Number(formData.activityFee) || 0,
        terminalFee: Number(formData.terminalFee) || 0,
        totalFees: totalFees
    };

    if (initialData) {
      onSubmit({ ...initialData, ...finalFormData });
    } else {
      onSubmit(finalFormData);
    }
  };

  const totalFees = useMemo(() => {
    return (Number(formData.admissionFee) || 0) + 
           (Number(formData.tuitionFee) || 0) + 
           (Number(formData.cautionDeposit) || 0) +
           (Number(formData.transportFee) || 0) +
           (Number(formData.activityFee) || 0) +
           (Number(formData.terminalFee) || 0);
  }, [
    formData.admissionFee, 
    formData.tuitionFee, 
    formData.cautionDeposit,
    formData.transportFee,
    formData.activityFee,
    formData.terminalFee
  ]);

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
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header Block */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{initialData ? 'Edit Student Portal' : 'New Admission Register'}</h2>
            <p className="text-sm text-slate-500">Provide full student academic, parent background, transport and fee ledger metadata.</p>
          </div>
          <button onClick={onCancel} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
            <X size={20} />
          </button>
        </div>

        {/* Dynamic Navigation/Tab switch */}
        <div className="flex border-b border-slate-100 overflow-x-auto bg-slate-50/20 px-8 py-2 gap-2 scrollbar-none">
          {[
            { id: 'basic', label: 'Basic & Academic', icon: GraduationCap },
            { id: 'family', label: 'Personal & Family', icon: User },
            { id: 'address', label: 'Address & Route', icon: MapPin },
            { id: 'medical', label: 'Medical Safety', icon: Heart },
            { id: 'fees', label: 'Fee Structure', icon: IndianRupee },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/70'
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-8 py-8">
          
          <AnimatePresence mode="wait">
            {/* TAB 1: BASIC & ACADEMIC INFO */}
            {activeTab === 'basic' && (
              <motion.div
                key="basic-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-blue-600">
                    <GraduationCap size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Core School Registry Details</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Full Name *</label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.name ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
                      />
                      {errors.name && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Admission Number *</label>
                      <input
                        name="admissionNumber"
                        value={formData.admissionNumber}
                        onChange={handleChange}
                        placeholder="e.g. S-1004"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.admissionNumber ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
                      />
                      {errors.admissionNumber && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.admissionNumber}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Class *</label>
                        <input
                          name="class"
                          value={formData.class}
                          onChange={handleChange}
                          placeholder="e.g. 10"
                          className={`w-full h-11 px-4 bg-slate-50 border ${errors.class ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all`}
                        />
                        {errors.class && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.class}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Section *</label>
                        <input
                          name="section"
                          value={formData.section}
                          onChange={handleChange}
                          placeholder="e.g. A"
                          maxLength={1}
                          className={`w-full h-11 px-4 bg-slate-50 border ${errors.section ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all uppercase`}
                        />
                        {errors.section && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.section}</p>}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-6">
                  <div className="flex items-center gap-2 text-blue-600">
                    <FileText size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Previous Academic Background</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Institution Name</label>
                      <input
                        name="prevSchool"
                        value={formData.prevSchool}
                        onChange={handleChange}
                        placeholder="Name of previous school"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Previous Grade/Class</label>
                      <input
                        name="prevClass"
                        value={formData.prevClass}
                        onChange={handleChange}
                        placeholder="e.g. 9th Grade"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Completion Year</label>
                      <input
                        name="prevYear"
                        value={formData.prevYear}
                        onChange={handleChange}
                        placeholder="e.g. 2025"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Academic / Admission Notes</label>
                    <textarea
                      name="academicRemarks"
                      value={formData.academicRemarks}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Add any specific comments, transfer certificate remarks or special requirements"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: PERSONAL & FAMILY BACKGROUND */}
            {activeTab === 'family' && (
              <motion.div
                key="family-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Users size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Student Personal Profile</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Gender</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-sans"
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Date Of Birth</label>
                      <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-sans text-slate-700"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Blood Group</label>
                      <select
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-sans"
                      >
                        <option value="">Select Group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nationality</label>
                      <input
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleChange}
                        placeholder="Nationality"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Religion</label>
                      <input
                        name="religion"
                        value={formData.religion}
                        onChange={handleChange}
                        placeholder="e.g. Hinduism, Islam, etc."
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Mother Tongue</label>
                      <input
                        name="motherTongue"
                        value={formData.motherTongue}
                        onChange={handleChange}
                        placeholder="e.g. Telugu, English, Hindi"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-6">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Briefcase size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Parent & Contact Profiles</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Father / Guardian Full Name *</label>
                      <input
                        name="fatherName"
                        value={formData.fatherName}
                        onChange={handleChange}
                        placeholder="Father's full name"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.fatherName ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all`}
                      />
                      {errors.fatherName && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.fatherName}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Father's Occupation</label>
                      <input
                        name="fatherOccupation"
                        value={formData.fatherOccupation}
                        onChange={handleChange}
                        placeholder="Occupation"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Mother's Full Name</label>
                      <input
                        name="motherName"
                        value={formData.motherName}
                        onChange={handleChange}
                        placeholder="Mother's name"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Mother's Contact Phone</label>
                      <input
                        name="motherPhone"
                        value={formData.motherPhone}
                        onChange={handleChange}
                        maxLength={10}
                        placeholder="Mother's phone"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.motherPhone ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all`}
                      />
                      {errors.motherPhone && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.motherPhone}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Primary Contact Phone *</label>
                      <input
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        maxLength={10}
                        placeholder="Primary SMS and call contact"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.phoneNumber ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all`}
                      />
                      {errors.phoneNumber && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.phoneNumber}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Parent / Guardian E-mail</label>
                      <input
                        type="email"
                        name="parentEmail"
                        value={formData.parentEmail}
                        onChange={handleChange}
                        placeholder="guardian@example.com"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.parentEmail ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all`}
                      />
                      {errors.parentEmail && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.parentEmail}</p>}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: RESIDENTIAL ADDRESS & BUS ROUTES */}
            {activeTab === 'address' && (
              <motion.div
                key="address-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <MapPin size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Residential Address Breakdown</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Street / Apartment Details</label>
                      <input
                        name="street"
                        value={formData.street}
                        onChange={handleChange}
                        placeholder="House no., Street, Colony details"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">City / Town</label>
                      <input
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="City"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">State</label>
                        <input
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          placeholder="State"
                          className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">ZIP / Postal Code</label>
                        <input
                          name="pinCode"
                          value={formData.pinCode}
                          onChange={handleChange}
                          maxLength={6}
                          placeholder="Pin code"
                          className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Synthesized Live Address Preview</p>
                    <p className="text-sm font-semibold text-slate-700 italic">
                      {combinedAddress || 'Empty address fields. Please enter location above.'}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-6">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <Bus size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Transport & Commute Ledger</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Transport Mode</label>
                      <select
                        name="transportMode"
                        value={formData.transportMode}
                        onChange={handleChange}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans"
                      >
                        <option value="Private/Self">Private / Self Commute</option>
                        <option value="School Bus">Official School Bus Route</option>
                        <option value="Hostel">Resident Hostel Boarder</option>
                        <option value="Public Transport">Public Commute</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Bus Route / No.</label>
                      <select
                        name="busRoute"
                        value={
                          !formData.busRoute
                            ? ""
                            : standardRoutes.some(r => r.toLowerCase() === formData.busRoute.trim().toLowerCase())
                            ? standardRoutes.find(r => r.toLowerCase() === formData.busRoute.trim().toLowerCase())
                            : "Others"
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'Others') {
                            setFormData(prev => ({ ...prev, busRoute: 'Custom Route' }));
                          } else {
                            setFormData(prev => ({ ...prev, busRoute: val }));
                          }
                        }}
                        disabled={formData.transportMode !== 'School Bus'}
                        className="w-full h-11 px-4 bg-slate-50 disabled:bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans"
                      >
                        <option value="">-- Select Route --</option>
                        <option value="YSR nagar">YSR nagar</option>
                        <option value="Kumari gunta colony">Kumari gunta colony</option>
                        <option value="Sramika Nagar">Sramika Nagar</option>
                        <option value="Kothur">Kothur</option>
                        <option value="Ramakotaiah nagar">Ramakotaiah nagar</option>
                        <option value="Anjani modern city">Anjani modern city</option>
                        <option value="Teachers colony">Teachers colony</option>
                        <option value="Police colony">Police colony</option>
                        <option value="Revenue colony">Revenue colony</option>
                        <option value="Gandhi Nagar road">Gandhi Nagar road</option>
                        <option value="Dycus road">Dycus road</option>
                        <option value="Chanakya Puri street">Chanakya Puri street</option>
                        <option value="Others">Others / Custom Location...</option>
                      </select>

                      {formData.transportMode === 'School Bus' && formData.busRoute && !standardRoutes.some(r => r.toLowerCase() === formData.busRoute.trim().toLowerCase()) && (
                        <div className="space-y-1 mt-2 animate-in fade-in slide-in-from-top-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Specify Location</label>
                          <input
                            type="text"
                            name="busRoute"
                            value={formData.busRoute === 'Custom Route' ? '' : formData.busRoute}
                            onChange={handleChange}
                            placeholder="Type custom route name..."
                            className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Pickup Point</label>
                      <input
                        name="pickupPoint"
                        value={formData.pickupPoint}
                        onChange={handleChange}
                        disabled={formData.transportMode !== 'School Bus'}
                        placeholder="e.g. Metro Pillar 1400"
                        className="w-full h-11 px-4 bg-slate-50 disabled:bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: MEDICAL HISTORY & EMERGENCY CONTROLS */}
            {activeTab === 'medical' && (
              <motion.div
                key="medical-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-rose-600">
                    <Heart size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Student Health Profile</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Allergies</label>
                      <input
                        name="allergies"
                        value={formData.allergies}
                        onChange={handleChange}
                        placeholder="e.g. Peanuts, Penicillin, Dust allergies"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Chronic Details / Medical Conditions</label>
                      <input
                        name="medicalConditions"
                        value={formData.medicalConditions}
                        onChange={handleChange}
                        placeholder="e.g. Asthma, Diabetic (type I), Blood Pressure, None"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-6">
                  <div className="flex items-center gap-2 text-rose-600">
                    <ShieldAlert size={18} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">Independent Emergency Signatory</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Emergency Contact Person</label>
                      <input
                        name="emergencyContactName"
                        value={formData.emergencyContactName}
                        onChange={handleChange}
                        placeholder="Contact representative name"
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Emergency Contact Phone</label>
                      <input
                        name="emergencyContactPhone"
                        value={formData.emergencyContactPhone}
                        onChange={handleChange}
                        maxLength={10}
                        placeholder="10-digit emergency phone connection"
                        className={`w-full h-11 px-4 bg-slate-50 border ${errors.emergencyContactPhone ? 'border-red-500 ring-1 ring-red-500/20' : 'border-slate-200'} rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 transition-all`}
                      />
                      {errors.emergencyContactPhone && <p className="text-[10px] font-semibold text-red-500 mt-0.5">{errors.emergencyContactPhone}</p>}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 5: COMPREHENSIVE FEE LEDGER AND TOTALS */}
            {activeTab === 'fees' && (
              <motion.div
                key="fees-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-2 text-emerald-600">
                  <IndianRupee size={18} />
                  <h3 className="text-xs font-bold uppercase tracking-wider">Robust Fee Breakdown ledger</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 rounded-2xl bg-emerald-50/20 border border-emerald-100">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-700 uppercase">Admission Fee (₹)</label>
                    <input
                      type="number"
                      name="admissionFee"
                      value={formData.admissionFee}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full h-11 px-4 bg-white border border-emerald-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans font-semibold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-700 uppercase">Tuition Fee (₹)</label>
                    <input
                      type="number"
                      name="tuitionFee"
                      value={formData.tuitionFee}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full h-11 px-4 bg-white border border-emerald-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans font-semibold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-700 uppercase">Caution Deposit (₹)</label>
                    <input
                      type="number"
                      name="cautionDeposit"
                      value={formData.cautionDeposit}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full h-11 px-4 bg-white border border-emerald-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans font-semibold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-700 uppercase">Transport Fee (₹)</label>
                    <input
                      type="number"
                      name="transportFee"
                      value={formData.transportFee}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full h-11 px-4 bg-white border border-emerald-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans font-semibold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-700 uppercase">Activity Fee (₹)</label>
                    <input
                      type="number"
                      name="activityFee"
                      value={formData.activityFee}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full h-11 px-4 bg-white border border-emerald-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans font-semibold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-700 uppercase">Terminal & Exam Fee (₹)</label>
                    <input
                      type="number"
                      name="terminalFee"
                      value={formData.terminalFee}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full h-11 px-4 bg-white border border-emerald-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-sans font-semibold text-slate-800"
                    />
                  </div>
                </div>

                <div className="p-6 bg-emerald-50/40 border border-emerald-200 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Aggregated Total Outlay</h4>
                    <p className="text-xs text-slate-500">Includes all admission, recurring transport, and semester terminal charges sum.</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-800 uppercase block tracking-wider">Total Ledger Amount</span>
                    <span className="text-2xl font-black text-emerald-900 font-sans">
                      ₹{totalFees.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
        </form>

        {/* Footer actions */}
        <div className="px-8 py-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex gap-1 items-center text-slate-400">
            <span className="text-xs font-semibold">Active:</span>
            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded uppercase">Tab {activeTab === 'basic' ? '1' : activeTab === 'family' ? '2' : activeTab === 'address' ? '3' : activeTab === 'medical' ? '4' : '5'} / 5</span>
          </div>

          <div className="flex gap-4">
            <button 
              type="button" 
              onClick={onCancel}
              disabled={isSubmitting}
              className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button 
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 disabled:bg-slate-400"
            >
              {isSubmitting ? 'Syncing...' : (
                <>
                  <Save size={18} />
                  <span>{initialData ? 'Update Records' : 'Save Admission'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default React.memo(StudentForm);
