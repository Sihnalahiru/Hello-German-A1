import { CurriculumChapter } from '../types';
import { A2_CHAPTERS_1_TO_4 } from './a2Chapters1to4';
import { A2_CHAPTERS_5_TO_8 } from './a2Chapters5to8';
import { A2_CHAPTERS_9_TO_10 } from './a2Chapters9to10';

export const A2_CURRICULUM: CurriculumChapter[] = [
  ...A2_CHAPTERS_1_TO_4,
  ...A2_CHAPTERS_5_TO_8,
  ...A2_CHAPTERS_9_TO_10,
];
