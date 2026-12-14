import { ExamDialogueLine } from '../types';
import { playSoftBellFallback, unlockAudioEngine } from './soundEffects';

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

let speechSessionToken = 0;
let cachedVoices: SpeechSynthesisVoice[] = [];
// Keep strong reference to active utterances so Chrome/Android GC never drops onend
let activeUtteranceRef: SpeechSynthesisUtterance | null = null;
let pendingTimerId: number | null = null;
let watchdogTimerId: number | null = null;

function clearTimers(): void {
  if (typeof window === 'undefined') return;
  if (pendingTimerId !== null) {
    window.clearTimeout(pendingTimerId);
    pendingTimerId = null;
  }
  if (watchdogTimerId !== null) {
    window.clearTimeout(watchdogTimerId);
    watchdogTimerId = null;
  }
}

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices();
  if (all.length > 0) {
    cachedVoices = all;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

function getGermanVoices(): SpeechSynthesisVoice[] {
  const voices = refreshVoices();
  return voices.filter((v) => v.lang.toLowerCase().startsWith('de'));
}

function pickBestGermanVoice(preferSecondary = false): SpeechSynthesisVoice | undefined {
  const voices = getGermanVoices();
  if (voices.length === 0) return undefined;
  if (preferSecondary && voices.length > 1) {
    return voices[1];
  }
  return (
    voices.find(
      (v) =>
        v.name.includes('Anna') ||
        v.name.includes('Petra') ||
        v.name.includes('Google Deutsch') ||
        v.name.includes('Katja') ||
        v.name.includes('Hedda') ||
        v.lang.toLowerCase() === 'de-de'
    ) || voices[0]
  );
}

export function stopGermanSpeech(): void {
  speechSessionToken += 1;
  clearTimers();
  activeUtteranceRef = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser cancel quirks
    }
  }
}

export function speakGerman(text: string, options: SpeakOptions = {}): void {
  unlockAudioEngine();

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    playSoftBellFallback();
    options.onEnd?.();
    return;
  }

  const cleanText = text.trim();
  if (!cleanText) {
    options.onEnd?.();
    return;
  }

  speechSessionToken += 1;
  const myToken = speechSessionToken;
  clearTimers();

  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancel errors
  }

  // Slight delay after cancel() prevents Chrome & Android WebView from swallowing the new utterance
  pendingTimerId = window.setTimeout(() => {
    if (myToken !== speechSessionToken) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    activeUtteranceRef = utterance;
    utterance.lang = 'de-DE';
    utterance.rate = Math.max(0.5, Math.min(1.5, options.rate ?? 0.95));
    utterance.pitch = options.pitch ?? 1.0;

    const preferred = pickBestGermanVoice(false);
    if (preferred) {
      utterance.voice = preferred;
    }

    let finished = false;
    const finishOnce = () => {
      if (finished) return;
      finished = true;
      clearTimers();
      if (activeUtteranceRef === utterance) {
        activeUtteranceRef = null;
      }
      if (myToken === speechSessionToken) {
        options.onEnd?.();
      }
    };

    utterance.onstart = () => {
      if (myToken === speechSessionToken) {
        options.onStart?.();
      }
    };
    utterance.onend = finishOnce;
    utterance.onerror = () => {
      playSoftBellFallback();
      finishOnce();
    };

    // Safety watchdog so UI never gets stuck in "playing" state if browser misses onend
    const estimatedMs = Math.max(4000, cleanText.length * 140 + 2500);
    watchdogTimerId = window.setTimeout(finishOnce, estimatedMs);

    try {
      window.speechSynthesis.speak(utterance);
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      playSoftBellFallback();
      finishOnce();
    }
  }, 55);
}

export function speakDialogue(
  lines: ExamDialogueLine[],
  options: {
    rate?: number;
    onLineStart?: (index: number) => void;
    onComplete?: () => void;
  } = {}
): void {
  unlockAudioEngine();

  if (typeof window === 'undefined' || !('speechSynthesis' in window) || lines.length === 0) {
    playSoftBellFallback();
    options.onComplete?.();
    return;
  }

  speechSessionToken += 1;
  const myToken = speechSessionToken;
  clearTimers();

  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }

  let idx = 0;

  const speakNext = () => {
    if (myToken !== speechSessionToken || idx >= lines.length) {
      activeUtteranceRef = null;
      if (myToken === speechSessionToken) {
        options.onComplete?.();
      }
      return;
    }

    const line = lines[idx];
    options.onLineStart?.(idx);

    const utt = new SpeechSynthesisUtterance(line.text);
    activeUtteranceRef = utt;
    utt.lang = 'de-DE';
    utt.rate = Math.max(0.5, Math.min(1.5, options.rate ?? 0.95));
    utt.pitch = line.speaker === 'A' ? 1.08 : 0.88;

    const voice = pickBestGermanVoice(line.speaker === 'B');
    if (voice) {
      utt.voice = voice;
    }

    let advanced = false;
    const advance = () => {
      if (advanced) return;
      advanced = true;
      clearTimers();
      idx += 1;
      if (myToken === speechSessionToken) {
        pendingTimerId = window.setTimeout(speakNext, 240);
      }
    };

    utt.onend = advance;
    utt.onerror = advance;

    const estimatedMs = Math.max(3500, line.text.length * 140 + 2200);
    watchdogTimerId = window.setTimeout(advance, estimatedMs);

    try {
      window.speechSynthesis.speak(utt);
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      advance();
    }
  };

  pendingTimerId = window.setTimeout(speakNext, 60);
}
