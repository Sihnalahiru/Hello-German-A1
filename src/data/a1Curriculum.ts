import { CurriculumChapter } from '../types';
import { A1_CHAPTERS_1_TO_4 } from './a1Chapters1to4';
import { A1_CHAPTERS_5_TO_8 } from './a1Chapters5to8';
import { A1_CHAPTERS_9_TO_10 } from './a1Chapters9to10';

export const A1_CURRICULUM: CurriculumChapter[] = [
  ...A1_CHAPTERS_1_TO_4,
  ...A1_CHAPTERS_5_TO_8,
  ...A1_CHAPTERS_9_TO_10,
];
