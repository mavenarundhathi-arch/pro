import React from 'react';
import { X, Monitor, Download, ShieldCheck, HardDrive, Terminal, Check } from 'lucide-react';

interface DesktopExeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesktopExeModal: React.FC<DesktopExeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="modal-desktop-exe"
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-sky-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-900 via-sky-800 to-sky-950 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-700/60 flex items-center justify-center text-cyan-300 border border-sky-600/40">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-sky-100">Windows PC Desktop & EXE Standalone Station</h2>
              <p className="text-xs text-sky-300">Run MindLMS natively on your personal computer</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-sky-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-xs text-slate-700">
          <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200 space-y-2">
            <h4 className="font-bold text-sky-950 flex items-center gap-1.5 text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              100% Client-Side Privacy & Offline Capability
            </h4>
            <p className="text-slate-600 leading-relaxed">
              MindLMS is designed to execute directly on your PC hardware. All facial recognition optical matrices, Web Audio synthesizer oscillators, and IQ aptitude algorithms run locally in memory without transmitting any biometric video to external servers.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-sky-700">
              Running on PC (from GitHub ZIP or Standalone):
            </h4>

            {/* Step 0: Downloaded ZIP Guide */}
            <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs">
                  Downloaded the ZIP from GitHub?
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-200 text-sky-900">
                  Quick Start
                </span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                1. <strong>Extract the ZIP</strong> (right-click → Extract All).<br />
                2. Make sure <strong>Node.js (LTS)</strong> is installed from <a href="https://nodejs.org" target="_blank" rel="noreferrer" className="text-sky-600 underline font-semibold">nodejs.org</a>.<br />
                3. Double-click <strong><code>start-windows.bat</code></strong> (included in the root folder). It will automatically install packages and launch MindLMS in your browser!
              </p>
            </div>

            {/* Option 1: Instant Chrome/Edge Desktop App */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs">
                  Option A: Instant Windows Desktop App (PWA)
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  Recommended & Instant
                </span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Click your browser’s install icon in the URL address bar (or Menu → <em>"Install MindLMS as App"</em> or <em>"More tools → Create Shortcut..."</em>). This creates a direct desktop <code>.lnk/.exe</code> launcher that opens in an isolated native window without browser bars.
              </p>
            </div>

            {/* Option 2: Native Windows EXE Build */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs">
                  Option B: Standalone .EXE Binary Compilation (Electron / Nativefier)
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                  Native Windows .exe
                </span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                To package the project into a single <code>MindLMS-Setup.exe</code> portable installer for distribution on Windows:
              </p>
              <div className="bg-slate-900 text-cyan-300 p-2.5 rounded-xl font-mono text-[10px] overflow-x-auto">
                <code>npx nativefier --name "MindLMS" --platform "windows" "http://localhost:3000"</code>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-slate-500 text-[11px]">
            <span>Supported OS: Windows 10 / 11 (x64, ARM64)</span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition-colors shadow-xs"
            >
              Close Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
