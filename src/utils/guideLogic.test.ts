import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CATEGORIES_LABEL,
  calculateGameProgress,
  computeOverallEncyclopediaStats,
  createCustomGameFromInput,
  filterGames,
  formatChaptersCount,
  setGameAllChaptersCompleted,
  splitNonEmptyLines,
  toggleChapterCompletion,
  validateNewGameInput,
} from './guideLogic';
import type { Game, NewGameInput, ProgressMap } from '../types/game';

const sampleGames: Game[] = [
  {
    id: 'minecraft',
    titleAr: 'ماين كرافت',
    titleEn: 'Minecraft Java & Bedrock',
    developer: 'Mojang Studios',
    releaseYear: '2011',
    categories: ['البقاء', 'العالم المفتوح'],
    platforms: ['PC', 'PS5', 'Xbox Series X/S'],
    difficulty: 'متوسط',
    estimatedHours: '20–40 ساعة',
    isFeatured: true,
    popularityRank: 1,
    coverMotif: 'custom',
    accentFrom: '#1e1b4b',
    accentTo: '#312e81',
    tagline: 'دليل البقاء والتختيم الكامل',
    overview: 'وصف',
    story: 'قصة',
    gameplay: 'أسلوب',
    beginnerTips: [],
    proTips: [],
    editions: [
      {
        id: 'java',
        name: 'Java Edition',
        platforms: 'PC',
        releaseInfo: '2011',
        summary: 'النسخة الكلاسيكية للحاسب',
        keyDifferences: [],
      },
    ],
    controls: [],
    pcRequirements: { available: false },
    walkthrough: [
      {
        id: 'mc-1',
        number: 1,
        title: 'بداية العالم',
        estimatedTime: '30 دقيقة',
        overview: 'جمع الموارد',
        steps: ['اجمع الخشب'],
        tips: [],
        mistakesToAvoid: [],
      },
      {
        id: 'mc-2',
        number: 2,
        title: 'صناعة الأدوات',
        estimatedTime: '20 دقيقة',
        overview: 'أدوات حجرية',
        steps: ['اصنع معولاً'],
        tips: [],
        mistakesToAvoid: [],
      },
      {
        id: 'mc-3',
        number: 3,
        title: 'الماس',
        estimatedTime: '45 دقيقة',
        overview: 'التنقيب',
        steps: ['انزل إلى ارتفاع -58'],
        tips: [],
        mistakesToAvoid: [],
      },
      {
        id: 'mc-4',
        number: 4,
        title: 'التنين',
        estimatedTime: '30 دقيقة',
        overview: 'النهاية',
        steps: ['دمر البلورات'],
        tips: [],
        mistakesToAvoid: [],
      },
    ],
    secrets: [],
    bestGear: [],
    faqs: [],
  },
  {
    id: 'elden-ring',
    titleAr: 'إلدن رينغ',
    titleEn: 'Elden Ring',
    developer: 'FromSoftware',
    releaseYear: '2022',
    categories: ['تقمص الأدوار', 'العالم المفتوح', 'المغامرات'],
    platforms: ['PC', 'PS5'],
    difficulty: 'شديد الصعوبة',
    estimatedHours: '60–100 ساعة',
    isFeatured: true,
    popularityRank: 2,
    coverMotif: 'custom',
    accentFrom: '#0f172a',
    accentTo: '#3b82f6',
    tagline: 'رحلة الأراضي البينية',
    overview: 'وصف',
    story: 'قصة',
    gameplay: 'أسلوب',
    beginnerTips: [],
    proTips: [],
    editions: [],
    controls: [],
    pcRequirements: { available: false },
    walkthrough: [
      {
        id: 'er-1',
        number: 1,
        title: 'ليمغريف',
        estimatedTime: '5 ساعات',
        overview: 'البداية',
        steps: ['استكشف المنطقة'],
        tips: [],
        mistakesToAvoid: [],
      },
      {
        id: 'er-2',
        number: 2,
        title: 'قلعة ستورمفيل',
        estimatedTime: '4 ساعات',
        overview: 'أول زعيم رئيسي',
        steps: ['اهزم غودريك'],
        tips: [],
        mistakesToAvoid: [],
      },
    ],
    secrets: [],
    bestGear: [],
    faqs: [],
  },
];

test('filterGames returns all games when query is empty and category is All', () => {
  assert.equal(filterGames(sampleGames, '', ALL_CATEGORIES_LABEL).length, 2);
});

test('filterGames filters by English title, Arabic title, and category accurately', () => {
  assert.equal(filterGames(sampleGames, 'elden', ALL_CATEGORIES_LABEL)[0]?.id, 'elden-ring');
  assert.equal(filterGames(sampleGames, 'ماين', ALL_CATEGORIES_LABEL)[0]?.id, 'minecraft');
  assert.equal(filterGames(sampleGames, '', 'البقاء').length, 1);
  assert.equal(filterGames(sampleGames, '', 'السباقات').length, 0);
  assert.equal(filterGames(sampleGames, 'minecraft', 'الرعب').length, 0);
});

