interface FooterProps {
  totalGames: number;
  totalCompletedChapters: number;
  onNavigateHome: (sectionId?: string) => void;
  onResetAllProgress: () => void;
}

export function Footer({
  totalGames,
  totalCompletedChapters,
  onNavigateHome,
  onResetAllProgress,
}: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#1F2942] bg-[#0A0E1A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-2.5">
            <p className="font-display text-lg font-extrabold text-white">
              الرياضات الإلكترونية
            </p>
            <p className="text-sm leading-relaxed text-[#94A3B8]">
              موسوعة ألعاب عربية متكاملة مخصصة لشرح أساسيات اللعب وتقديم أدلة تختيم دقيقة خطوة بخطوة مع فصل واضح بين الإصدارات والمنصات.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-sm text-[#A9B5CC]">
            <div className="space-y-2.5">
              <p className="font-display font-semibold text-white">الأقسام</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('featured')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    أشهر الألعاب
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('popular')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    الأكثر شعبية
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('categories')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    التصنيفات
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-display font-semibold text-white">ملخص مكتبتك</p>
              <p className="text-sm text-[#94A3B8] tabular-nums">
                {totalGames} لعبة · {totalCompletedChapters} مرحلة مكتملة
              </p>
              {totalCompletedChapters > 0 && (
                <button
                  type="button"
                  onClick={onResetAllProgress}
                  className="text-xs font-medium text-[#A78BFA] hover:text-white underline-offset-4 hover:underline transition-colors cursor-pointer"
                >
                  إعادة تعيين جميع علامات التختيم
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#1F2942] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#7B8AA5]">
          <p>© {new Date().getFullYear()} الرياضات الإلكترونية — جميع الحقوق محفوظة.</p>
          <p>يتم حفظ تقدمك والألعاب المضافة محلياً على جهازك تلقائياً.</p>
        </div>
      </div>
    </footer>
  );
}
