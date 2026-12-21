import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Info,
  Lightbulb,
} from 'lucide-react';
import type { Game } from '../types/game';
import { calculateGameProgress, formatChaptersCount } from '../utils/guideLogic';
import type { ProgressMap } from '../types/game';

interface WalkthroughPanelProps {
  game: Game;
  progressMap: ProgressMap;
  onToggleChapter: (gameId: string, chapterId: string) => void;
  onSetAllChapters: (game: Game, completed: boolean) => void;
}

export function WalkthroughPanel({
  game,
  progressMap,
  onToggleChapter,
  onSetAllChapters,
}: WalkthroughPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileListOpen, setMobileListOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setMobileListOpen(false);
  }, [game.id]);

  const chapters = game.walkthrough;
  const completedIds = new Set(progressMap[game.id] ?? []);
  const progress = calculateGameProgress(game, progressMap);

  if (chapters.length === 0) {
    return (
      <div className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-8 text-center">
        <p className="text-base text-[#A9B5CC]">
          لا توجد مراحل تختيم مضافة لهذه اللعبة بعد.
        </p>
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, chapters.length - 1);
  const currentChapter = chapters[safeIndex];
  const isCurrentDone = completedIds.has(currentChapter.id);

  const handleGoTo = (nextIdx: number) => {
    setActiveIndex(nextIdx);
    setMobileListOpen(false);
    const reader = document.getElementById('chapter-reader');
    if (reader) {
      reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Progress Overview Bar */}
      <div className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-white">
              تقدمك في تختيم {game.titleAr}
            </h2>
            <p className="text-sm text-[#94A3B8] tabular-nums">
              أكملت {progress.completedCount} من أصل {formatChaptersCount(progress.totalCount)}
              {progress.isComplete ? ' — تهانينا، لقد أنهيت جميع فصول الدليل!' : ''}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span
              className="font-mono text-2xl font-bold text-white tabular-nums"
              data-testid="walkthrough-progress-percent"
            >
              {progress.percentage}%
            </span>
            <button
              type="button"
              onClick={() => onSetAllChapters(game, !progress.isComplete)}
              className="rounded-lg border border-[#2B3859] bg-[#141C31] px-3.5 py-2 text-xs font-semibold text-[#E6EBF5] hover:bg-[#1C2640] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {progress.isComplete ? 'إعادة ضبط التقدم' : 'تحديد الكل كمكتمل'}
            </button>
          </div>
        </div>

        <div
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#141C31]"
          role="progressbar"
          aria-valuenow={progress.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="نسبة التقدم في التختيم"
        >
          <div
            className="h-full rounded-full bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] transition-all duration-300 ease-out"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>
      </div>

      {/* Main Split: Chapter Sidebar Rail + Detailed Reader */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Chapter List Rail (collapsible accordion on mobile, sticky rail on desktop) */}
        <aside
          aria-label="فصول التختيم"
          className="lg:col-span-4 lg:sticky lg:top-24 rounded-xl border border-[#1F2942] bg-[#0A0E1A] p-3 sm:p-4"
        >
          {/* Mobile Accordion Header */}
          <button
            type="button"
            aria-expanded={mobileListOpen}
            onClick={() => setMobileListOpen((prev) => !prev)}
            className="flex lg:hidden w-full items-center justify-between gap-3 rounded-lg px-2 py-2.5 text-right min-h-[44px] cursor-pointer"
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-white truncate">
                فهرس المراحل ({chapters.length}) — المرحلة {currentChapter.number}
              </p>
              <p className="text-xs text-[#93C5FD] tabular-nums mt-0.5">
                {progress.percentage}% مكتمل ({progress.completedCount} من {progress.totalCount})
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                mobileListOpen ? 'rotate-180 text-[#60A5FA]' : ''
              }`}
            />
          </button>

          {/* Desktop Static Header */}
          <div className="hidden lg:block mb-3 space-y-2.5 px-2">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">
                فهرس المراحل ({chapters.length})
              </h3>
              <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
                {progress.percentage}% · {progress.completedCount}/{progress.totalCount}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141C31]">
              <div
                className="h-full rounded-full bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] transition-all duration-300"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
          </div>

          <ol
            className={`space-y-1 overflow-y-auto pl-1 ${
              mobileListOpen
                ? 'mt-2 max-h-[55vh] border-t border-[#1F2942] pt-2 block'
                : 'hidden lg:block lg:max-h-[70vh]'
            }`}
          >
            {chapters.map((chapter, index) => {
              const isActive = index === safeIndex;
              const isDone = completedIds.has(chapter.id);
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => handleGoTo(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full flex items-start gap-3 rounded-lg px-3 py-3 lg:py-2.5 text-right transition-colors duration-150 cursor-pointer min-h-[44px] ${
                      isActive
                        ? 'bg-[#172342] text-white'
                        : 'text-[#A9B5CC] hover:bg-[#11192E] hover:text-white'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" />
                      ) : (
                        <Circle
                          className={`h-4 w-4 ${
                            isActive ? 'text-[#A78BFA]' : 'text-[#475569]'
                          }`}
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1 text-sm leading-snug">
                      <span className="font-mono text-xs text-[#7B8AA5] tabular-nums ml-1.5">
                        {String(chapter.number).padStart(2, '0')}.
                      </span>
                      <span className={isActive ? 'font-semibold' : 'font-medium'}>
                        {chapter.title}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        {/* Active Chapter Detailed Reader */}
        <article
          id="chapter-reader"
          className="lg:col-span-8 rounded-xl border border-[#1F2942] bg-[#0E1424] p-6 sm:p-8 scroll-mt-24 space-y-8 animate-view-enter"
          key={currentChapter.id}
        >
          {/* Chapter Header */}
          <div className="border-b border-[#1F2942] pb-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
              <span className="font-mono text-[#A78BFA] tabular-nums">
                المرحلة {currentChapter.number} من {chapters.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {currentChapter.estimatedTime}
              </span>
              {isCurrentDone && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#60A5FA] font-medium">مكتملة</span>
                </>
              )}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {currentChapter.title}
              </h2>

              <button
                type="button"
                onClick={() => onToggleChapter(game.id, currentChapter.id)}
                aria-pressed={isCurrentDone}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                  isCurrentDone
                    ? 'bg-[#172342] text-[#60A5FA] border border-[#3B82F6]/50 hover:bg-[#1E2E56]'
                    : 'bg-[#2563EB] text-white hover:bg-[#3B82F6]'
                }`}
              >
                <Check className="h-4 w-4" />
                {isCurrentDone ? 'مكتملة — إلغاء العلامة' : 'تحديد كمكتملة'}
              </button>
            </div>

            <p className="text-base leading-loose text-[#CBD5E1] max-w-prose">
              {currentChapter.overview}
            </p>
          </div>

          {/* Edition Specific Callout */}
          {currentChapter.editionNote && (
            <div className="rounded-lg border border-[#3B82F6]/30 bg-[#101B36] p-4 flex items-start gap-3">
              <Info className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#93C5FD]">
                  ملاحظة خاصة بالإصدارات
                </p>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  {currentChapter.editionNote}
                </p>
              </div>
            </div>
          )}

          {/* Ordered Step-by-Step Instructions */}
          <section className="space-y-4">
            <h3 className="font-display text-lg font-bold text-white">
              الخطوات المرتبة
            </h3>
            <ol className="space-y-3.5">
              {currentChapter.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 border-b border-[#1F2942]/70 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#172342] font-mono text-xs font-semibold text-[#93C5FD] tabular-nums">
                    {idx + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#E2E8F0] pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Tips & Mistakes Split */}
          {(currentChapter.tips.length > 0 ||
            currentChapter.mistakesToAvoid.length > 0) && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-[#1F2942] pt-6">
              {currentChapter.tips.length > 0 && (
                <section className="rounded-lg border border-[#1F2942] bg-[#0A0E1A] p-5 space-y-3">
                  <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[#93C5FD]">
                    <Lightbulb className="h-4 w-4 text-[#60A5FA]" />
                    نصائح مهمة
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {currentChapter.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3B82F6] shrink-0" aria-hidden="true" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {currentChapter.mistakesToAvoid.length > 0 && (
                <section className="rounded-lg border border-[#3B2645] bg-[#130D1E] p-5 space-y-3">
                  <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[#D8B4FE]">
                    <AlertTriangle className="h-4 w-4 text-[#A78BFA]" />
                    أخطاء يجب تجنبها
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#DDD6FE]/90">
                    {currentChapter.mistakesToAvoid.map((mistake, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" aria-hidden="true" />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* Chapter Navigation Footer */}
          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:justify-between border-t border-[#1F2942] pt-6">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => handleGoTo(safeIndex - 1)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2B3859] bg-[#141C31] px-4 py-3 text-sm font-medium text-[#E6EBF5] hover:bg-[#1C2640] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer min-h-[48px]"
            >
              <ArrowRight className="h-4 w-4 shrink-0" />
              السابقة
            </button>

            <button
              type="button"
              disabled={safeIndex === chapters.length - 1}
              onClick={() => handleGoTo(safeIndex + 1)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer min-h-[48px]"
            >
              التالية
              <ArrowLeft className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
