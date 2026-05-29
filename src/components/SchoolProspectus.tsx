import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  Tv, 
  Brain, 
  Globe, 
  Award, 
  Smile,
  Music, 
  Shield, 
  Phone, 
  MapPin, 
  Smartphone, 
  Heart,
  Flame,
  Bus,
  Activity,
  HeartHandshake,
  X,
  Printer
} from 'lucide-react';

interface SchoolProspectusProps {
  onClose?: () => void;
  showCloseButton?: boolean;
}

export const SchoolProspectus: React.FC<SchoolProspectusProps> = ({ onClose, showCloseButton = false }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'academics' | 'extracurricular' | 'facilities' | 'foundation'>('all');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 bg-slate-50 min-h-screen pb-12 selection:bg-blue-500/20">
      {/* Top action bar */}
      <div className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl border border-slate-200 no-print">
        <div className="flex items-center gap-3">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Admission Open for Academic Year 2026-2027</h2>
            <p className="text-xs text-slate-500">Ages: Nursery to 10th Class (E/M)</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition-all cursor-pointer"
          >
            <Printer size={14} />
            <span>Print Prospectus</span>
          </button>
          {showCloseButton && onClose && (
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Main interactive Prospectus / Poster Card */}
      <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden print:shadow-none print:border-none print:m-0">
        
        {/* Poster Header Panel */}
        <div className="bg-[#b91c1c] text-white p-6 md:p-10 relative overflow-hidden text-center flex flex-col items-center justify-center border-b-[8px] border-[#fbbf24]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-1 border-2 border-[#fbbf24] shadow-md">
              <img src="/logo-emblem.png" alt="IRA SPARKS Logo" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              <Award className="w-8 h-8 text-[#b91c1c]" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight select-none">
                IRA SPARKS E.M. SCHOOL
              </h1>
              <p className="text-[#fbbf24] font-bold text-sm md:text-base tracking-widest uppercase mt-1">
                We Prepare for the Future
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs font-bold uppercase tracking-wider md:text-sm bg-black/20 px-4 py-2 rounded-xl border border-white/10">
            <span className="text-white">Nursery to 10th Class (E/M)</span>
            <span className="text-[#fbbf24] hidden sm:inline">•</span>
            <span className="text-[#fbbf24]">Recognised by Govt of AP</span>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-semibold text-slate-100">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/5">
              <MapPin size={15} className="text-[#fbbf24]" />
              Vijayalakshmi Nagar, Podalakur Road, SPSR Nellore District
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/5">
              <Phone size={15} className="text-[#fbbf24]" />
              Cell: 9866 730 895, 9494 645 884
            </span>
          </div>
        </div>

        {/* Filter Tab Row (Non-Printable) */}
        <div className="flex border-b border-slate-200 bg-slate-50/50 p-2 gap-1 overflow-x-auto no-print">
          {[
            { id: 'all', label: 'Overview' },
            { id: 'academics', label: 'Academic Qualities' },
            { id: 'extracurricular', label: 'Extra-Curriculars' },
            { id: 'facilities', label: 'Facilities' },
            { id: 'foundation', label: 'IIT & Coaching' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-xs' 
                  : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Poster Content Grid */}
        <div className="p-6 md:p-8 space-y-8">
          
          {/* Main 3 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Column 1: Academic Qualities */}
            {(activeTab === 'all' || activeTab === 'academics') && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border-t-4 border-blue-600 border border-slate-200/80 p-5 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <BookOpen size={18} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-base">ACADEMIC QUALITIES</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    { text: 'A Comprehensive & engaging curriculum matching international standards.', icon: BookOpen },
                    { text: 'Highly Qualified, Dedicated, and Passional Teaching team.', icon: Users },
                    { text: 'Limited strength in each class to provide tailored individual desk focus.', icon: Smile },
                    { text: 'Audio & Visual along with a scientific "Play way" method of Teaching.', icon: Tv },
                    { text: 'Personal and intensive customized care of slow learners.', icon: Heart },
                    { text: 'Special scientific training on Abacus math skills.', icon: Brain },
                    { text: 'Express English learning lab to cultivate language fluency.', icon: Globe },
                    { text: 'Financial Literacy and Entrepreneurship Foundation courses.', icon: Award }
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-slate-600 leading-relaxed font-medium">
                      <span className="text-blue-600 font-bold self-start mt-1">♦</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Column 2: Extra Curricular Activities */}
            {(activeTab === 'all' || activeTab === 'extracurricular') && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border-t-4 border-emerald-600 border border-slate-200/80 p-5 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <Activity size={18} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-base">EXTRA CURRICULARS</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    { text: 'Exciting Dance, Instrumental Music, Visual Art & Craft classes.', icon: Music },
                    { text: 'Disciplined Karate, Mindful Yoga, and Meditation classes.', icon: Shield },
                    { text: 'Smart interactive educational technologies incorporated.', icon: Smartphone },
                    { text: 'Spacious school playground fully equipped for diverse Sports & Games.', icon: Shield },
                    { text: 'Educational and recreational Field Trips organised yearly.', icon: Globe }
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-slate-600 leading-relaxed font-medium">
                      <span className="text-emerald-600 font-bold self-start mt-1">♦</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Column 3: Facilities and Resources */}
            {(activeTab === 'all' || activeTab === 'facilities') && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border-t-4 border-indigo-600 border border-slate-200/80 p-5 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Shield size={18} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-base">FACILITIES & RESOURCES</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    { text: 'Impeccably maintained modern safe campus facilities.', icon: Smile },
                    { text: 'Smart and Digital technological support in all Class Rooms.', icon: Tv },
                    { text: 'Pure mineral water drinking stations installed to protect health.', icon: Heart },
                    { text: 'Full coverage C.C. Camera video surveillance in all classrooms.', icon: Shield },
                    { text: 'Reliable and extensive Transport network & medical emergency unit.', icon: Bus }
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-slate-600 leading-relaxed font-medium">
                      <span className="text-indigo-600 font-bold self-start mt-1">♦</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>

          {/* Banner 1: Special Focus & Coaching */}
          {(activeTab === 'all' || activeTab === 'foundation') && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-radial from-slate-900 to-indigo-950 p-6 rounded-2xl border border-indigo-500/20 shadow-lg text-white grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Flame size={13} className="animate-pulse" />
                  Special Focus
                </div>
                <h3 className="text-xl md:text-2xl font-black text-[#facc15] tracking-tight">
                  NAVODAYA, SAINIK & RMS COACHING
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed font-medium">
                  We render meticulous and targeted foundational preparation for Navodaya, Sainik and RMS admissions for 
                  <span className="text-white font-bold bg-indigo-800/80 px-1.5 py-0.5 rounded ml-1">4th & 5th Standard Students</span>.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Become a Doctor or an Engineer</h4>
                    <p className="text-xs text-slate-400">IIT-JEE, NEET & Professional Foundation</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Target Classes</span>
                  <span className="text-xs font-bold bg-yellow-400 text-[#0f172a] px-2.5 py-1 rounded-full uppercase">
                    Grades 6 - 10
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Bottom highlight row */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 md:p-6 text-center">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#b91c1c] mb-4">
              Quality Education. Strong Values. Bright Futures.
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {[
                { label: 'Comprehensive Curriculum', icon: BookOpen },
                { label: 'Qualified Teachers', icon: Users },
                { label: 'Individual Attention', icon: HeartHandshake },
                { label: 'Smart Tech in Class', icon: Tv },
                { label: 'Sports & Games', icon: Activity },
                { label: 'School Bus & Medic', icon: Bus }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-3.5 bg-white border border-slate-200 rounded-xl transition-all hover:shadow-xs group">
                  <div className="p-2.5 bg-slate-50 text-slate-700 rounded-xl group-hover:bg-[#b91c1c] group-hover:text-white transition-colors mb-2 shadow-2xs">
                    <item.icon size={16} />
                  </div>
                  <span className="text-[11px] font-bold text-slate-800 leading-tight block">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Poster Footer Banner */}
        <div className="bg-[#0f172a] text-center p-4 border-t border-white/5 text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
          <span>Quality Education</span>
          <span className="text-slate-600">•</span>
          <span>Strong Values</span>
          <span className="text-slate-600">•</span>
          <span>Bright Futures</span>
        </div>

      </div>
    </div>
  );
};
