export type GameCategory =
  | 'المغامرات'
  | 'العالم المفتوح'
  | 'البقاء'
  | 'السباقات'
  | 'الرعب'
  | 'تقمص الأدوار'
  | 'أكشن وتنافس';

export type DifficultyLevel = 'سهل' | 'متوسط' | 'صعب' | 'شديد الصعوبة';

export type CoverMotif =
  | 'witcher'
  | 'rocket'
  | 'forza'
  | 'halo'
  | 'gears'
  | 'tlou'
  | 'gow'
  | 'spiderman'
  | 'valorant'
  | 'cs2'
  | 'warzone'
  | 'eafc'
  | 're4'
  | 'zelda'
  | 'bg3'
  | 'sekiro'
  | 'tsushima'
  | 'gt7'
  | 'custom';

export interface GameEdition {
  id: string;
  name: string;
  platforms: string;
  releaseInfo: string;
  summary: string;
  keyDifferences: string[];
}

export interface ControlMapping {
  action: string;
  pc: string;
  controller: string;
}

export interface PcRequirements {
  available: boolean;
  note?: string;
  minimum?: {
    os: string;
    cpu: string;
    ram: string;
    gpu: string;
    storage: string;
  };
  recommended?: {
    os: string;
    cpu: string;
    ram: string;
    gpu: string;
    storage: string;
  };
}

export interface WalkthroughChapter {
  id: string;
  number: number;
  title: string;
  estimatedTime: string;
  overview: string;
  steps: string[];
  tips: string[];
  mistakesToAvoid: string[];
  editionNote?: string;
}

export interface SecretItem {
  title: string;
  location: string;
  description: string;
  editionNote?: string;
}

export interface GearItem {
  name: string;
  category: string;
  howToGet: string;
  whyBest: string;
  editionNote?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Game {
  id: string;
  titleAr: string;
  titleEn: string;
  developer: string;
  releaseYear: string;
  categories: GameCategory[];
  platforms: string[];
  difficulty: DifficultyLevel;
  estimatedHours: string;
  isFeatured: boolean;
  popularityRank: number;
  isCustom?: boolean;
  coverImage?: string;
  coverMotif: CoverMotif;
  accentFrom: string;
  accentTo: string;
  tagline: string;
  overview: string;
  story: string;
  gameplay: string;
  beginnerTips: string[];
  proTips: string[];
  editions: GameEdition[];
  controls: ControlMapping[];
  pcRequirements: PcRequirements;
  walkthrough: WalkthroughChapter[];
  secrets: SecretItem[];
  bestGear: GearItem[];
  faqs: FaqItem[];
}

/** Map of gameId -> array of completed chapter IDs */
export type ProgressMap = Record<string, string[]>;

export interface NewGameChapterInput {
  title: string;
  overview: string;
  stepsText: string;
  tipsText: string;
  mistakesText: string;
}

export interface NewGameInput {
  titleAr: string;
  titleEn: string;
  developer: string;
  releaseYear: string;
  category: GameCategory;
  platformsText: string;
  difficulty: DifficultyLevel;
  estimatedHours: string;
  tagline: string;
  story: string;
  gameplay: string;
  editionName: string;
  chapters: NewGameChapterInput[];
}