test('calculateGameProgress clamps and ignores stale chapter IDs', () => {
  const progress: ProgressMap = {
    minecraft: ['mc-1', 'mc-2', 'stale-id'],
  };
  const summary = calculateGameProgress(sampleGames[0], progress);
  assert.deepEqual(summary, {
    completedCount: 2,
    totalCount: 4,
    percentage: 50,
    isComplete: false,
  });
});

test('toggleChapterCompletion adds and removes chapter IDs immutably', () => {
  const initial: ProgressMap = {};
  const added = toggleChapterCompletion(initial, 'minecraft', 'mc-1');
  assert.deepEqual(added.minecraft, ['mc-1']);
  assert.equal(initial.minecraft, undefined);

  const removed = toggleChapterCompletion(added, 'minecraft', 'mc-1');
  assert.deepEqual(removed.minecraft, []);
});

test('setGameAllChaptersCompleted toggles all chapters at once', () => {
  const marked = setGameAllChaptersCompleted({}, sampleGames[1], true);
  assert.deepEqual(marked['elden-ring'], ['er-1', 'er-2']);
  const cleared = setGameAllChaptersCompleted(marked, sampleGames[1], false);
  assert.deepEqual(cleared['elden-ring'], []);
});

test('computeOverallEncyclopediaStats sums chapters and completed games', () => {
  const progress: ProgressMap = {
    minecraft: ['mc-1', 'mc-2'],
    'elden-ring': ['er-1', 'er-2'],
  };
  const stats = computeOverallEncyclopediaStats(sampleGames, progress);
  assert.deepEqual(stats, {
    totalGames: 2,
    totalChapters: 6,
    completedChapters: 4,
    overallPercentage: 67,
    completedGamesCount: 1,
  });
});

test('validateNewGameInput catches missing required fields and passes valid input', () => {
  const empty: NewGameInput = {
    titleAr: '',
    titleEn: '',
    developer: '',
    releaseYear: '',
    category: 'المغامرات',
    platformsText: '',
    difficulty: 'متوسط',
    estimatedHours: '',
    tagline: '',
    story: 'قصيرة',
    gameplay: '',
    editionName: '',
    chapters: [{ title: '', overview: '', stepsText: '', tipsText: '', mistakesText: '' }],
  };
  const failed = validateNewGameInput(empty);
  assert.equal(failed.valid, false);
  assert.ok(failed.errors.titleAr);
  assert.ok(failed.errors.titleEn);
  assert.ok(failed.errors.story);
  assert.ok(failed.errors.platformsText);
  assert.ok(failed.errors.chapters);

  const validInput: NewGameInput = {
    titleAr: 'هولو نايت',
    titleEn: 'Hollow Knight',
    developer: 'Team Cherry',
    releaseYear: '2017',
    category: 'المغامرات',
    platformsText: 'PC, Switch, PS4',
    difficulty: 'صعب',
    estimatedHours: '25–40 ساعة',
    tagline: 'مغامرة داخل مملكة هالونست المنسية',
    story: 'انزل إلى مملكة هالونست القديمة واكتشف سر الطاعون الغامض الذي أصاب سكانها.',
    gameplay: 'استكشاف مترويدفينيا دقيق وقتال يعتمد على التوقيت.',
    editionName: 'Voidheart Edition',
    chapters: [
      {
        title: 'مفترق الطرق المنسي',
        overview: 'بداية الرحلة أسفل ديرتماوث',
        stepsText: '1. اهبط عبر البئر\n2. اشترِ الخريطة من كورنيفر',
        tipsText: '- استخدم ضربات السيف لأسفل للقفز فوق الأشواك',
        mistakesText: 'تجاهل شراء البوصلة من المتجر',
      },
    ],
  };
  assert.equal(validateNewGameInput(validInput).valid, true);

  const created = createCustomGameFromInput(validInput, 14, '100');
  assert.equal(created.isCustom, true);
  assert.equal(created.walkthrough.length, 1);
  assert.deepEqual(created.walkthrough[0].steps, [
    'اهبط عبر البئر',
    'اشترِ الخريطة من كورنيفر',
  ]);
});

test('splitNonEmptyLines strips numbered and bulleted prefixes cleanly', () => {
  assert.deepEqual(splitNonEmptyLines('1. أولاً\n- ثانياً\n\n• ثالثاً'), [
    'أولاً',
    'ثانياً',
    'ثالثاً',
  ]);
});

test('formatChaptersCount uses accurate Arabic pluralization', () => {
  assert.equal(formatChaptersCount(0), 'لا توجد مراحل');
  assert.equal(formatChaptersCount(1), 'مرحلة واحدة');
  assert.equal(formatChaptersCount(2), 'مرحلتان');
  assert.equal(formatChaptersCount(6), '6 مراحل');
  assert.equal(formatChaptersCount(12), '12 مرحلة');
});
