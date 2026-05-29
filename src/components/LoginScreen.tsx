import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { loginUser, enableDemoMode } from '../services/sheetService';
import { User, Lock, ArrowRight, Loader2, WifiOff, BookOpen, LogIn } from 'lucide-react';
import { ADMIN_USERNAME } from '../config';
import ConnectivityTroubleshooter from './ConnectivityTroubleshooter';
import { SchoolLogo } from './SchoolLogo';
import { SchoolProspectus } from './SchoolProspectus';

interface LoginScreenProps {
  onLoginSuccess: (token: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [username] = useState(ADMIN_USERNAME);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTroubleshooterOpen, setIsTroubleshooterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'login' | 'prospectus'>('login');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setError(null);
    setIsLoading(true);

    try {
      const { token } = await loginUser(username, password);
      onLoginSuccess(token);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed. Please check your credentials.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0f172a] selection:bg-blue-500/30 p-4 md:p-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -left-[10%] w-[70%] h-[70%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -bottom-[40%] -right-[10%] w-[70%] h-[70%] rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'prospectus' ? (
          <motion.div
            key="prospectus"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl z-10 space-y-4"
          >
            <div className="flex justify-start">
              <button
                onClick={() => setViewMode('login')}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/10 transition-all cursor-pointer"
              >
                <LogIn size={14} />
                <span>Return to Admin Login</span>
              </button>
            </div>
            <SchoolProspectus onClose={() => setViewMode('login')} showCloseButton />
          </motion.div>
        ) : (
          <motion.div 
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center px-2"
          >
            {/* Visual Marketing Spotlight Column (Lefthand Side on Wide Screens) */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full min-h-[460px] text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/30 rounded-full text-[10px] font-extrabold uppercase tracking-widest">
                    ★ ADMISSIONS 2026-2027 OPEN
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                    Preparing For The Future
                  </h2>
                  <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">
                    Nursery to 10th Class (E/M)
                  </p>
                </div>

                <p className="text-slate-300 text-xs md:text-sm font-medium leading-relaxed">
                  Welcome to IRA SPARKS E.M. School. We blend comprehensive academic quality with holistic developmental programs to cultivate the leaders of tomorrow.
                </p>

                {/* Elegant, clean and unmixed list of key programs */}
                <div className="space-y-3.5 pt-2">
                  {[
                    { title: "IIT-JEE & NEET Foundation", desc: "Scientific coaching curriculum from Grade 6 to 10." },
                    { title: "Sainik & Navodaya Coaching", desc: "Special targeted prep for Grades 4 & 5." },
                    { title: "Smart & Secure Campus", desc: "Digital classrooms with full CCTV surveillance." },
                  ].map((feat, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="text-amber-400 font-bold mt-0.5 text-sm">♦</span>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">{feat.title}</h4>
                        <p className="text-[11px] text-slate-400 font-medium mt-0.5">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons & Details at bottom of column */}
              <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div className="text-left space-y-0.5">
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Contact Administration</p>
                  <p className="text-xs text-slate-300 font-bold">9866 730 895, 9494 645 884</p>
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode('prospectus')}
                  className="flex items-center gap-1.5 px-4 h-9 bg-gradient-to-r from-red-650 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-extrabold rounded-xl text-[10px] uppercase tracking-wider shadow-md transition-all cursor-pointer border border-amber-455/20 group whitespace-nowrap"
                >
                  <BookOpen size={11} className="group-hover:translate-y-[-1px] transition-transform" />
                  <span>View Prospectus</span>
                </button>
              </div>
            </div>

            {/* Admin Login Panel Column (Righthand Side) */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col justify-between h-full min-h-[460px]">
              <div className="space-y-6">
                <div className="text-center flex flex-col items-center justify-center">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="mb-3"
                  >
                    <SchoolLogo size={90} variant="light" />
                  </motion.div>
                  <h1 className="text-xl font-bold text-white tracking-tight text-center">IRA SPARKS</h1>
                  <p className="mt-1 text-slate-400 font-medium text-[11px] text-center">E.M. School Admin Portal</p>
                </div>

                <div className="relative flex items-center">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-3 text-[9px] text-slate-500 font-bold uppercase tracking-widest">Sign In To Dashboard</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-semibold text-slate-300 ml-1">Username</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <User size={16} />
                      </div>
                      <input
                        type="text"
                        value={username}
                        readOnly
                        className="w-full h-11 pl-11 pr-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all cursor-not-allowed opacity-60"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-semibold text-slate-300 ml-1">Password</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <Lock size={16} />
                      </div>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoFocus
                        required
                        className="w-full h-11 pl-11 pr-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/55 transition-all"
                      />
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3"
                      >
                        <div className="p-3 text-[11px] font-medium text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg space-y-1">
                          <div>{error}</div>
                          {error.includes('credentials') && (
                            <p className="text-[10px] text-slate-300 font-normal">
                              Hint: Password matches Apps Script config. Default is: <code className="text-blue-300 font-mono font-bold bg-slate-900 border border-white/5 py-0.5 px-1 rounded">irasparks@2025</code>
                            </p>
                          )}
                        </div>
                        {error.includes('fetch') || error.includes('Connection') || error.includes('Status') || error.includes('403') || error.includes('proxy') || error.includes('Authorization') || error.includes('Access') ? (
                          <button
                            type="button"
                            onClick={() => setIsTroubleshooterOpen(true)}
                            className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-all"
                          >
                            <WifiOff size={14} />
                            Run Connectivity Troubleshooter
                          </button>
                        ) : null}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={isLoading || !password}
                    className="relative w-full h-11 mt-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 group overflow-hidden"
                  >
                    <AnimatePresence mode="wait">
                      {isLoading ? (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Loader2 className="w-5 h-5 animate-spin" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="content"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-xs"
                        >
                          <span>Sign In</span>
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </form>
              </div>

              <div className="pt-6 border-t border-white/10 mt-6">
                <p className="text-center text-[10px] text-slate-500">
                  IRA SPARKS E.M. School &copy; {new Date().getFullYear()}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConnectivityTroubleshooter 
        isOpen={isTroubleshooterOpen}
        onClose={() => setIsTroubleshooterOpen(false)}
      />
    </div>
  );
};

export default LoginScreen;
