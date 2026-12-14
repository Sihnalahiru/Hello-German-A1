import { GoetheExamSet } from '../types';
import { A1_EXAM_SETS } from './examDataA1';
import { A2_EXAM_SETS } from './examDataA2';

export const GOETHE_EXAM_SETS: GoetheExamSet[] = [
  ...A1_EXAM_SETS,
  ...A2_EXAM_SETS,
];

export function getLocalExamAudioUrl(audioFile: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}media/goethe/${audioFile}`;
}

export function getLocalExamImageUrl(imageFile: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}media/goethe/bilder/${imageFile}`;
}
