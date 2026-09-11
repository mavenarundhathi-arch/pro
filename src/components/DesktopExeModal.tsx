import React, { useState } from 'react';
import { 
  X, Monitor, Download, ShieldCheck, Terminal, 
  Check, Copy, ExternalLink, Sparkles, FolderArchive, ArrowRight, Laptop
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface DesktopExeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesktopExeModal: React.FC<DesktopExeModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'pwa' | 'source' | 'exe'>('pwa');
  const [copied, setCopied] = useState(false);
  const { isInstallable, isInstalled, install } = usePWAInstall();

  if (!isOpen) return null;

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="modal-desktop-exe"
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-sky-100 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-900 via-sky-800 to-sky-950 px-6 py-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-700/60 flex items-center justify-center text-cyan-300 border border-sky-600/40 shadow-inner">
              <Laptop className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-sky-100">Download & Run on Your PC</h2>
              <p className="text-xs text-sky-300">Run MindLMS natively on Windows, Mac, or Linux</p>
            </div>
          </div>
          <button
            id="btn-close-exe-modal"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-sky-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="bg-sky-50/70 border-b border-sky-100 px-6 py-2 flex items-center gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('pwa')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'pwa'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-sky-800 hover:bg-sky-100/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1-Click Desktop App (Easiest)</span>
          </button>

          <button
            onClick={() => setActiveTab('source')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'source'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-sky-800 hover:bg-sky-100/60'
            }`}
          >
            <FolderArchive className="w-3.5 h-3.5" />
            <span>From Downloaded ZIP / GitHub</span>
          </button>

          <button
            onClick={() => setActiveTab('exe')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'exe'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-sky-800 hover:bg-sky-100/60'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Build Native .EXE</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700">
          
          {/* TAB 1: 1-Click Desktop App (PWA & Single File) */}
          {activeTab === 'pwa' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              
              {/* Direct Standalone File Download Card */}
              <div className="bg-gradient-to-r from-sky-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 border border-sky-700/60 shadow-lg space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase tracking-wide">
                      Single Portable File • No Node.js Needed
                    </span>
                    <h4 className="font-bold text-sm text-white mt-1.5">Direct Standalone PC Software Download</h4>
                    <p className="text-sky-200 text-[11px] leading-relaxed mt-0.5">
                      Get the complete, self-contained MindLMS app as a single file. Double-click it anywhere on your PC to launch instantly — 100% offline!
                    </p>
                  </div>
                  <a
                    href="/MindLMS-Standalone-App.html"
                    download="MindLMS-Standalone-App.html"
                    className="w-full sm:w-auto shrink-0 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-slate-950" />
                    <span>Download App File (770 KB)</span>
                  </a>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-950 text-sm">Or Install Directly from Browser</h4>
                  <p className="text-emerald-800 text-[11px] leading-relaxed mt-0.5">
                    You can install MindLMS directly to your PC as a standalone Windows app in 5 seconds. It runs in its own dedicated window without browser address bars and adds an icon to your desktop.
                  </p>
                </div>
              </div>

              {/* Install trigger button */}
              <div className="bg-sky-50/50 border border-sky-200 rounded-2xl p-5 text-center space-y-3">
                <h3 className="font-bold text-slate-900 text-sm">Install Directly to Windows / Mac</h3>
                <p className="text-slate-600 text-[11px] max-w-md mx-auto">
                  Click the button below. Your browser will prompt you to install MindLMS as a native desktop program.
                </p>

                {isInstalled ? (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs">
                    <Check className="w-4 h-4" />
                    <span>MindLMS is already installed on this PC!</span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (isInstallable) {
                        install();
                      } else {
                        alert("To install in Chrome or Edge:\n1. Look at your browser address bar on the top right.\n2. Click the 'Install' icon (a computer screen with a down arrow).\n3. Click 'Install' to add MindLMS to your Desktop!");
                      }
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-xs shadow-md shadow-sky-500/20 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isInstallable ? 'Install MindLMS to PC Desktop' : 'Show Browser Install Instructions'}</span>
                  </button>
                )}

                <div className="pt-2 text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-center gap-2">
                  <span>Supported browsers:</span>
                  <span className="font-semibold text-slate-700">Google Chrome • Microsoft Edge • Brave</span>
                </div>
              </div>

              {/* Visual Guide */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-sky-700">
                  Manual 2-Step Browser Install:
                </h4>
                <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
                  <li>In Google Chrome or Microsoft Edge, look at the <strong>right side of your top address bar</strong>.</li>
                  <li>Click the <strong>"Install app"</strong> icon (looks like a monitor with an arrow ⬇️) or click the three vertical dots menu <code>⋮</code> → <strong>"Install MindLMS"</strong>.</li>
                  <li>MindLMS will pop open in its own clean window and save a shortcut on your Windows desktop!</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: From Downloaded ZIP / GitHub */}
          {activeTab === 'source' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              {/* Zero Setup Hero inside folder */}
              <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white uppercase">
                    Zero Setup Option
                  </span>
                  <h4 className="font-bold text-emerald-950 text-xs">
                    Already extracted your downloaded ZIP folder?
                  </h4>
                </div>
                <p className="text-emerald-900 text-[11px] leading-relaxed">
                  Inside your extracted folder, simply double-click <strong><code>Launch-MindLMS-App.bat</code></strong> (or double-click <strong><code>MindLMS-Standalone-App.html</code></strong>). It will open and run immediately in your browser with <strong>NO Node.js and NO installation required</strong>!
                </p>
              </div>

              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
                <h4 className="font-bold text-sky-950 text-xs uppercase tracking-wider">
                  Running the Full Developer Server (Node.js):
                </h4>
                <p className="text-slate-600 text-[11px] leading-relaxed mt-1">
                  If you want to run the live developer environment, follow these 3 steps:
                </p>
              </div>

              {/* Step by Step Checklist */}
              <div className="space-y-3">
                {/* Step 1 */}
                <div className="flex items-start gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="w-6 h-6 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">1</span>
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900 text-xs">Extract the ZIP Folder</h5>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Right-click the downloaded <code>.zip</code> file and choose <strong>"Extract All..."</strong>. (Do not run files while still inside the compressed folder).
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="w-6 h-6 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">2</span>
                  <div className="space-y-1 w-full">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-slate-900 text-xs">Install Node.js (Free & Required once)</h5>
                      <a 
                        href="https://nodejs.org" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:text-sky-800 underline"
                      >
                        <span>nodejs.org</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Download and install the <strong>LTS version</strong> from nodejs.org. Just click "Next" through the installer.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3 p-3.5 bg-sky-50 rounded-2xl border border-sky-200">
                  <span className="w-6 h-6 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">3</span>
                  <div className="space-y-1.5 w-full">
                    <h5 className="font-bold text-sky-950 text-xs flex items-center gap-1.5">
                      <span>Launch Dev Server:</span>
                    </h5>
                    <p className="text-sky-800 text-[11px] leading-relaxed">
                      Inside your extracted folder, double-click the updated <strong><code>start-windows.bat</code></strong> file! It will automatically install packages and launch the app in your browser at <code>http://localhost:3000</code>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Or run via command prompt */}
              <div className="p-3.5 bg-slate-900 rounded-2xl text-white space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-cyan-300 text-[11px]">Alternative: Run in Command Prompt</span>
                  <button
                    onClick={() => copyCommand('npm install && npm run dev')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-medium border border-slate-700 transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? 'Copied!' : 'Copy Command'}</span>
                  </button>
                </div>
                <p className="text-slate-400 text-[10px]">
                  Open Command Prompt in your folder and run:
                </p>
                <div className="font-mono text-[11px] bg-slate-950 p-2 rounded-lg text-emerald-400">
                  npm install &amp;&amp; npm run dev
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Build Standalone .EXE */}
          {activeTab === 'exe' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 space-y-1.5">
                <h4 className="font-bold text-sky-950 text-xs">Compiling into a Standalone Windows .EXE file</h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  If you want a standalone single-file installer (like <code>MindLMS-Setup.exe</code>) that you can distribute to other Windows PCs without them having Node.js, you can package it with <strong>Nativefier</strong> or <strong>Electron</strong>.
                </p>
              </div>

              <div className="bg-slate-900 text-slate-200 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-cyan-300 text-xs">Run this packaging command:</span>
                  <button
                    onClick={() => copyCommand('npx nativefier --name "MindLMS" --platform "windows" "http://localhost:3000"')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-medium border border-slate-700"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-xl font-mono text-[11px] text-cyan-300 overflow-x-auto">
                  <code>npx nativefier --name "MindLMS" --platform "windows" "http://localhost:3000"</code>
                </div>
                <p className="text-slate-400 text-[10px] leading-relaxed">
                  This bundles the entire application into a native Windows <code>.exe</code> file inside a newly generated folder ready to double-click and run anytime.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500">
            Platform: Windows 10/11 • macOS • Linux
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs transition-colors shadow-xs"
          >
            Close Hub
          </button>
        </div>
      </div>
    </div>
  );
};
