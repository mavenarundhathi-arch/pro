import { FacialMetrics } from '../types';

export class FaceDetectorService {
  private videoElement: HTMLVideoElement | null = null;
  private stream: MediaStream | null = null;
  private canvasElement: HTMLCanvasElement | null = null;
  private animFrameId: number | null = null;
  private onMetricsCallback: ((metrics: FacialMetrics) => void) | null = null;
  private negativeMoodCounter: number = 0;
  private isRunning: boolean = false;
  private simulationEmotionOverride: 'Joy / Happy' | 'Focused / Neutral' | 'Sad / Downcast' | 'Stressed / Tense' | 'Fatigued / Low Energy' | null = null;

  public async startCamera(
    video: HTMLVideoElement,
    canvas: HTMLCanvasElement,
    onMetrics: (metrics: FacialMetrics) => void
  ): Promise<{ success: boolean; error?: string }> {
    this.videoElement = video;
    this.canvasElement = canvas;
    this.onMetricsCallback = onMetrics;

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        this.stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 320 },
            height: { ideal: 240 },
            facingMode: 'user',
          },
          audio: false,
        });
        video.srcObject = this.stream;
        await video.play();
        this.isRunning = true;
        this.startProcessingLoop();
        return { success: true };
      } else {
        throw new Error('Webcam mediaDevices API not available');
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Webcam permission denied or camera unavailable';
      // Start simulated tracker so user can still test & interact
      this.isRunning = true;
      this.startSimulatedProcessingLoop();
      return { success: false, error: errorMsg };
    }
  }

  public setEmotionOverride(emotion: 'Joy / Happy' | 'Focused / Neutral' | 'Sad / Downcast' | 'Stressed / Tense' | 'Fatigued / Low Energy' | null) {
    this.simulationEmotionOverride = emotion;
  }

  public stopCamera() {
    this.isRunning = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    if (this.videoElement) {
      this.videoElement.srcObject = null;
    }
  }

  private startProcessingLoop() {
    const processFrame = () => {
      if (!this.isRunning || !this.videoElement || !this.canvasElement) return;

      const ctx = this.canvasElement.getContext('2d', { willReadFrequently: true });
      if (!ctx || this.videoElement.readyState < 2) {
        this.animFrameId = requestAnimationFrame(processFrame);
        return;
      }

      const w = this.canvasElement.width;
      const h = this.canvasElement.height;

      // Draw mirrored video frame to canvas
      ctx.save();
      ctx.scale(-1, 1);
      ctx.drawImage(this.videoElement, -w, 0, w, h);
      ctx.restore();

      // Analyze image pixels for skin luminosity, face region, and facial features
      const frameData = ctx.getImageData(0, 0, w, h);
      const metrics = this.analyzeFrame(frameData.data, w, h);

      // Draw high-tech light-blue facial mesh & HUD overlay
      this.drawFacialMeshOverlay(ctx, w, h, metrics);

      if (this.onMetricsCallback) {
        this.onMetricsCallback(metrics);
      }

      this.animFrameId = requestAnimationFrame(processFrame);
    };

    this.animFrameId = requestAnimationFrame(processFrame);
  }

  private startSimulatedProcessingLoop() {
    let tick = 0;
    const processSimulated = () => {
      if (!this.isRunning || !this.canvasElement) return;
      tick++;

      const ctx = this.canvasElement.getContext('2d');
      if (ctx) {
        const w = this.canvasElement.width;
        const h = this.canvasElement.height;

        // Draw ambient scan background
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);

        // Grid scanlines
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        for (let y = 0; y < h; y += 16) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        const metrics = this.generateSimulatedMetrics(tick);
        this.drawFacialMeshOverlay(ctx, w, h, metrics);

        if (this.onMetricsCallback && tick % 20 === 0) {
          this.onMetricsCallback(metrics);
        }
      }

      this.animFrameId = requestAnimationFrame(processSimulated);
    };

    this.animFrameId = requestAnimationFrame(processSimulated);
  }

  private analyzeFrame(pixels: Uint8ClampedArray, width: number, height: number): FacialMetrics {
    // Face luminosity & bounding box center of mass
    let skinPixelCount = 0;
    let sumX = 0;
    let sumY = 0;

    const sampleStep = 4; // Sample every 4 pixels for 60fps performance
    for (let y = 0; y < height; y += sampleStep) {
      for (let x = 0; x < width; x += sampleStep) {
        const i = (y * width + x) * 4;
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];

        // Skin color heuristic in RGB space
        if (r > 60 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 15) {
          skinPixelCount++;
          sumX += x;
          sumY += y;
        }
      }
    }

    const isFaceDetected = skinPixelCount > (width * height) / (sampleStep * sampleStep * 20);

    if (this.simulationEmotionOverride) {
      return {
        isFaceDetected: true,
        detectedEmotion: this.simulationEmotionOverride,
        confidence: 0.94,
        smileScore: this.simulationEmotionOverride === 'Joy / Happy' ? 0.88 : 0.2,
        browScore: this.simulationEmotionOverride === 'Stressed / Tense' ? 0.85 : 0.3,
        eyeFatigueScore: this.simulationEmotionOverride === 'Fatigued / Low Energy' ? 0.9 : 0.25,
        needsWellnessIntervention: ['Sad / Downcast', 'Stressed / Tense', 'Fatigued / Low Energy'].includes(this.simulationEmotionOverride),
        timestamp: Date.now(),
      };
    }

    if (!isFaceDetected) {
      return {
        isFaceDetected: false,
        detectedEmotion: 'Focused / Neutral',
        confidence: 0.4,
        smileScore: 0.5,
        browScore: 0.3,
        eyeFatigueScore: 0.2,
        needsWellnessIntervention: false,
        timestamp: Date.now(),
      };
    }

    const faceCenterX = sumX / skinPixelCount;
    const faceCenterY = sumY / skinPixelCount;

    // Mouth region analysis (lower 20-30% of face)
    const mouthYStart = Math.min(height - 10, Math.floor(faceCenterY + height * 0.12));
    const mouthYEnd = Math.min(height, Math.floor(faceCenterY + height * 0.28));
    const mouthXStart = Math.max(0, Math.floor(faceCenterX - width * 0.15));
    const mouthXEnd = Math.min(width, Math.floor(faceCenterX + width * 0.15));

    let mouthBrightnessCenter = 0;
    let mouthBrightnessSides = 0;
    let mouthSamples = 0;

    for (let y = mouthYStart; y < mouthYEnd; y += 2) {
      for (let x = mouthXStart; x < mouthXEnd; x += 2) {
        const i = (y * width + x) * 4;
        const lum = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        const distFromCenter = Math.abs(x - faceCenterX);
        if (distFromCenter < width * 0.05) {
          mouthBrightnessCenter += lum;
        } else {
          mouthBrightnessSides += lum;
        }
        mouthSamples++;
      }
    }

    // Curvature estimation: smiling elevates side corners and exposes teeth
    const smileMetric = mouthSamples > 0 ? (mouthBrightnessSides / (mouthBrightnessCenter + 1)) : 0.5;
    const normalizedSmile = Math.min(1, Math.max(0, (smileMetric - 0.4) * 2));

    // Brow tension estimation: upper forehead region
    const browYStart = Math.max(0, Math.floor(faceCenterY - height * 0.25));
    const browYEnd = Math.min(height, Math.floor(faceCenterY - height * 0.1));
    let browContrast = 0;
    let browCount = 0;

    for (let y = browYStart; y < browYEnd; y += 3) {
      for (let x = mouthXStart; x < mouthXEnd; x += 3) {
        const i = (y * width + x) * 4;
        const lum = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        browContrast += Math.abs(lum - 128);
        browCount++;
      }
    }
    const browTensionScore = browCount > 0 ? Math.min(1, browContrast / (browCount * 80)) : 0.3;

    // Classify emotion
    let detectedEmotion: FacialMetrics['detectedEmotion'] = 'Focused / Neutral';
    let confidence = 0.85;

    if (normalizedSmile > 0.65) {
      detectedEmotion = 'Joy / Happy';
      confidence = 0.92;
    } else if (browTensionScore > 0.68) {
      detectedEmotion = 'Stressed / Tense';
      confidence = 0.88;
    } else if (normalizedSmile < 0.28 && browTensionScore < 0.35) {
      detectedEmotion = 'Sad / Downcast';
      confidence = 0.84;
    } else if (browTensionScore < 0.25 && normalizedSmile < 0.35) {
      detectedEmotion = 'Fatigued / Low Energy';
      confidence = 0.82;
    }

    const isNegative = ['Sad / Downcast', 'Stressed / Tense', 'Fatigued / Low Energy'].includes(detectedEmotion);
    if (isNegative) {
      this.negativeMoodCounter++;
    } else {
      this.negativeMoodCounter = Math.max(0, this.negativeMoodCounter - 1);
    }

    // Trigger intervention suggestion after 35 continuous negative frames (~2.5 sec)
    const needsWellnessIntervention = this.negativeMoodCounter >= 35;

    return {
      isFaceDetected: true,
      detectedEmotion,
      confidence,
      smileScore: normalizedSmile,
      browScore: browTensionScore,
      eyeFatigueScore: detectedEmotion === 'Fatigued / Low Energy' ? 0.8 : 0.25,
      needsWellnessIntervention,
      timestamp: Date.now(),
    };
  }

  private generateSimulatedMetrics(tick: number): FacialMetrics {
    if (this.simulationEmotionOverride) {
      return {
        isFaceDetected: true,
        detectedEmotion: this.simulationEmotionOverride,
        confidence: 0.96,
        smileScore: this.simulationEmotionOverride === 'Joy / Happy' ? 0.85 : 0.25,
        browScore: this.simulationEmotionOverride === 'Stressed / Tense' ? 0.8 : 0.3,
        eyeFatigueScore: this.simulationEmotionOverride === 'Fatigued / Low Energy' ? 0.85 : 0.2,
        needsWellnessIntervention: ['Sad / Downcast', 'Stressed / Tense', 'Fatigued / Low Energy'].includes(this.simulationEmotionOverride),
        timestamp: Date.now(),
      };
    }

    const cycle = (Math.sin(tick * 0.02) + 1) / 2;
    let detectedEmotion: FacialMetrics['detectedEmotion'] = 'Focused / Neutral';
    if (cycle > 0.75) detectedEmotion = 'Joy / Happy';
    else if (cycle < 0.2) detectedEmotion = 'Sad / Downcast';

    return {
      isFaceDetected: true,
      detectedEmotion,
      confidence: 0.89,
      smileScore: cycle,
      browScore: 0.35,
      eyeFatigueScore: 0.2,
      needsWellnessIntervention: detectedEmotion === 'Sad / Downcast',
      timestamp: Date.now(),
    };
  }

  private drawFacialMeshOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, metrics: FacialMetrics) {
    const cx = w / 2;
    const cy = h / 2 - 5;
    const rx = w * 0.28;
    const ry = h * 0.36;

    // High-tech corner brackets
    ctx.strokeStyle = metrics.needsWellnessIntervention ? '#f87171' : '#38bdf8';
    ctx.lineWidth = 1.5;

    // Corner brackets
    const bracketSize = 14;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(10, 10 + bracketSize);
    ctx.lineTo(10, 10);
    ctx.lineTo(10 + bracketSize, 10);
    ctx.stroke();

    // Top-right
    ctx.beginPath();
    ctx.moveTo(w - 10 - bracketSize, 10);
    ctx.lineTo(w - 10, 10);
    ctx.lineTo(w - 10, 10 + bracketSize);
    ctx.stroke();

    // Bottom-left
    ctx.beginPath();
    ctx.moveTo(10, h - 10 - bracketSize);
    ctx.lineTo(10, h - 10);
    ctx.lineTo(10 + bracketSize, h - 10);
    ctx.stroke();

    // Bottom-right
    ctx.beginPath();
    ctx.moveTo(w - 10 - bracketSize, h - 10);
    ctx.lineTo(w - 10, h - 10);
    ctx.lineTo(w - 10, h - 10 - bracketSize);
    ctx.stroke();

    if (!metrics.isFaceDetected) {
      // Searching animation
      ctx.fillStyle = '#bae6fd';
      ctx.font = '10px monospace';
      ctx.fillText('SCANNING FOR FACE...', 20, 24);
      return;
    }

    // Oval face mesh boundary
    ctx.strokeStyle = metrics.detectedEmotion === 'Joy / Happy' ? '#4ade80' : metrics.needsWellnessIntervention ? '#fb7185' : '#0284c7';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Eye landmarks
    const eyeOffsetX = rx * 0.45;
    const eyeOffsetY = -ry * 0.2;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx - eyeOffsetX, cy + eyeOffsetY, 3, 0, Math.PI * 2);
    ctx.arc(cx + eyeOffsetX, cy + eyeOffsetY, 3, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 2;
    const browTilt = metrics.browScore * 4;
    ctx.beginPath();
    ctx.moveTo(cx - eyeOffsetX - 10, cy + eyeOffsetY - 8 + browTilt);
    ctx.lineTo(cx - eyeOffsetX + 10, cy + eyeOffsetY - 8 - browTilt);
    ctx.moveTo(cx + eyeOffsetX - 10, cy + eyeOffsetY - 8 - browTilt);
    ctx.lineTo(cx + eyeOffsetX + 10, cy + eyeOffsetY - 8 + browTilt);
    ctx.stroke();

    // Nose bridge & tip
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(cx - 3, cy + 10);
    ctx.lineTo(cx + 3, cy + 10);
    ctx.stroke();

    // Mouth smile / frown curvature
    const mouthY = cy + ry * 0.45;
    const smileCurve = (metrics.smileScore - 0.5) * 16;
    ctx.strokeStyle = metrics.smileScore > 0.6 ? '#4ade80' : metrics.smileScore < 0.35 ? '#f43f5e' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 18, mouthY - smileCurve * 0.4);
    ctx.quadraticCurveTo(cx, mouthY + smileCurve, cx + 18, mouthY - smileCurve * 0.4);
    ctx.stroke();

    // Emotion Badge overlay at bottom of camera view
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.fillRect(8, h - 28, w - 16, 20);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, h - 28, w - 16, 20);

    ctx.fillStyle = metrics.needsWellnessIntervention ? '#fca5a5' : '#e0f2fe';
    ctx.font = 'bold 9px system-ui, sans-serif';
    ctx.fillText(`${metrics.detectedEmotion} (${Math.round(metrics.confidence * 100)}%)`, 14, h - 14);
  }
}

export const faceDetector = new FaceDetectorService();
