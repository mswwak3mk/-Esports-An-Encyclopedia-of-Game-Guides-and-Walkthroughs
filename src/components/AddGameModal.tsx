import { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { GAME_CATEGORIES } from '../data/games';
import type {
  DifficultyLevel,
  GameCategory,
  NewGameChapterInput,
  NewGameInput,
} from '../types/game';
import { validateNewGameInput } from '../utils/guideLogic';

interface AddGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitGame: (input: NewGameInput) => void;
}

const EMPTY_CHAPTER: NewGameChapterInput = {
  title: '',
  overview: '',
  stepsText: '',
  tipsText: '',
  mistakesText: '',
};

const INITIAL_FORM: NewGameInput = {
  titleAr: '',
  titleEn: '',
  developer: '',
  releaseYear: '2026',
  category: 'المغامرات',
  platformsText: 'PC, PS5',
  difficulty: 'متوسط',
  estimatedHours: '15–25 ساعة',
  tagline: '',
  story: '',
  gameplay: '',
  editionName: '',
  chapters: [{ ...EMPTY_CHAPTER }],
};

export function AddGameModal({
  isOpen,
  onClose,
  onSubmitGame,
}: AddGameModalProps) {
  const [form, setForm] = useState<NewGameInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      setForm({
        ...INITIAL_FORM,
        chapters: [{ ...EMPTY_CHAPTER }],
      });
      setErrors({});
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateChapter = (
    idx: number,
    patch: Partial<NewGameChapterInput>,
  ) => {
    setForm((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, i) =>
        i === idx ? { ...ch, ...patch } : ch,
      ),
    }));
  };

  const addChapterRow = () => {
    setForm((prev) => ({
      ...prev,
      chapters: [...prev.chapters, { ...EMPTY_CHAPTER }],
    }));
  };

  const removeChapterRow = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      chapters:
        prev.chapters.length > 1
          ? prev.chapters.filter((_, i) => i !== idx)
          : prev.chapters,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateNewGameInput(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    onSubmitGame(form);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-game-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92dvh] sm:max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border border-[#2B3859] bg-[#0A0E1A] shadow-2xl animate-view-enter">
        {/* Mobile drag handle indicator */}
        <div
          className="sm:hidden mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-[#2B3859]"
          aria-hidden="true"
        />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#1F2942] px-5 sm:px-6 py-3.5 sm:py-4">
          <h2
            id="add-game-modal-title"
            className="font-display text-lg sm:text-xl font-extrabold text-white"
          >
            إضافة لعبة جديدة إلى الموسوعة
          </h2>
          <button
            type="button"
            aria-label="إغلاق نافذة إضافة لعبة"
            onClick={onClose}
            className="rounded-lg p-2.5 text-[#94A3B8] hover:bg-[#141C31] hover:text-white cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form
          id="add-game-form"
          onSubmit={handleSubmit}
          noValidate
          className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ag-title-ar"
                className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
              >
                اسم اللعبة بالعربية *
              </label>
              <input
                id="ag-title-ar"
                type="text"
                value={form.titleAr}
                onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
                placeholder="مثال: هولو نايت"
                className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
              />
              {errors.titleAr && (
                <p className="mt-1 text-xs text-red-400">{errors.titleAr}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="ag-title-en"
                className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
              >
                اسم اللعبة بالإنجليزية *
              </label>
              <input
                id="ag-title-en"
                dir="ltr"
                type="text"
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                placeholder="Hollow Knight"
                className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
              />
              {errors.titleEn && (
                <p className="mt-1 text-xs text-red-400">{errors.titleEn}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="ag-category"
                className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
              >
                التصنيف
              </label>
              <select
                id="ag-category"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as GameCategory })
                }
                className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
              >
                {GAME_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="ag-difficulty"
                className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
              >
                مستوى الصعوبة
              </label>
              <select
                id="ag-difficulty"
                value={form.difficulty}
                onChange={(e) =>
                  setForm({
                    ...form,
                    difficulty: e.target.value as DifficultyLevel,
                  })
                }
                className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
              >
                <option value="سهل">سهل</option>
                <option value="متوسط">متوسط</option>
                <option value="صعب">صعب</option>
                <option value="شديد الصعوبة">شديد الصعوبة</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="ag-hours"
                className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
              >
                المدة التقريبية *
              </label>
              <input
                id="ag-hours"
                type="text"
                value={form.estimatedHours}
                onChange={(e) =>
                  setForm({ ...form, estimatedHours: e.target.value })
                }
                placeholder="25–40 ساعة"
                className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
              />
              {errors.estimatedHours && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.estimatedHours}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ag-platforms"
                className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
              >
                المنصات (مفصولة بفاصلة) *
              </label>
              <input
                id="ag-platforms"
                dir="ltr"
                type="text"
                value={form.platformsText}
                onChange={(e) =>
                  setForm({ ...form, platformsText: e.target.value })
                }
                placeholder="PC, PS5, Switch"
                className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
              />
              {errors.platformsText && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.platformsText}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="ag-developer"
                className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
              >
                الاستوديو المطور
              </label>
              <input
                id="ag-developer"
                type="text"
                value={form.developer}
                onChange={(e) =>
                  setForm({ ...form, developer: e.target.value })
                }
                placeholder="Team Cherry"
                className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="ag-story"
              className="block text-xs font-semibold text-[#CBD5E1] mb-1.5"
            >
              نبذة تعريفية وقصة اللعبة *
            </label>
            <textarea
              id="ag-story"
              rows={3}
              value={form.story}
              onChange={(e) => setForm({ ...form, story: e.target.value })}
              placeholder="اكتب نبذة واضحة عن عالم اللعبة وقصتها الأساسية..."
              className="w-full rounded-lg border border-[#2B3859] bg-[#0E1424] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
            />
            {errors.story && (
              <p className="mt-1 text-xs text-red-400">{errors.story}</p>
            )}
          </div>

          {/* Walkthrough Chapters Builder */}
          <div className="space-y-4 border-t border-[#1F2942] pt-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-white">
                مراحل التختيم (Walkthrough) *
              </h3>
              <button
                type="button"
                onClick={addChapterRow}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2B3859] bg-[#141C31] px-3 py-1.5 text-xs font-semibold text-[#93C5FD] hover:bg-[#1C2640] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                إضافة مرحلة أخرى
              </button>
            </div>

            {errors.chapters && (
              <p className="text-xs text-red-400">{errors.chapters}</p>
            )}

            <div className="space-y-4">
              {form.chapters.map((chapter, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#1F2942] bg-[#0E1424] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#A78BFA] tabular-nums">
                      المرحلة {idx + 1}
                    </span>
                    {form.chapters.length > 1 && (
                      <button
                        type="button"
                        aria-label={`حذف المرحلة ${idx + 1}`}
                        onClick={() => removeChapterRow(idx)}
                        className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        حذف
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    aria-label={`عنوان المرحلة ${idx + 1}`}
                    value={chapter.title}
                    onChange={(e) =>
                      updateChapter(idx, { title: e.target.value })
                    }
                    placeholder="عنوان المرحلة (مثال: بداية الرحلة واستكشاف المنطقة الأولى)"
                    className="w-full rounded-lg border border-[#2B3859] bg-[#0A0E1A] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
                  />

                  <textarea
                    rows={3}
                    aria-label={`خطوات المرحلة ${idx + 1}`}
                    value={chapter.stepsText}
                    onChange={(e) =>
                      updateChapter(idx, { stepsText: e.target.value })
                    }
                    placeholder="اكتب كل خطوة في سطر مستقل..."
                    className="w-full rounded-lg border border-[#2B3859] bg-[#0A0E1A] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <textarea
                      rows={2}
                      aria-label={`نصائح المرحلة ${idx + 1}`}
                      value={chapter.tipsText}
                      onChange={(e) =>
                        updateChapter(idx, { tipsText: e.target.value })
                      }
                      placeholder="نصائح مهمة (اختياري — سطر لكل نصيحة)"
                      className="w-full rounded-lg border border-[#2B3859] bg-[#0A0E1A] px-3.5 py-2 text-xs text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      aria-label={`أخطاء المرحلة ${idx + 1}`}
                      value={chapter.mistakesText}
                      onChange={(e) =>
                        updateChapter(idx, { mistakesText: e.target.value })
                      }
                      placeholder="أخطاء يجب تجنبها (اختياري)"
                      className="w-full rounded-lg border border-[#2B3859] bg-[#0A0E1A] px-3.5 py-2 text-xs text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Modal Footer */}
        <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-3 border-t border-[#1F2942] bg-[#07090F] px-5 sm:px-6 py-3.5 sm:py-4 pb-safe">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#2B3859] bg-[#141C31] px-4 py-3 sm:py-2.5 text-sm font-medium text-[#E6EBF5] hover:bg-[#1C2640] cursor-pointer min-h-[46px] sm:min-h-[42px]"
          >
            إلغاء
          </button>
          <button
            type="submit"
            form="add-game-form"
            className="rounded-lg bg-[#2563EB] px-5 py-3 sm:py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6] cursor-pointer min-h-[46px] sm:min-h-[42px]"
          >
            حفظ اللعبة
          </button>
        </div>
      </div>
    </div>
  );
}
