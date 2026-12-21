import type { Game, GameCategory, NewGameInput, ProgressMap, WalkthroughChapter } from '../types/game';

export const ALL_CATEGORIES_LABEL = 'الكل';

export function formatChaptersCount(count: number): string {
  if (count === 0) return 'لا توجد مراحل';
  if (count === 1) return 'مرحلة واحدة';
  if (count === 2) return 'مرحلتان';
  if (count >= 3 && count <= 10) return `${count} مراحل`;
  return `${count} مرحلة`;
}

export function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function filterGames(
  games: Game[],
  query: string,
  category: string,
): Game[] {
  const normalizedQuery = normalizeText(query);
  const useCategoryFilter = Boolean(category && category !== ALL_CATEGORIES_LABEL);

  return games.filter((game) => {
    if (useCategoryFilter && !game.categories.includes(category as GameCategory)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableFields = [
      game.titleAr,
      game.titleEn,
      game.developer,
      game.tagline,
      ...game.categories,
      ...game.platforms,
      ...game.editions.map((ed) => ed.name),
    ];

    return searchableFields.some((field) =>
      normalizeText(field).includes(normalizedQuery),
    );
  });
}

export interface GameProgressSummary {
  completedCount: number;
  totalCount: number;
  percentage: number;
  isComplete: boolean;
}

export function calculateGameProgress(
  game: Pick<Game, 'id' | 'walkthrough'>,
  progressMap: ProgressMap,
): GameProgressSummary {
  const validChapterIds = new Set(game.walkthrough.map((chapter) => chapter.id));
  const rawCompleted = progressMap[game.id] ?? [];
  const completedSet = new Set(
    rawCompleted.filter((chapterId) => validChapterIds.has(chapterId)),
  );
  const totalCount = game.walkthrough.length;
  const completedCount = completedSet.size;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return {
    completedCount,
    totalCount,
    percentage,
    isComplete: totalCount > 0 && completedCount === totalCount,
  };
}

export function toggleChapterCompletion(
  progressMap: ProgressMap,
  gameId: string,
  chapterId: string,
): ProgressMap {
  const current = progressMap[gameId] ?? [];
  const exists = current.includes(chapterId);
  const next = exists
    ? current.filter((id) => id !== chapterId)
    : [...current, chapterId];

  return {
    ...progressMap,
    [gameId]: next,
  };
}

export function setGameAllChaptersCompleted(
  progressMap: ProgressMap,
  game: Pick<Game, 'id' | 'walkthrough'>,
  completed: boolean,
): ProgressMap {
  return {
    ...progressMap,
    [game.id]: completed ? game.walkthrough.map((ch) => ch.id) : [],
  };
}

export interface OverallStats {
  totalGames: number;
  totalChapters: number;
  completedChapters: number;
  overallPercentage: number;
  completedGamesCount: number;
}

export function computeOverallEncyclopediaStats(
  games: Game[],
  progressMap: ProgressMap,
): OverallStats {
  let totalChapters = 0;
  let completedChapters = 0;
  let completedGamesCount = 0;

  for (const game of games) {
    const summary = calculateGameProgress(game, progressMap);
    totalChapters += summary.totalCount;
    completedChapters += summary.completedCount;
    if (summary.isComplete) {
      completedGamesCount += 1;
    }
  }

  const overallPercentage =
    totalChapters === 0 ? 0 : Math.round((completedChapters / totalChapters) * 100);

  return {
    totalGames: games.length,
    totalChapters,
    completedChapters,
    overallPercentage,
    completedGamesCount,
  };
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateNewGameInput(input: NewGameInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.titleAr.trim()) {
    errors.titleAr = 'يرجى إدخال اسم اللعبة بالعربية.';
  }
  if (!input.titleEn.trim()) {
    errors.titleEn = 'يرجى إدخال اسم اللعبة بالإنجليزية.';
  }
  if (!input.story.trim() || input.story.trim().length < 20) {
    errors.story = 'يرجى كتابة نبذة أو قصة لا تقل عن 20 حرفاً.';
  }
  if (!input.platformsText.trim()) {
    errors.platformsText = 'يرجى تحديد منصة واحدة على الأقل (مثال: PC, PS5).';
  }
  if (!input.estimatedHours.trim()) {
    errors.estimatedHours = 'يرجى إدخال المدة التقريبية لإنهاء اللعبة.';
  }

  const validChapters = input.chapters.filter(
    (ch) => ch.title.trim().length > 0 && ch.stepsText.trim().length > 0,
  );
  if (validChapters.length === 0) {
    errors.chapters = 'أضف مرحلة تختيم واحدة على الأقل تتضمن عنواناً وخطوات.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function splitNonEmptyLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, '').trim())
    .filter((line) => line.length > 0);
}

export function createCustomGameFromInput(
  input: NewGameInput,
  existingCount: number,
  nowId: string,
): Game {
  const slug = input.titleEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'custom-game';
  const id = `${slug}-${nowId}`;

  const platforms = input.platformsText
    .split(/[,،]/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  const walkthrough: WalkthroughChapter[] = input.chapters
    .filter((ch) => ch.title.trim().length > 0)
    .map((ch, index) => ({
      id: `${id}-ch-${index + 1}`,
      number: index + 1,
      title: ch.title.trim(),
      estimatedTime: '45–60 دقيقة',
      overview: ch.overview.trim() || 'شرح تفصيلي لخطوات هذه المرحلة وأهم أهدافها.',
      steps: splitNonEmptyLines(ch.stepsText),
      tips: splitNonEmptyLines(ch.tipsText),
      mistakesToAvoid: splitNonEmptyLines(ch.mistakesText),
    }));

  return {
    id,
    titleAr: input.titleAr.trim(),
    titleEn: input.titleEn.trim(),
    developer: input.developer.trim() || 'استوديو مستقل',
    releaseYear: input.releaseYear.trim() || '2026',
    categories: [input.category],
    platforms: platforms.length > 0 ? platforms : ['PC'],
    difficulty: input.difficulty,
    estimatedHours: input.estimatedHours.trim(),
    isFeatured: false,
    popularityRank: existingCount + 1,
    isCustom: true,
    coverMotif: 'custom',
    accentFrom: '#172554',
    accentTo: '#4c1d95',
    tagline: input.tagline.trim() || `دليل شامل ومفصل لتختيم ${input.titleAr.trim()}.`,
    overview: input.story.trim(),
    story: input.story.trim(),
    gameplay:
      input.gameplay.trim() ||
      'استكشف عالم اللعبة وطور قدراتك ومعداتك تدريجياً لإتمام المراحل الرئيسية والجانبية.',
    beginnerTips: [
      'احفظ تقدمك بانتظام قبل خوض المعارك أو التحديات الصعبة.',
      'تعرّف على نظام التحكم وإعدادات الحساسية المناسبة قبل البدء.',
    ],
    proTips: [
      'ادرس أنماط حركة الأعداء والزعماء للاستفادة من نقاط ضعفهم.',
      'خطط لترقية معداتك الرئيسية مبكراً لتقليل استهلاك الموارد.',
    ],
    editions: [
      {
        id: 'standard',
        name: input.editionName.trim() || 'الإصدار القياسي',
        platforms: platforms.join(' · ') || 'PC',
        releaseInfo: input.releaseYear.trim() || 'إصدار مضاف من المستخدم',
        summary: 'النسخة الأساسية المضافة إلى الموسوعة مع دليل التختيم المخصص.',
        keyDifferences: ['دليل مخصص قابل للتحديث من صفحة الموسوعة.'],
      },
    ],
    controls: [
      { action: 'التحرك', pc: 'WASD', controller: 'Left Stick' },
      { action: 'تدوير الكاميرا', pc: 'Mouse', controller: 'Right Stick' },
      { action: 'التفاعل الأساسي', pc: 'E / F', controller: 'X / Square' },
      { action: 'القفز أو التفادي', pc: 'Space', controller: 'A / Cross' },
    ],
    pcRequirements: {
      available: false,
      note: 'لم تُضف المتطلبات التقنية التفصيلية بعد لهذا الدليل المخصص.',
    },
    walkthrough,
    secrets: [],
    bestGear: [],
    faqs: [
      {
        question: 'كيف يمكنني متابعة تقدمي في هذه اللعبة؟',
        answer: 'يمكنك وضع علامة مكتملة على كل مرحلة في تبويب دليل التختيم، وسيتم حفظ تقدمك تلقائياً على جهازك.',
      },
    ],
  };
}
