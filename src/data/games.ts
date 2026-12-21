import type { Game, GameCategory } from '../types/game';
import { GAMES_PART_1 } from './gamesPart1';
import { GAMES_PART_2 } from './gamesPart2';
import { GAMES_PART_3 } from './gamesPart3';
import { GAMES_PART_4 } from './gamesPart4';
import { GAMES_PART_5 } from './gamesPart5';

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_esports_arena_1797853219257.jpg';

export const BASE_GAMES: Game[] = [
  ...GAMES_PART_1,
  ...GAMES_PART_2,
  ...GAMES_PART_3,
  ...GAMES_PART_4,
  ...GAMES_PART_5,
];

export const GAME_CATEGORIES: GameCategory[] = [
  'المغامرات',
  'العالم المفتوح',
  'البقاء',
  'السباقات',
  'الرعب',
  'تقمص الأدوار',
  'أكشن وتنافس',
];
