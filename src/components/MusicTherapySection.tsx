import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, Volume2, Clock, Sparkles, Sliders, 
  Heart, Zap, Brain, Shield, Info, Check, RotateCcw, Activity
} from 'lucide-react';
import { AudioFrequencyTrack } from '../types';
import { MUSIC_THERAPY_TRACKS } from '../data/musicTherapyData';
import { audioSynthesizer } from '../services/audioSynthesizer';

interface MusicTherapySectionProps {
  currentTrackId: string | null;
  onTrackChange: (track: AudioFrequencyTrack | null) => void;
  suggestedEmotionFilter?: string;
}

export const MusicTherapySection: React.FC<MusicTherapySectionProps> = ({
  currentTrackId,
  onTrackChange,
  suggestedEmotionFilter,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>(suggestedEmotionFilter || 'All');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTrack, setActiveTrack] = useState<AudioFrequencyTrack | null>(
    MUSIC_THERAPY_TRACKS.find((t) => t.id === currentTrackId) || MUSIC_THERAPY_TRACKS[0]
  );
  const [volume, setVolume] = useState<number>(0.7);
  const [timerMinutes, setTimerMinutes] = useState<number | undefined>(undefined);
  const visualizerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (suggestedEmotionFilter) {
      setActiveCategory(suggestedEmotionFilter);
    }
  }, [suggestedEmotionFilter]);

  useEffect(() => {
    if (currentTrackId) {
      const match = MUSIC_THERAPY_TRACKS.find((t) => t.id === currentTrackId);
      if (match) {
        setActiveTrack(match);
        handlePlayTrack(match);
      }
    }
  }, [currentTrackId]);

  // Audio Visualizer Loop using AnalyserNode
  useEffect(() => {
    const drawVisualizer = () => {
      const canvas = visualizerCanvasRef.current;
      if (!canvas) {
        animFrameRef.current = requestAnimationFrame(drawVisualizer);
        return;
      }

      const ctx = canvas.getContext('2d');
      const analyser = audioSynthesizer.getAnalyser();

      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      // Clear with soft gradient
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      if (!isPlaying || !analyser) {
        // Flat calming idle wave
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const time = Date.now() * 0.002;
        for (let x = 0; x < w; x++) {
          const y = h / 2 + Math.sin(x * 0.03 + time) * 6;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Press Play to Synthesize Therapeutic Acoustic Resonance', w / 2, h / 2 + 30);

        animFrameRef.current = requestAnimationFrame(drawVisualizer);
        return;
      }

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      analyser.getByteFrequencyData(dataArray);

      // Draw frequency spectrum bars
      const barWidth = (w / bufferLength) * 2.5;
      let barX = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * (h * 0.85);

        const gradient = ctx.createLinearGradient(0, h, 0, h - barHeight);
        gradient.addColorStop(0, '#0284c7');
        gradient.addColorStop(0.5, '#38bdf8');
        gradient.addColorStop(1, '#a5f3fc');

        ctx.fillStyle = gradient;
        ctx.fillRect(barX, h - barHeight, barWidth - 1, barHeight);

        barX += barWidth + 1;
      }

      // Draw overlayed sine waveform
      const timeData = new Uint8Array(bufferLength);
      analyser.getByteTimeDomainData(timeData);

      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();

      const sliceWidth = w / bufferLength;
      let tx = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = timeData[i] / 128.0;
        const ty = (v * h) / 2;

        if (i === 0) {
          ctx.moveTo(tx, ty);
        } else {
          ctx.lineTo(tx, ty);
        }

        tx += sliceWidth;
      }

      ctx.stroke();

      animFrameRef.current = requestAnimationFrame(drawVisualizer);
    };

    animFrameRef.current = requestAnimationFrame(drawVisualizer);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isPlaying]);

  const handlePlayTrack = (track: AudioFrequencyTrack) => {
    setActiveTrack(track);
    audioSynthesizer.playFrequency(
      track.frequencyHz,
      track.binauralBeatHz,
      track.ambientType,
      volume,
      timerMinutes
    );
    setIsPlaying(true);
    onTrackChange(track);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioSynthesizer.stop();
      setIsPlaying(false);
      onTrackChange(null);
    } else if (activeTrack) {
      handlePlayTrack(activeTrack);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    audioSynthesizer.setVolume(newVol);
  };

  const categories = ['All', 'Sadness & Grief', 'Anxiety & Stress', 'Anger & Frustration', 'Focus & Concentration', 'Deep Calm & Sleep'];

  const filteredTracks = activeCategory === 'All' 
    ? MUSIC_THERAPY_TRACKS 
    : MUSIC_THERAPY_TRACKS.filter((t) => t.targetEmotion === activeCategory);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-4 animate-in fade-in duration-300">
      {/* Title & Introduction */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-sky-500/10">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 text-sky-100 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            <span>Solfeggio & Binaural Acoustic Medicine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Neuro-Acoustic Frequency Lounge
          </h2>
          <p className="text-sm text-sky-100 leading-relaxed font-medium">
            Genuine real-time mathematical audio synthesis. Select from 13 calibrated frequencies specifically engineered to alleviate sadness, dissolve anger, purge nervous anxiety, and supercharge IQ focus.
          </p>
        </div>
      </div>

      {/* Real-time Visualizer & Master Control Deck */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white border border-sky-900/60 shadow-2xl space-y-5">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Active Track Metadata */}
          <div className="flex items-center space-x-4 w-full lg:w-auto">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-sky-500/30 shrink-0">
              <Activity className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-sky-900/80 text-cyan-300 border border-sky-700">
                  {activeTrack?.frequencyHz} Hz
                </span>
                {activeTrack?.binauralBeatHz && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-900/80 text-indigo-300 border border-indigo-700">
                    +{activeTrack.binauralBeatHz} Hz {activeTrack.binauralType} Beat
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                {activeTrack?.title}
              </h3>
              <p className="text-xs text-slate-400">
                Targeted Emotion: <span className="text-cyan-300 font-semibold">{activeTrack?.targetEmotion}</span>
              </p>
            </div>
          </div>

          {/* Player Controls */}
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto justify-end">
            {/* Play/Pause Button */}
            <button
              id="btn-music-toggle-play"
              onClick={handleTogglePlay}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-slate-950 font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 ${
                isPlaying ? 'bg-cyan-400' : 'bg-white hover:bg-slate-100'
              }`}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>

            {/* Volume Slider */}
            <div className="flex items-center space-x-2 bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-700">
              <Volume2 className="w-4 h-4 text-sky-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-20 accent-sky-400 cursor-pointer"
              />
            </div>

            {/* Timer Presets */}
            <div className="flex items-center space-x-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
              <Clock className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
              {[
                { label: '5m', val: 5 },
                { label: '15m', val: 15 },
                { label: '30m', val: 30 },
                { label: '∞', val: undefined },
              ].map((t) => (
                <button
                  key={t.label}
                  onClick={() => setTimerMinutes(t.val)}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    timerMinutes === t.val
                      ? 'bg-sky-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Audio Visualizer Canvas */}
        <div className="rounded-2xl overflow-hidden border border-sky-950 bg-slate-950 aspect-[21/6]">
          <canvas
            ref={visualizerCanvasRef}
            width={800}
            height={200}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-music-${cat.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                : 'bg-white text-slate-600 hover:bg-sky-50 border border-sky-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of 13 Frequency Tracks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTracks.map((track) => {
          const isCurrent = activeTrack?.id === track.id;
          const isThisPlaying = isCurrent && isPlaying;

          return (
            <div
              key={track.id}
              id={`card-track-${track.id}`}
              className={`bg-white rounded-2xl p-5 border transition-all hover:shadow-lg ${
                isCurrent 
                  ? 'border-sky-400 ring-2 ring-sky-200 shadow-md bg-sky-50/30' 
                  : 'border-sky-100 hover:border-sky-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-700 font-extrabold text-xs">
                    {track.frequencyHz}Hz
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">
                      {track.targetEmotion}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      {track.title.split('—')[1] || track.title}
                    </h4>
                  </div>
                </div>

                <button
                  id={`btn-play-track-${track.id}`}
                  onClick={() => {
                    if (isThisPlaying) {
                      handleTogglePlay();
                    } else {
                      handlePlayTrack(track);
                    }
                  }}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-95 ${
                    isThisPlaying ? 'bg-cyan-500 shadow-md shadow-cyan-500/30' : 'bg-sky-600 hover:bg-sky-700'
                  }`}
                >
                  {isThisPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
              </div>

              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                {track.description}
              </p>

              {/* Benefits Checklist */}
              <div className="mt-3 pt-3 border-t border-slate-100 space-y-1">
                {track.benefits.map((b, i) => (
                  <div key={i} className="flex items-center space-x-1.5 text-[11px] text-slate-500">
                    <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
