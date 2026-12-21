import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Compass,
  HelpCircle,
  KeyRound,
  Monitor,
  Shield,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { Game, ProgressMap } from '../types/game';
import { calculateGameProgress, formatChaptersCount } from '../utils/guideLogic';
import { GameCoverArt } from './GameCoverArt';
import { WalkthroughPanel } from './WalkthroughPanel';

type DetailTab = 'overview' | 'walkthrough' | 'secrets' | 'faq';

interface GameDetailViewProps {
  game: Game;
  progressMap: ProgressMap;
  initialTab?: DetailTab;
  onBack: () => void;
  onToggleChapter: (gameId: string, chapterId: string) => void;
  onSetAllChapters: (game: Game, completed: boolean) => void;
  onDeleteCustomGame: (gameId: string) => void;
}

export function GameDetailView({
  game,
  progressMap,
  initialTab = 'overview',
  onBack,
  onToggleChapter,
  onSetAllChapters,
  onDeleteCustomGame,
}: GameDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>(initialTab);
  const [selectedEditionId, setSelectedEditionId] = useState<string>(
    game.editions[0]?.id ?? '',
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
    setSelectedEditionId(game.editions[0]?.id ?? '');
    setOpenFaqIndex(0);
    setConfirmDelete(false);
  }, [game.id, initialTab]);

  const progress = calculateGameProgress(game, progressMap);
  const activeEdition =
    game.editions.find((ed) => ed.id === selectedEditionId) ?? game.editions[0];

  const tabs: { id: DetailTab; label: string; icon: typeof Compass }[] = [
    { id: 'overview', label: 'نظرة عامة والتحكم', icon: Compass },
    {
      id: 'walkthrough',
      label: `دليل التختيم (${game.walkthrough.length})`,
      icon: BookOpen,
    },
    { id: 'secrets', label: 'الأسرار والمعدات', icon: Sparkles },
    { id: 'faq', label: 'الأسئلة الشائعة', icon: HelpCircle },
  ];

  return (
    <div className="animate-view-enter">
      {/* Full-bleed Game Hero Banner */}
      <section className="relative border-b border-[#1F2942] bg-[#0A0E1A]">
        <div className="relative h-[260px] sm:h-[360px] lg:h-[420px] w-full overflow-hidden">
          <GameCoverArt
            src={game.coverImage}
            alt={`غلاف لعبة ${game.titleAr} (${game.titleEn})`}
            titleEn={game.titleEn}
            motif={game.coverMotif}
            accentFrom={game.accentFrom}
            accentTo={game.accentTo}
            className="h-full w-full"
            priority
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F] via-[#07090F]/55 to-[#07090F]/30"
            aria-hidden="true"
          />
          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-between px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#07090F]/75 px-3.5 py-2 text-sm font-medium text-white backdrop-blur-sm hover:bg-[#0E1424] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <ArrowRight className="h-4 w-4" />
                العودة للموسوعة
              </button>

              {game.isCustom && (
                <div className="flex items-center gap-2">
                  {confirmDelete ? (
                    <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-[#1B1018]/95 px-3 py-1.5 backdrop-blur-sm">
                      <span className="text-xs text-red-200">حذف الدليل؟</span>
                      <button
                        type="button"
                        onClick={() => onDeleteCustomGame(game.id)}
                        className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-500 cursor-pointer"
                      >
                        تأكيد
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="rounded-md bg-[#1C2640] px-2.5 py-1 text-xs text-[#CBD5E1] hover:text-white cursor-pointer"
                      >
                        إلغاء
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#07090F]/75 px-3 py-2 text-xs font-medium text-[#FCA5A5] hover:bg-[#1B1018] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      حذف اللعبة
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-3 max-w-3xl pb-2">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#CBD5E1]">
                <span dir="ltr" className="font-mono text-[#A78BFA]">
                  {game.titleEn}
                </span>
                <span aria-hidden="true">·</span>
                <span>{game.developer}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{game.releaseYear}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                {game.titleAr}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#CBD5E1] max-w-2xl">
                {game.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Specs Strip */}
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 border-t border-[#1F2942]/80">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-sm">
            <div>
              <dt className="text-xs text-[#7B8AA5]">التصنيف</dt>
              <dd className="mt-1 font-semibold text-white">
                {game.categories.join(' · ')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#7B8AA5]">مستوى الصعوبة</dt>
              <dd className="mt-1 font-semibold text-white">{game.difficulty}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#7B8AA5]">المدة التقريبية</dt>
              <dd className="mt-1 font-semibold text-white tabular-nums">
                {game.estimatedHours}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#7B8AA5]">تقدم التختيم</dt>
              <dd className="mt-1 flex items-center gap-2.5">
                <span className="font-mono font-bold text-[#93C5FD] tabular-nums">
                  {progress.percentage}%
                </span>
                <span className="text-xs text-[#94A3B8] tabular-nums">
                  ({progress.completedCount} من {progress.totalCount})
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Sub-navigation Tabs */}
        <div
          role="tablist"
          aria-label="أقسام دليل اللعبة"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-[#1F2942] pb-px"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                  isSelected
                    ? 'text-white'
                    : 'text-[#94A3B8] hover:text-[#E6EBF5]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-l from-[#3B82F6] to-[#7C3AED]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Overview, Editions, Gameplay, Controls, PC Specs */}
        {activeTab === 'overview' && (
          <div className="space-y-10 animate-view-enter">
            {/* Edition Separation Switcher */}
            {game.editions.length > 0 && (
              <section className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-6 space-y-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-white">
                      إصدارات ونسخ اللعبة
                    </h2>
                    <p className="text-sm text-[#94A3B8]">
                      اختر النسخة لمعرفة الفروق الرسمية والمنصات المدعومة لكل إصدار.
                    </p>
                  </div>

                  {game.editions.length > 1 && (
                    <div className="inline-flex flex-wrap gap-1 rounded-lg bg-[#0A0E1A] p-1 border border-[#1F2942]">
                      {game.editions.map((edition) => {
                        const isSelected = edition.id === activeEdition?.id;
                        return (
                          <button
                            key={edition.id}
                            type="button"
                            onClick={() => setSelectedEditionId(edition.id)}
                            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                              isSelected
                                ? 'bg-[#2563EB] text-white'
                                : 'text-[#A9B5CC] hover:text-white'
                            }`}
                          >
                            {edition.name.split('(')[0].trim()}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {activeEdition && (
                  <div className="border-t border-[#1F2942] pt-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                      <span className="font-display text-sm font-bold text-white">
                        {activeEdition.name}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeEdition.platforms}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeEdition.releaseInfo}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#CBD5E1] max-w-3xl">
                      {activeEdition.summary}
                    </p>
                    {activeEdition.keyDifferences.length > 0 && (
                      <ul className="space-y-2 pt-1 text-sm text-[#E2E8F0]">
                        {activeEdition.keyDifferences.map((diff, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3B82F6] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{diff}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* Story & Gameplay Narrative */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-8">
                <section className="space-y-3">
                  <h2 className="font-display text-2xl font-bold text-white">
                    نبذة تعريفية وقصة اللعبة
                  </h2>
                  <p className="text-base leading-loose text-[#CBD5E1] max-w-prose">
                    {game.overview}
                  </p>
                  <p className="text-base leading-loose text-[#CBD5E1] max-w-prose">
                    {game.story}
                  </p>
                </section>

                <section className="space-y-3 border-t border-[#1F2942] pt-8">
                  <h2 className="font-display text-2xl font-bold text-white">
                    شرح أسلوب اللعب
                  </h2>
                  <p className="text-base leading-loose text-[#CBD5E1] max-w-prose">
                    {game.gameplay}
                  </p>
                </section>

                {/* Beginner & Pro Tips */}
                <section className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-[#1F2942] pt-8">
                  <div className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-5 space-y-3">
                    <h3 className="font-display text-base font-bold text-[#93C5FD]">
                      نصائح للمبتدئين
                    </h3>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {game.beginnerTips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3B82F6] shrink-0" aria-hidden="true" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#2C2344] bg-[#100D1E] p-5 space-y-3">
                    <h3 className="font-display text-base font-bold text-[#D8B4FE]">
                      نصائح للمحترفين
                    </h3>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#DDD6FE]/90">
                      {game.proTips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" aria-hidden="true" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              {/* Side Summary Rail */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-6 space-y-4">
                  <h3 className="font-display text-base font-bold text-white">
                    ابدأ التختيم الآن
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">
                    دليل مفصل من {formatChaptersCount(game.walkthrough.length)} مرتبة بالخطوات والنصائح والأخطاء التي يجب تجنبها.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('walkthrough')}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] transition-colors cursor-pointer min-h-[44px]"
                  >
                    <BookOpen className="h-4 w-4" />
                    الانتقال إلى دليل التختيم
                  </button>
                </div>

                <div className="rounded-xl border border-[#1F2942] bg-[#0A0E1A] p-6 space-y-3">
                  <h3 className="font-display text-sm font-bold text-white">
                    المنصات المتاحة
                  </h3>
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">
                    {game.platforms.join(' · ')}
                  </p>
                </div>
              </aside>
            </div>

            {/* Controls Table */}
            {game.controls.length > 0 && (
              <section className="space-y-4 border-t border-[#1F2942] pt-8">
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
                  <KeyRound className="h-5 w-5 text-[#60A5FA]" />
                  الأزرار والتحكم
                </h2>
                {/* Mobile Card Layout */}
                <div className="grid grid-cols-1 gap-3 sm:hidden">
                  {game.controls.map((ctrl, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-4 space-y-2.5"
                    >
                      <p className="text-sm font-bold text-white">{ctrl.action}</p>
                      <div className="grid grid-cols-2 gap-2.5 pt-1 border-t border-[#1F2942]/70">
                        <div className="min-w-0">
                          <span className="block text-[11px] text-[#7B8AA5] mb-1">الحاسب</span>
                          <span dir="auto" className="kbd-key inline-block max-w-full break-words leading-snug">{ctrl.pc}</span>
                        </div>
                        <div className="min-w-0">
                          <span className="block text-[11px] text-[#7B8AA5] mb-1">يد التحكم</span>
                          <span dir="auto" className="kbd-key inline-block max-w-full break-words leading-snug">{ctrl.controller}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table Layout */}
                <div className="hidden sm:block overflow-x-auto rounded-xl border border-[#1F2942] bg-[#0E1424]">
                  <table className="w-full text-right text-sm">
                    <thead className="border-b border-[#1F2942] bg-[#0A0E1A] text-xs font-semibold text-[#94A3B8]">
                      <tr>
                        <th className="px-5 py-3.5">الإجراء</th>
                        <th className="px-5 py-3.5">الحاسب (Keyboard / Mouse)</th>
                        <th className="px-5 py-3.5">يد التحكم (Controller)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1F2942]/70">
                      {game.controls.map((ctrl, idx) => (
                        <tr key={idx} className="hover:bg-[#131B30] transition-colors">
                          <td className="px-5 py-3.5 font-medium text-white">
                            {ctrl.action}
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="kbd-key">{ctrl.pc}</span>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="kbd-key">{ctrl.controller}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* PC System Requirements */}
            <section className="space-y-4 border-t border-[#1F2942] pt-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
                <Monitor className="h-5 w-5 text-[#A78BFA]" />
                المتطلبات التقنية للكمبيوتر
              </h2>
              {game.pcRequirements.note && (
                <p className="text-sm text-[#94A3B8]">{game.pcRequirements.note}</p>
              )}

              {game.pcRequirements.available &&
              game.pcRequirements.minimum &&
              game.pcRequirements.recommended ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {[
                    {
                      title: 'الحد الأدنى للتشغيل (Minimum)',
                      specs: game.pcRequirements.minimum,
                    },
                    {
                      title: 'المواصفات الموصى بها (Recommended)',
                      specs: game.pcRequirements.recommended,
                    },
                  ].map((group) => (
                    <div
                      key={group.title}
                      className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-6 space-y-4"
                    >
                      <h3 className="font-display text-base font-bold text-white">
                        {group.title}
                      </h3>
                      <dl className="divide-y divide-[#1F2942]/70 text-sm">
                        {[
                          { label: 'نظام التشغيل', value: group.specs.os },
                          { label: 'المعالج (CPU)', value: group.specs.cpu },
                          { label: 'الذاكرة (RAM)', value: group.specs.ram },
                          { label: 'كرت الشاشة (GPU)', value: group.specs.gpu },
                          { label: 'المساحة التخزينية', value: group.specs.storage },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="flex items-start justify-between gap-4 py-2.5"
                          >
                            <dt className="text-[#94A3B8] shrink-0">{row.label}</dt>
                            <dd
                              dir="ltr"
                              className="font-mono text-xs text-[#E2E8F0] text-left tabular-nums"
                            >
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-6 text-sm text-[#94A3B8]">
                  المواصفات التقنية غير متوفرة حالياً لهذا الدليل.
                </div>
              )}
            </section>
          </div>
        )}

        {/* Tab 2: Walkthrough */}
        {activeTab === 'walkthrough' && (
          <WalkthroughPanel
            game={game}
            progressMap={progressMap}
            onToggleChapter={onToggleChapter}
            onSetAllChapters={onSetAllChapters}
          />
        )}

        {/* Tab 3: Secrets & Best Gear */}
        {activeTab === 'secrets' && (
          <div className="space-y-10 animate-view-enter">
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
                <Sparkles className="h-5 w-5 text-[#A78BFA]" />
                الأسرار والأشياء المخفية
              </h2>
              {game.secrets.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {game.secrets.map((secret, idx) => (
                    <article
                      key={idx}
                      className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-6 space-y-2.5"
                    >
                      <p className="text-xs text-[#A78BFA]">{secret.location}</p>
                      <h3 className="font-display text-lg font-bold text-white">
                        {secret.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">
                        {secret.description}
                      </p>
                      {secret.editionNote && (
                        <p className="pt-1 text-xs text-[#93C5FD]">
                          خاص بإصدار: {secret.editionNote}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#94A3B8]">
                  لم تُضف أسرار مسجلة بعد لهذه اللعبة.
                </p>
              )}
            </section>

            <section className="space-y-4 border-t border-[#1F2942] pt-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
                <Shield className="h-5 w-5 text-[#60A5FA]" />
                أفضل الأسلحة والمعدات
              </h2>
              {game.bestGear.length > 0 ? (
                <>
                  {/* Mobile Gear Cards */}
                  <div className="grid grid-cols-1 gap-4 sm:hidden">
                    {game.bestGear.map((item, idx) => (
                      <article
                        key={idx}
                        className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-4 space-y-2.5"
                      >
                        <div>
                          <p className="text-xs text-[#93C5FD]">{item.category}</p>
                          <h3 className="font-display text-base font-bold text-white mt-0.5">
                            {item.name}
                          </h3>
                        </div>
                        <div className="space-y-1.5 border-t border-[#1F2942]/70 pt-2.5 text-sm leading-relaxed">
                          <p className="text-[#CBD5E1]">
                            <span className="text-[#7B8AA5] font-medium">طريقة الحصول: </span>
                            {item.howToGet}
                          </p>
                          <p className="text-[#CBD5E1]">
                            <span className="text-[#7B8AA5] font-medium">المميزات: </span>
                            {item.whyBest}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Desktop Gear Table */}
                  <div className="hidden sm:block overflow-x-auto rounded-xl border border-[#1F2942] bg-[#0E1424]">
                    <table className="w-full text-right text-sm">
                      <thead className="border-b border-[#1F2942] bg-[#0A0E1A] text-xs font-semibold text-[#94A3B8]">
                        <tr>
                          <th className="px-5 py-3.5">الاسم</th>
                          <th className="px-5 py-3.5">الفئة</th>
                          <th className="px-5 py-3.5">طريقة الحصول عليه</th>
                          <th className="px-5 py-3.5">لماذا يُعد الأفضل؟</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1F2942]/70">
                        {game.bestGear.map((item, idx) => (
                          <tr key={idx} className="align-top hover:bg-[#131B30] transition-colors">
                            <td className="px-5 py-4 font-semibold text-white whitespace-nowrap">
                              {item.name}
                            </td>
                            <td className="px-5 py-4 text-[#93C5FD] whitespace-nowrap">
                              {item.category}
                            </td>
                            <td className="px-5 py-4 text-[#CBD5E1] max-w-xs leading-relaxed">
                              {item.howToGet}
                            </td>
                            <td className="px-5 py-4 text-[#CBD5E1] max-w-sm leading-relaxed">
                              {item.whyBest}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <p className="text-sm text-[#94A3B8]">
                  لم تُضف توصيات أسلحة ومعدات بعد لهذه اللعبة.
                </p>
              )}
            </section>
          </div>
        )}

        {/* Tab 4: FAQ Accordion */}
        {activeTab === 'faq' && (
          <section className="max-w-3xl space-y-4 animate-view-enter">
            <h2 className="font-display text-2xl font-bold text-white">
              الأسئلة الشائعة
            </h2>
            {game.faqs.length > 0 ? (
              <div className="divide-y divide-[#1F2942] rounded-xl border border-[#1F2942] bg-[#0E1424]">
                {game.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right font-display text-base font-bold text-white hover:bg-[#131B30] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#60A5FA]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm leading-loose text-[#CBD5E1]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-[#94A3B8]">
                لا توجد أسئلة شائعة مضافة بعد.
              </p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
