import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Users, BookOpen, IndianRupee, TrendingUp } from 'lucide-react';
import { Student } from '../types';

interface DashboardStatsProps {
  students: Student[];
}

const StatCard = ({ 
  label, 
  value, 
  icon: Icon, 
  color, 
  index 
}: { 
  label: string; 
  value: string | number; 
  icon: any; 
  color: string;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-xl bg-${color}-50 text-${color}-600 border border-${color}-100`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
      </div>
    </div>
  </motion.div>
);

const DashboardStats: React.FC<DashboardStatsProps> = ({ students }) => {
  const totalStudents = useMemo(() => students.length, [students]);

  const totalFees = useMemo(() => {
    return students.reduce((acc, student) => acc + (student.totalFees || 0), 0);
  }, [students]);

  const uniqueClassesCount = useMemo(() => {
    return new Set(students.map(s => s.class)).size;
  }, [students]);

  return (
    <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-3">
      <StatCard 
        label="Total Students" 
        value={totalStudents} 
        icon={Users} 
        color="blue" 
        index={0}
      />
      <StatCard 
        label="Total Fees Collected" 
        value={`₹${totalFees.toLocaleString('en-IN')}`} 
        icon={IndianRupee} 
        color="emerald" 
        index={1}
      />
      <StatCard 
        label="Active Classes" 
        value={uniqueClassesCount} 
        icon={BookOpen} 
        color="amber" 
        index={2}
      />
    </div>
  );
};

export default React.memo(DashboardStats);