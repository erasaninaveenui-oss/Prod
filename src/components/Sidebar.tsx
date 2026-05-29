import React from 'react';
import { motion } from 'motion/react';
import { SchoolLogo } from './SchoolLogo';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  LogOut, 
  X,
  GraduationCap,
  Calendar,
  Bus,
  ClipboardList,
  HeartHandshake,
  BookOpen
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'parents', label: 'Parent Directory', icon: HeartHandshake },
  { id: 'staff', label: 'Staff Management', icon: GraduationCap },
  { id: 'timetable', label: 'Class Timetable', icon: Calendar },
  { id: 'financials', label: 'Financials', icon: CreditCard },
  { id: 'transport', label: 'Transport', icon: Bus },
  { id: 'visitors', label: 'Visitors Log', icon: ClipboardList },
  { id: 'prospectus', label: 'School Prospectus', icon: BookOpen },
];

const Sidebar: React.FC<SidebarProps> = ({ 
  activeModule, 
  setActiveModule, 
  onLogout,
  isOpen,
  setIsOpen 
}) => {
  const [schoolName, setSchoolName] = React.useState('IRA SPARKS');

  React.useEffect(() => {
    const loadSchoolName = () => {
      const stored = localStorage.getItem('SCHOOL_NAME');
      if (stored) {
        // Clean up E.M. school suffix if any for better aesthetic sidebar spacing
        const cleaned = stored.replace(/\s+E\.M\.\s+SCHOOL/i, '').replace(/\s+school/i, '').trim();
        setSchoolName(cleaned);
      } else {
        setSchoolName('IRA SPARKS');
      }
    };
    
    loadSchoolName();
    window.addEventListener('school-settings-updated', loadSchoolName);
    return () => {
      window.removeEventListener('school-settings-updated', loadSchoolName);
    };
  }, []);

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-[#0f172a] border-r border-white/5 transition-transform duration-300 transform lg:translate-x-0 lg:static lg:inset-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="flex items-center justify-between h-20 px-6 border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-12 h-12 flex-shrink-0">
                <SchoolLogo size={46} variant="light" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">{schoolName}</span>
            </div>
            <button 
              className="p-2 text-slate-400 hover:text-white lg:hidden"
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveModule(item.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex items-center w-full gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
                    isActive 
                      ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
                      : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                  )}
                >
                  <Icon size={20} className={cn(
                    "transition-colors",
                    isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"
                  )} />
                  {item.label}
                  {isActive && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Section / Logout */}
          <div className="p-4 mt-auto border-t border-white/5">
            <button
              onClick={onLogout}
              className="flex items-center w-full gap-3 px-4 py-3 text-sm font-medium text-slate-400 transition-all rounded-xl hover:text-red-400 hover:bg-red-500/10 group"
            >
              <LogOut size={20} className="text-slate-500 group-hover:text-red-400" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
