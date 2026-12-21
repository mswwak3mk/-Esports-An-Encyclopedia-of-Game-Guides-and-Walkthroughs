import { ArrowLeft, Search, X } from 'lucide-react';
import { GAME_CATEGORIES, HERO_BANNER_IMAGE } from '../data/games';
import type { Game, ProgressMap } from '../types/game';
import {
  ALL_CATEGORIES_LABEL,
  calculateGameProgress,
  computeOverallEncyclopediaStats,
  filterGames,
  formatChaptersCount,
} from '../utils/guideLogic';
import { GameCoverArt } from './GameCoverArt';

interface HomeViewProps {
  games: Game[];
  progressMap: ProgressMap;
  searchQuery: string;
  selectedCategory: string;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: string) => void;
  onSelectGame: (gameId: string, openWalkthrough?: boolean) => void;
  onOpenAddGame: () => void;
}

export function HomeView({
  games,
  progressMap,
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  onSelectGame,
  onOpenAddGame,
}: HomeViewProps) {
  const isFiltering =
    searchQuery.trim().length > 0 || selectedCategory !== ALL_CATEGORIES_LABEL;
  const filteredGames = filterGames(games, searchQuery, selectedCategory);
  const featuredGames = games.filter((g) => g.isFeatured);
  const popularGames = [...games].sort(
    (a, b) => a.popularityRank - b.popularityRank,
  );
  const stats = computeOverallEncyclopediaStats(games, progressMap);

  const categories = [ALL_CATEGORIES_LABEL, ...GAME_CATEGORIES];

  return (
    <div className="animate-view-enter">
      {/* Welcoming Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#1F2942] bg-[#0A0E1A]">
        <img
          src={HERO_BANNER_IMAGE}
          alt="ساحة الرياضات الإلكترونية وموسوعة شروحات الألعاب"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F] via-[#07090F]/72 to-[#07090F]/55"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-medium text-[#A78BFA]">
              الموسوعة العربية لشروحات وتختيم ألعاب الفيديو
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.2] text-white">
              تعلّم أي لعبة وأتقن تختيمها خطوة بخطوة
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-2xl">
              مرحباً بك في <strong className="text-white font-semibold">الرياضات الإلكترونية</strong> — دليلك المرجعي المفصّل لقصة الألعاب، أسلوب التحكم، نصائح المبتدئين والمحترفين، وأدلة التختيم الكاملة مع تتبع تقدمك في كل فصل.
            </p>

            {/* Primary Search Bar */}
            <div className="pt-2">
              <label htmlFor="game-search-input" className="sr-only">
                ابحث عن لعبة
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center max-w-2xl">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#7B8AA5]"
                    aria-hidden="true"
                  />
                  <input
                    id="game-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="ابحث عن لعبة..."
                    className="w-full rounded-xl border border-[#2B3859] bg-[#0B1120]/92 py-3.5 pr-12 pl-10 text-base text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="مسح البحث"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#94A3B8] hover:text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectGame('minecraft', true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#2563EB] to-[#6D28D9] px-5 py-3.5 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-92 whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
                >
                  دليل ماين كرافت الكامل
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quiet Operational Stats Ribbon below hero */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[#1F2942]/80 pt-6 sm:grid-cols-4 max-w-4xl">
            <div>
              <dt className="text-xs text-[#94A3B8]">الألعاب المغطاة</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
                {stats.totalGames}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#94A3B8]">مراحل التختيم</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
                {stats.totalChapters}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#94A3B8]">المراحل المكتملة</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-[#93C5FD] tabular-nums">
                {stats.completedChapters}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#94A3B8]">إنجازك الإجمالي</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-[#A78BFA] tabular-nums">
                {stats.overallPercentage}%
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        {/* Category Filters */}
        <section id="categories" className="scroll-mt-24 space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                تصفح حسب التصنيف
              </h2>
              <p className="text-sm text-[#94A3B8]">
                اختر نوع الألعاب المفضل لديك لتصفية الموسوعة فوراً.
              </p>
            </div>
            {isFiltering && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onCategoryChange(ALL_CATEGORIES_LABEL);
                }}
                className="text-sm font-medium text-[#93C5FD] hover:text-white underline-offset-4 hover:underline self-start sm:self-auto cursor-pointer"
              >
                عرض جميع الألعاب ({games.length})
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="تصنيفات الألعاب"
            className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onCategoryChange(cat)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'border border-[#1F2942] bg-[#0E1424] text-[#A9B5CC] hover:border-[#334266] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Filtered Results View */}
        {isFiltering ? (
          <section aria-live="polite" className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#1F2942] pb-3">
              <h2 className="font-display text-2xl font-bold text-white">
                نتائج البحث والتصفية
              </h2>
              <span className="text-sm text-[#94A3B8] tabular-nums">
                {filteredGames.length} لعبة
              </span>
            </div>

            {filteredGames.length === 0 ? (
              <div className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-10 text-center space-y-4">
                <p className="font-display text-lg font-bold text-white">
                  لم نجد لعبة مطابقة لبحثك
                </p>
                <p className="text-sm text-[#94A3B8]">
                  جرّب كلمة بحث أخرى، أو أضف هذه اللعبة بنفسك إلى الموسوعة.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      onCategoryChange(ALL_CATEGORIES_LABEL);
                    }}
                    className="rounded-lg border border-[#2B3859] bg-[#141C31] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1C2640] cursor-pointer"
                  >
                    مسح البحث والتصنيف
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAddGame}
                    className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6] cursor-pointer"
                  >
                    إضافة لعبة جديدة
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGames.map((game) => {
                  const prog = calculateGameProgress(game, progressMap);
                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => onSelectGame(game.id)}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#1F2942] bg-[#0E1424] text-right transition-colors duration-200 hover:border-[#3B82F6]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                    >
                      <GameCoverArt
                        src={game.coverImage}
                        alt={`غلاف ${game.titleAr}`}
                        titleEn={game.titleEn}
                        motif={game.coverMotif}
                        accentFrom={game.accentFrom}
                        accentTo={game.accentTo}
                        className="aspect-[16/9] w-full"
                      />
                      <div className="flex flex-1 flex-col p-5 space-y-2.5">
                        <p className="text-xs text-[#94A3B8]">
                          <span>{game.categories[0]}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{game.difficulty}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="tabular-nums">{formatChaptersCount(game.walkthrough.length)}</span>
                        </p>
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-[#93C5FD] transition-colors">
                          {game.titleAr}
                        </h3>
                        <p dir="ltr" className="font-mono text-xs text-[#7B8AA5] text-right">
                          {game.titleEn}
                        </p>
                        <p className="text-sm leading-relaxed text-[#A9B5CC] line-clamp-2 pt-1">
                          {game.tagline}
                        </p>
                        <div className="mt-auto pt-4">
                          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-1.5 tabular-nums">
                            <span>التقدم في التختيم</span>
                            <span className="text-[#93C5FD] font-semibold">{prog.percentage}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141C31]">
                            <div
                              className="h-full rounded-full bg-gradient-to-l from-[#3B82F6] to-[#7C3AED]"
                              style={{ width: `${prog.percentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Featured Games Section */}
            <section id="featured" className="scroll-mt-24 space-y-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between border-b border-[#1F2942] pb-4">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    أشهر الألعاب
                  </h2>
                  <p className="text-sm text-[#94A3B8] mt-1">
                    أضخم أدلة التختيم المفصّلة في الموسوعة — ابدأ من أي فصل وتتبع إنجازك.
                  </p>
                </div>
                <span className="text-xs text-[#7B8AA5] tabular-nums">
                  {featuredGames.length} أدلة رئيسية
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredGames.map((game) => {
                  const prog = calculateGameProgress(game, progressMap);
                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => onSelectGame(game.id)}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#1F2942] bg-[#0E1424] text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/65 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                    >
                      <GameCoverArt
                        src={game.coverImage}
                        alt={`غلاف ${game.titleAr}`}
                        titleEn={game.titleEn}
                        motif={game.coverMotif}
                        accentFrom={game.accentFrom}
                        accentTo={game.accentTo}
                        className="aspect-[16/9] w-full"
                      />
                      <div className="flex flex-1 flex-col p-5 space-y-2.5">
                        <p className="text-xs text-[#94A3B8]">
                          <span>{game.categories[0]}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{game.difficulty}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="tabular-nums">{formatChaptersCount(game.walkthrough.length)}</span>
                        </p>

                        <h3 className="font-display text-xl font-bold text-white group-hover:text-[#93C5FD] transition-colors">
                          {game.titleAr}
                        </h3>

                        <p dir="ltr" className="font-mono text-xs text-[#7B8AA5] text-right">
                          {game.titleEn}
                        </p>

                        <p className="text-sm leading-relaxed text-[#A9B5CC] line-clamp-2 pt-1">
                          {game.tagline}
                        </p>

                        <div className="mt-auto pt-4 space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-[#94A3B8] tabular-nums">
                            <span>
                              {prog.completedCount} من {prog.totalCount} مرحلة مكتملة
                            </span>
                            <span className="font-mono font-semibold text-[#93C5FD]">
                              {prog.percentage}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141C31]">
                            <div
                              className="h-full rounded-full bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] transition-all duration-300"
                              style={{ width: `${prog.percentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Most Popular Ranked Editorial List */}
            <section id="popular" className="scroll-mt-24 space-y-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between border-b border-[#1F2942] pb-4">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    الألعاب الأكثر شعبية
                  </h2>
                  <p className="text-sm text-[#94A3B8] mt-1">
                    الدليل الكامل لجميع الألعاب المتوفرة في الموسوعة مرتّبة حسب الأكثر بحثاً وإقبالاً.
                  </p>
                </div>
                <span className="text-xs text-[#7B8AA5] tabular-nums">
                  {popularGames.length} لعبة
                </span>
              </div>

              <div className="divide-y divide-[#1F2942] rounded-xl border border-[#1F2942] bg-[#0A0E1A] overflow-hidden">
                {popularGames.map((game, index) => {
                  const prog = calculateGameProgress(game, progressMap);
                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => onSelectGame(game.id)}
                      className="group w-full flex flex-col gap-4 p-4 sm:p-5 sm:flex-row sm:items-center sm:justify-between text-right hover:bg-[#11192E] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B82F6]"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="w-7 text-center font-mono text-sm font-semibold text-[#64748B] group-hover:text-[#A78BFA] tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <div className="hidden sm:block w-24 shrink-0 overflow-hidden rounded-lg border border-[#1F2942]">
                          <GameCoverArt
                            src={game.coverImage}
                            alt={`صورة مصغرة ${game.titleAr}`}
                            titleEn={game.titleEn}
                            motif={game.coverMotif}
                            accentFrom={game.accentFrom}
                            accentTo={game.accentTo}
                            className="aspect-[16/9] w-full"
                          />
                        </div>

                        <div className="min-w-0 space-y-1">
                          <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-[#93C5FD] transition-colors truncate">
                            {game.titleAr}
                            {game.isCustom && (
                              <span className="mr-2 inline-block font-sans text-xs font-medium text-[#A78BFA]">
                                (مضافة)
                              </span>
                            )}
                          </h3>
                          <p className="text-xs text-[#94A3B8] truncate">
                            <span dir="ltr" className="font-mono text-[#7B8AA5]">
                              {game.titleEn}
                            </span>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span>{game.categories[0]}</span>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span>{game.difficulty}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6 pr-11 sm:pr-0 shrink-0">
                        <div className="text-xs text-[#94A3B8] tabular-nums sm:text-left">
                          <p className="text-[#E2E8F0] font-medium">
                            {formatChaptersCount(game.walkthrough.length)}
                          </p>
                          <p>{game.estimatedHours}</p>
                        </div>

                        <div className="w-20 sm:w-24">
                          <div className="flex items-center justify-between text-[11px] text-[#93C5FD] font-mono tabular-nums mb-1">
                            <span>الإنجاز</span>
                            <span>{prog.percentage}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141C31]">
                            <div
                              className="h-full rounded-full bg-gradient-to-l from-[#3B82F6] to-[#7C3AED]"
                              style={{ width: `${prog.percentage}%` }}
                            />
                          </div>
                        </div>

                        <ArrowLeft className="h-4 w-4 text-[#64748B] group-hover:text-white group-hover:-translate-x-1 transition-all shrink-0" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
