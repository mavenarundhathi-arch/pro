export type EmotionType = 'very_sad' | 'sad' | 'neutral' | 'happy' | 'very_happy';

export interface MoodCheckin {
  emotion: EmotionType;
  emoji: string;
  label: string;
  description: string;
  recommendedFrequencyId: string;
  recommendedBreathing: '4-7-8' | 'box' | 'coherence' | 'energizing';
  recommendedGameId: string;
  tip: string;
}

export type AgeGroup = 'kids' | 'teens' | 'adults';

export interface QuizQuestion {
  id: string;
  ageGroup: AgeGroup;
  category: 'Spatial Reasoning' | 'Pattern Deduction' | 'Raven Matrix' | 'Logical Deduction' | 'Numerical Aptitude';
  question: string;
  visualType: 'svg_matrix' | 'svg_sequence' | 'svg_folding' | 'svg_shapes' | 'svg_clock';
  visualData: any;
  options: {
    id: string;
    label: string;
    visualPreview?: string;
    isCorrect: boolean;
  }[];
  hint: string;
  explanation: string;
  skillBenefit: string;
  points: number;
}

export interface AudioFrequencyTrack {
  id: string;
  title: string;
  frequencyHz: number;
  binauralBeatHz?: number;
  binauralType?: 'Delta' | 'Theta' | 'Alpha' | 'Beta' | 'Gamma';
  targetEmotion: 'Sadness & Grief' | 'Anxiety & Stress' | 'Anger & Frustration' | 'Focus & Concentration' | 'Deep Calm & Sleep' | 'Self-Confidence';
  color: string;
  description: string;
  benefits: string[];
  ambientType: 'harmonic' | 'binaural' | 'tibetan' | 'ocean_breeze' | 'rain_crystal';
}

export interface FacialMetrics {
  isFaceDetected: boolean;
  detectedEmotion: 'Joy / Happy' | 'Focused / Neutral' | 'Sad / Downcast' | 'Stressed / Tense' | 'Fatigued / Low Energy';
  confidence: number;
  smileScore: number;
  browScore: number;
  eyeFatigueScore: number;
  needsWellnessIntervention: boolean;
  timestamp: number;
}

export interface GameMetadata {
  id: string;
  title: string;
  tagline: string;
  category: 'Cognitive IQ' | 'Spatial Reasoning' | 'Deductive Logic' | 'Anti-Anxiety Focus' | 'Working Memory';
  difficulty: 'Relaxed' | 'Challenging' | 'Master';
  iqFocus: string;
  emotionalBenefit: string;
  icon: string;
}

export type ActiveTab = 'dashboard' | 'quizzes' | 'music_therapy' | 'games' | 'breathing';
