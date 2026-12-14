import { ExamDialogueLine } from '../types';

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

let dialogueCancelled = false;

export function stopGermanSpeech(): void {
  dialogueCancelled = true;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function getGermanVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('de'));
}

export function speakGerman(text: string, options: SpeakOptions = {}): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options.onEnd?.();
    return;
  }

  dialogueCancelled = false;
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = options.rate ?? 0.95;
  utterance.pitch = options.pitch ?? 1.0;

  const voices = getGermanVoices();
  const preferred =
    voices.find(
      (v) =>
        v.name.includes('Anna') ||
        v.name.includes('Petra') ||
        v.name.includes('Google Deutsch') ||
        v.name.includes('Katja') ||
        v.name.includes('Hedda')
    ) || voices[0];

  if (preferred) {
    utterance.voice = preferred;
  }

  utterance.onstart = () => options.onStart?.();
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = () => options.onEnd?.();

  window.speechSynthesis.speak(utterance);
}

export function speakDialogue(
  lines: ExamDialogueLine[],
  options: {
    rate?: number;
    onLineStart?: (index: number) => void;
    onComplete?: () => void;
  } = {}
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || lines.length === 0) {
    options.onComplete?.();
    return;
  }

  window.speechSynthesis.cancel();
  dialogueCancelled = false;

  const voices = getGermanVoices();
  const voiceA = voices[0];
  const voiceB = voices.length > 1 ? voices[1] : voices[0];

  let idx = 0;

  const speakNext = () => {
    if (dialogueCancelled || idx >= lines.length) {
      options.onComplete?.();
      return;
    }

    const line = lines[idx];
    options.onLineStart?.(idx);

    const utt = new SpeechSynthesisUtterance(line.text);
    utt.lang = 'de-DE';
    utt.rate = options.rate ?? 0.95;
    utt.pitch = line.speaker === 'A' ? 1.08 : 0.86;
    if (line.speaker === 'A' && voiceA) utt.voice = voiceA;
    if (line.speaker === 'B' && voiceB) utt.voice = voiceB;

    utt.onend = () => {
      idx += 1;
      if (!dialogueCancelled) {
        window.setTimeout(speakNext, 260);
      }
    };
    utt.onerror = () => {
      idx += 1;
      if (!dialogueCancelled) {
        speakNext();
      } else {
        options.onComplete?.();
      }
    };

    window.speechSynthesis.speak(utt);
  };

  speakNext();
}
