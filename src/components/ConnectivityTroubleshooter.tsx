import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  testConnection, 
  getActiveScriptUrl, 
  saveScriptUrlOverride, 
  clearScriptUrlOverride 
} from '../services/sheetService';
import { SCRIPT_URL } from '../config';
import { AlertCircle, CheckCircle2, ChevronRight, ExternalLink, RefreshCw, X, Save, RotateCcw, Link2, Info } from 'lucide-react';

interface TroubleshooterProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConnectivityTroubleshooter: React.FC<TroubleshooterProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  
  // Script URL state
  const [inputUrl, setInputUrl] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setInputUrl(getActiveScriptUrl());
      setStatus('idle');
      setErrorDetails(null);
      setResult(null);
      setIsSaved(false);
      setNotification(null);
    }
  }, [isOpen]);

  const performTest = async () => {
    if (!inputUrl.trim() || !inputUrl.includes('/exec')) {
      setStatus('error');
      setErrorDetails('Invalid URL format. A valid Google Apps Script Web App URL must end with "/exec".');
      return;
    }

    setStatus('testing');
    setErrorDetails(null);
    try {
      const data = await testConnection(inputUrl.trim());
      setResult(data);
      setStatus('success');
      
      // Auto-save the working URL!
      saveScriptUrlOverride(inputUrl.trim());
      setIsSaved(true);
      setNotification('Working connection auto-saved!');
      setTimeout(() => setNotification(null), 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorDetails(err instanceof Error ? err.message : 'Unknown connectivity error');
    }
  };

  const handleSaveOverride = () => {
    if (!inputUrl.trim() || !inputUrl.includes('/exec')) {
      setNotification('Cannot save: Must be a valid /exec URL');
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    saveScriptUrlOverride(inputUrl.trim());
    setIsSaved(true);
    setNotification('Active script URL saved successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleResetDefault = () => {
    clearScriptUrlOverride();
    setInputUrl(SCRIPT_URL || '');
    setIsSaved(false);
    setNotification('Reset back to codebase default.');
    setTimeout(() => setNotification(null), 3000);
    setStatus('idle');
    setErrorDetails(null);
    setResult(null);
  };

  if (!isOpen) return null;

  const isOverridden = getActiveScriptUrl() !== SCRIPT_URL;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <RefreshCw size={18} className={`text-blue-500 ${status === 'testing' ? 'animate-spin' : ''}`} />
            Backend Connection & Config Console
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* URL Input Form */}
          <div className="space-y-3 bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Link2 size={14} className="text-blue-400" />
                Google Apps Script Web App URL
              </label>
              {isOverridden && (
                <span className="text-[10px] bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded-full font-semibold border border-amber-500/20">
                  Custom Applied
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => {
                  setInputUrl(e.target.value);
                  setIsSaved(false);
                }}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="flex-1 h-11 px-4 bg-slate-900/90 border border-slate-800 rounded-xl text-slate-150 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white placeholder-slate-650"
              />
              <button
                type="button"
                onClick={handleSaveOverride}
                title="Save changes"
                className="px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all border border-slate-700/50 flex items-center justify-center"
              >
                <Save size={16} />
              </button>
              {isOverridden && (
                <button
                  type="button"
                  onClick={handleResetDefault}
                  title="Reset to default codebase URL"
                  className="px-3.5 bg-slate-800 hover:bg-red-500/20 text-slate-300 hover:text-red-400 rounded-xl transition-all border border-slate-700/50 flex items-center justify-center"
                >
                  <RotateCcw size={16} />
                </button>
              )}
            </div>

            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Info size={12} className="text-slate-500" />
                The URL must end exactly with <code className="text-emerald-400 font-bold font-mono">/exec</code>
              </span>
              {notification && (
                <span className="font-semibold text-blue-400 animate-pulse">{notification}</span>
              )}
            </div>
          </div>

          {/* Test Action / Result */}
          {status === 'idle' && (
            <div className="text-center py-6 space-y-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/30">
              <p className="text-sm text-slate-300">Ready to test connection with this Google Apps Script endpoint.</p>
              <button 
                onClick={performTest}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 text-sm flex items-center gap-2 mx-auto"
              >
                <RefreshCw size={16} />
                Test Live Connection
              </button>
            </div>
          )}

          {status === 'testing' && (
            <div className="text-center py-10 border border-slate-800 rounded-2xl bg-slate-950/25">
              <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-xs text-slate-400 animate-pulse font-mono bg-slate-950/40 py-2 px-4 rounded-full max-w-max mx-auto border border-white/5">
                Sending HTTP Probe via Server Proxy ...
              </p>
            </div>
          )}

          {status === 'success' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex gap-3 text-emerald-400">
                <CheckCircle2 className="shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Deployment Connection Active!</p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    The backend successfully contacted Google Apps Script and received a valid payload response. 
                  </p>
                </div>
              </div>
              
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-2.5 font-mono text-xs">
                 <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-slate-500">Connection State:</span>
                    <span className="text-emerald-400 font-bold">SUCCESS (HTTP 200)</span>
                 </div>
                 <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-slate-500">Response Source:</span>
                    <span className="text-blue-400">Google Apps Script Web App</span>
                 </div>
                 <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-slate-500">Service Status:</span>
                    <span className="text-white">{result?.status || 'Online'}</span>
                 </div>
                 {result?.timestamp && (
                   <div className="flex justify-between">
                      <span className="text-slate-500">Remote Time:</span>
                      <span className="text-slate-400">{result?.timestamp}</span>
                   </div>
                 )}
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="space-y-6">
              {/* Alert Card */}
              <div className="p-5 bg-red-500/10 border border-red-550/20 rounded-2xl space-y-4 text-red-150">
                <div className="flex gap-2.5 items-start">
                  <AlertCircle className="shrink-0 text-red-400 mt-0.5" size={20} />
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-red-400">Connection Probe Blocked (HTTP 403 or Error)</p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      The local proxy was unable to retrieve a valid JSON payload from the Google Server. Google returned an auth/redirect block.
                    </p>
                  </div>
                </div>

                <div className="font-mono text-xs bg-slate-950 p-4 rounded-xl border border-red-500/15 space-y-2 max-h-[160px] overflow-y-auto">
                  <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Returned Diagnostics:</span>
                  <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">{errorDetails}</p>
                </div>
              </div>

              {/* Step-by-Step Instructions */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                  Detailed Google Apps Script Setup Instructions:
                </h3>
                <div className="space-y-3 text-xs leading-relaxed">
                  <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/80 space-y-1.5">
                    <p className="font-bold text-slate-200">1. Deploy correctly inside Google App Editor</p>
                    <p className="text-slate-400">
                      Inside your Google Apps Script Editor <code className="text-blue-400">(script.google.com)</code>, click the blue button at the top:
                      <br />
                      <strong className="text-slate-200">Deploy &gt; Manage deployments</strong>
                      <br />
                      Then click the <strong className="text-slate-200">Pencil (Edit icon)</strong> on the current active deployment, and make sure to configure exactly:
                      <br />
                      • <strong>Execute as:</strong> <code className="text-indigo-400 bg-slate-900 border border-indigo-500/20 px-1 rounded">Me (your-email@gmail.com)</code>
                      <br />• <strong>Who has access:</strong> <code className="text-emerald-400 bg-slate-900 border border-emerald-500/20 px-1 rounded">Anyone</code>
                    </p>
                    <p className="text-xs text-amber-400">
                      ⚠️ <strong>CRITICAL:</strong> Under <strong>"Version"</strong>, select <strong className="text-white">"New version"</strong> every single time you change code, then click <strong>"Deploy"</strong>. Simply hitting "Deploy" on an old version won't apply your permission changes.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/80 space-y-1.5">
                    <p className="font-bold text-slate-200">2. Run initial permissions authorization</p>
                    <p className="text-slate-400">
                      The script needs explicit permission to access your Google Sheet:
                      <br />
                      1. In your Apps Script editor, look at the top toolbar, select <strong className="text-blue-400 font-mono">doGet</strong> or <strong className="text-blue-400 font-mono">doPost</strong> from the dropdown function list.
                      <br />
                      2. Click the <strong className="text-slate-200 bg-slate-800 border border-white/5 py-0.5 px-2 rounded font-semibold">▷ Run</strong> button next to it.
                      <br />
                      3. Google will show a <strong>"Permission Required"</strong> popup. Click <strong className="text-blue-400">"Review Permissions"</strong>, choose your Google account.
                      <br />
                      4. When it says <em>"Google hasn't verified this app"</em>, click <strong className="text-slate-200">"Advanced"</strong> and select <strong className="text-blue-400">"Go to IRA SPARKS (unsafe)"</strong>.
                      <br />
                      5. Click <strong className="text-emerald-400 font-bold">"Allow"</strong>.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/80 space-y-1.5">
                    <p className="font-bold text-slate-200">3. Copy correct Web App URL</p>
                    <p className="text-slate-400">
                      Once successfully deployed, copy the <strong>"Web app URL"</strong> from the deployment popup. It should look like this:
                      <br />
                      <code className="text-[11px] font-mono text-blue-450 break-all bg-slate-950 p-1.5 rounded block border border-slate-800 mt-1">
                        https://script.google.com/macros/s/AKfycb...Sw/exec
                      </code>
                      Pasted it in the input field above, and click <strong>"Test Live Connection"</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4.5 border-t border-slate-800 bg-slate-950 flex justify-between items-center gap-3">
          <p className="text-[11px] text-slate-500">
            Powered by local container secure reverse-proxy.
          </p>
          <div className="flex gap-2">
            {status !== 'idle' && (
              <button 
                onClick={performTest}
                disabled={status === 'testing'}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-55"
              >
                Re-Test Endpoint
              </button>
            )}
            <button 
              onClick={onClose}
              className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all"
            >
              Close Console
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ConnectivityTroubleshooter;
