/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ActiveTab, EmotionType, MoodCheckin, AudioFrequencyTrack } from './types';
import { DesktopHeader } from './components/DesktopHeader';
import { MoodCheckinModal } from './components/MoodCheckinModal';
import { FacialRecognitionHUD } from './components/FacialRecognitionHUD';
import { BreathingExerciseModal } from './components/BreathingExerciseModal';
import { DesktopExeModal } from './components/DesktopExeModal';
import { DashboardOverview } from './components/DashboardOverview';
import { QuizzesSection } from './components/QuizzesSection';
import { MusicTherapySection } from './components/MusicTherapySection';
import { GamesSection } from './components/GamesSection';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [userMood, setUserMood] = useState<EmotionType | null>(null);
  const [isMoodCheckinOpen, setIsMoodCheckinOpen] = useState<boolean>(true); // Pop up on open as requested!
  const [isBreathingOpen, setIsBreathingOpen] = useState<boolean>(false);
  const [breathingTechnique, setBreathingTechnique] = useState<'4-7-8' | 'box' | 'coherence' | 'energizing'>('4-7-8');
  const [isCameraActive, setIsCameraActive] = useState<boolean>(true); // All-time facial recognition default active
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null);
  const [activeAudioTitle, setActiveAudioTitle] = useState<string | null>(null);
  const [userXp, setUserXp] = useState<number>(350);
  const [isExeModalOpen, setIsExeModalOpen] = useState<boolean>(false);
  const [suggestedEmotionFilter, setSuggestedEmotionFilter] = useState<string | undefined>(undefined);
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);

  // Load stored XP from localStorage if available
  useEffect(() => {
    try {
      const savedXp = localStorage.getItem('mindlms_user_xp');
      if (savedXp) {
        setUserXp(parseInt(savedXp, 10));
      }
      const savedMood = localStorage.getItem('mindlms_user_mood') as EmotionType | null;
      if (savedMood) {
        setUserMood(savedMood);
        // If user already answered today, don't force reopen, but user can reopen anytime
        setIsMoodCheckinOpen(false);
      }
    } catch {
      // Local storage fallback
    }
  }, []);

  const handleEarnXp = (amount: number) => {
    setUserXp((prev) => {
      const next = prev + amount;
      try {
        localStorage.setItem('mindlms_user_xp', next.toString());
      } catch {}
      return next;
    });
  };

  const handleSelectMood = (checkin: MoodCheckin) => {
    setUserMood(checkin.emotion);
    try {
      localStorage.setItem('mindlms_user_mood', checkin.emotion);
    } catch {}

    // Map emotion to music filter category
    if (checkin.emotion === 'very_sad') setSuggestedEmotionFilter('Sadness & Grief');
    else if (checkin.emotion === 'sad') setSuggestedEmotionFilter('Anxiety & Stress');
    else if (checkin.emotion === 'neutral') setSuggestedEmotionFilter('Focus & Concentration');
    else if (checkin.emotion === 'happy') setSuggestedEmotionFilter('Focus & Concentration');
    else if (checkin.emotion === 'very_happy') setSuggestedEmotionFilter('Focus & Concentration');
  };

  const handleLaunchBreathing = (technique: '4-7-8' | 'box' | 'coherence' | 'energizing' = '4-7-8') => {
    setBreathingTechnique(technique);
    setIsBreathingOpen(true);
  };

  const handlePlayFrequency = (freqId: string) => {
    setCurrentTrackId(freqId);
    setActiveTab('music_therapy');
  };

  const handleLaunchGame = (gameId: string) => {
    setSelectedGameId(gameId);
    setActiveTab('games');
  };

  return (
    <div className="min-h-screen bg-[#f0f7ff] text-[#0f2744] flex flex-col font-sans selection:bg-sky-200 selection:text-sky-900">
      {/* Desktop Top Header Bar with Window Controls & Navigation */}
      <DesktopHeader
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setSelectedGameId(null);
          setActiveTab(tab);
        }}
        userMood={userMood}
        onOpenMoodCheckin={() => setIsMoodCheckinOpen(true)}
        onOpenBreathing={() => handleLaunchBreathing('4-7-8')}
        onOpenExeInfo={() => setIsExeModalOpen(true)}
        isCameraActive={isCameraActive}
        onToggleCamera={() => setIsCameraActive(!isCameraActive)}
        activeAudioTitle={activeAudioTitle}
        userXp={userXp}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            onNavigate={(tab) => {
              setSelectedGameId(null);
              setActiveTab(tab);
            }}
            userMood={userMood}
            onOpenMoodCheckin={() => setIsMoodCheckinOpen(true)}
            onOpenBreathing={() => handleLaunchBreathing('4-7-8')}
            onOpenExeInfo={() => setIsExeModalOpen(true)}
            userXp={userXp}
          />
        )}

        {activeTab === 'quizzes' && (
          <QuizzesSection onEarnXp={handleEarnXp} />
        )}

        {activeTab === 'music_therapy' && (
          <MusicTherapySection
            currentTrackId={currentTrackId}
            onTrackChange={(track) => setActiveAudioTitle(track ? track.title : null)}
            suggestedEmotionFilter={suggestedEmotionFilter}
          />
        )}

        {activeTab === 'games' && (
          <GamesSection
            onEarnXp={handleEarnXp}
            selectedGameId={selectedGameId}
          />
        )}
      </main>

      {/* Real-time Facial Recognition Sensor HUD & Smart Intervention */}
      <FacialRecognitionHUD
        isActive={isCameraActive}
        onToggleActive={() => setIsCameraActive(!isCameraActive)}
        onLaunchBreathing={() => handleLaunchBreathing('4-7-8')}
        onLaunchFrequency={(freqId) => handlePlayFrequency(freqId)}
      />

      {/* Launch Mood Check-in Modal (5 Emojis) */}
      <MoodCheckinModal
        isOpen={isMoodCheckinOpen}
        onClose={() => setIsMoodCheckinOpen(false)}
        onSelectMood={handleSelectMood}
        onStartBreathing={handleLaunchBreathing}
        onPlayFrequency={handlePlayFrequency}
        onOpenGame={handleLaunchGame}
      />

      {/* Guided Breathing Exercise Modal */}
      <BreathingExerciseModal
        isOpen={isBreathingOpen}
        onClose={() => setIsBreathingOpen(false)}
        initialTechnique={breathingTechnique}
      />

      {/* Windows PC Desktop EXE Modal */}
      <DesktopExeModal
        isOpen={isExeModalOpen}
        onClose={() => setIsExeModalOpen(false)}
      />
    </div>
  );
}
