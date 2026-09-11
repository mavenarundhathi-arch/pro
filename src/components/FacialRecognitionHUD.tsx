import React, { useEffect, useRef, useState } from 'react';
import { 
  Camera, CameraOff, Sparkles, AlertCircle, HeartPulse, 
  Volume2, Eye, Minimize2, Maximize2, RefreshCw, X, Shield, Smile, Frown, ShieldCheck
} from 'lucide-react';
import { FacialMetrics } from '../types';
import { faceDetector } from '../services/faceDetector';

interface FacialRecognitionHUDProps {
  isActive: boolean;
  onToggleActive: () => void;
  onLaunchBreathing: () => void;
  onLaunchFrequency: (freqId: string) => void;
}

export const FacialRecognitionHUD: React.FC<FacialRecognitionHUDProps> = ({
  isActive,
  onToggleActive,
  onLaunchBreathing,
  onLaunchFrequency,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [metrics, setMetrics] = useState<FacialMetrics | null>(null);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showInterventionAlert, setShowInterventionAlert] = useState<boolean>(false);
  const [isInterventionDismissed, setIsInterventionDismissed] = useState<boolean>(false);

  useEffect(() => {
    if (!isActive) {
      faceDetector.stopCamera();
      setMetrics(null);
      return;
    }

    const initCam = async () => {
      if (videoRef.current && canvasRef.current) {
        const result = await faceDetector.startCamera(
          videoRef.current,
          canvasRef.current,
          (newMetrics) => {
            setMetrics(newMetrics);

            // Trigger wellness intervention if negative emotion detected and not recently dismissed
            if (newMetrics.needsWellnessIntervention && !isInterventionDismissed) {
              setShowInterventionAlert(true);
            }
          }
        );

        if (!result.success && result.error) {
          setCameraError(result.error);
        } else {
          setCameraError(null);
        }
      }
    };

    initCam();

    return () => {
      faceDetector.stopCamera();
    };
  }, [isActive, isInterventionDismissed]);

  const handleSimulateEmotion = (emotion: FacialMetrics['detectedEmotion']) => {
    faceDetector.setEmotionOverride(emotion);
    if (['Sad / Downcast', 'Stressed / Tense', 'Fatigued / Low Energy'].includes(emotion)) {
      setShowInterventionAlert(true);
      setIsInterventionDismissed(false);
    }
  };

  if (!isActive) return null;

  return (
    <>
      {/* Floating Picture-in-Picture Webcam HUD */}
      <div 
        id="hud-facial-recognition"
        className={`fixed bottom-4 right-4 z-40 bg-slate-900/95 text-white rounded-2xl shadow-2xl border border-sky-500/40 backdrop-blur-md overflow-hidden transition-all duration-300 ${
          isMinimized ? 'w-64' : 'w-72 sm:w-80'
        }`}
      >
        {/* HUD Top Bar */}
        <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 px-3 py-2 border-b border-sky-800/50 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold text-sky-200 tracking-wide flex items-center gap-1">
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              Facial AI Sensor
            </span>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"
              title={isMinimized ? 'Expand HUD' : 'Minimize HUD'}
            >
              {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
            </button>
            <button
              onClick={onToggleActive}
              className="p-1 hover:bg-rose-500/30 rounded text-slate-400 hover:text-rose-300 transition-colors"
              title="Turn Camera Off"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Video stream (hidden, rendered onto canvas) */}
        <video ref={videoRef} playsInline muted className="hidden" />

        {!isMinimized && (
          <div className="p-3 space-y-3">
            {/* Visual Canvas Feed */}
            <div className="relative rounded-xl overflow-hidden border border-sky-700/60 bg-slate-950 aspect-[4/3]">
              <canvas
                ref={canvasRef}
                width={320}
                height={240}
                className="w-full h-full object-cover"
              />

              {cameraError && (
                <div className="absolute top-2 left-2 right-2 bg-amber-950/85 border border-amber-500/60 rounded p-1.5 text-[10px] text-amber-200 flex items-center gap-1.5">
                  <AlertCircle className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>Camera access denied/simulated. AI engine running in optical simulation mode.</span>
                </div>
              )}
            </div>

            {/* Real-time Facial Metric Bars */}
            {metrics && (
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-1">
                    <Smile className="w-3 h-3 text-emerald-400" />
                    Smile / Uplift:
                  </span>
                  <div className="w-28 bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-emerald-400 h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.round(metrics.smileScore * 100)}%` }}
                    />
                  </div>
                  <span className="font-mono text-emerald-400">{Math.round(metrics.smileScore * 100)}%</span>
                </div>

                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-1">
                    <Frown className="w-3 h-3 text-rose-400" />
                    Brow Tension:
                  </span>
                  <div className="w-28 bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-rose-400 h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.round(metrics.browScore * 100)}%` }}
                    />
                  </div>
                  <span className="font-mono text-rose-400">{Math.round(metrics.browScore * 100)}%</span>
                </div>
              </div>
            )}

            {/* Test Simulation Controls */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">Test Facial State:</span>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => handleSimulateEmotion('Joy / Happy')}
                  className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-800 transition-colors"
                  title="Simulate Happy expression"
                >
                  😊 Happy
                </button>
                <button
                  onClick={() => handleSimulateEmotion('Sad / Downcast')}
                  className="px-1.5 py-0.5 rounded text-[10px] bg-rose-950 text-rose-300 hover:bg-rose-900 border border-rose-800 transition-colors"
                  title="Simulate Sad expression"
                >
                  😢 Sad
                </button>
                <button
                  onClick={() => handleSimulateEmotion('Stressed / Tense')}
                  className="px-1.5 py-0.5 rounded text-[10px] bg-amber-950 text-amber-300 hover:bg-amber-900 border border-amber-800 transition-colors"
                  title="Simulate Stressed expression"
                >
                  😰 Stress
                </button>
              </div>
            </div>
          </div>
        )}

        {isMinimized && metrics && (
          <div className="px-3 py-2 flex items-center justify-between text-xs">
            <span className="text-sky-300 font-semibold">{metrics.detectedEmotion}</span>
            <span className="text-[10px] text-slate-400">AI Active</span>
          </div>
        )}
      </div>

      {/* PROACTIVE WELLNESS INTERVENTION MODAL / TOAST */}
      {showInterventionAlert && (
        <div 
          id="alert-wellness-intervention"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border-2 border-rose-300 p-5 space-y-4 animate-in slide-in-from-bottom-5 duration-300 text-slate-800"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                <HeartPulse className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Emotion Wellness Alert</h4>
                <p className="text-xs text-rose-600 font-semibold">
                  Facial AI detected: {metrics?.detectedEmotion || 'Sad / Depressed'}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowInterventionAlert(false);
                setIsInterventionDismissed(true);
              }}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Your facial expression indicates emotional heaviness or stress. Prolonged mental strain diminishes cognitive performance. We recommend a brief 2-minute restorative pause:
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              id="btn-alert-start-breathing"
              onClick={() => {
                setShowInterventionAlert(false);
                onLaunchBreathing();
              }}
              className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <HeartPulse className="w-3.5 h-3.5" />
              <span>4-7-8 Breathing</span>
            </button>

            <button
              id="btn-alert-start-frequency"
              onClick={() => {
                setShowInterventionAlert(false);
                onLaunchFrequency('freq-396');
              }}
              className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Play 396Hz Music</span>
            </button>
          </div>

          <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Private Local Vision
            </span>
            <button
              onClick={() => {
                setShowInterventionAlert(false);
                setIsInterventionDismissed(true);
              }}
              className="hover:underline text-slate-500"
            >
              I am okay, dismiss
            </button>
          </div>
        </div>
      )}
    </>
  );
};
