import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigateHome: (sectionId?: string) => void;
  onOpenAddGame: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'featured', label: 'أشهر الألعاب' },
  { id: 'popular', label: 'الأكثر شعبية' },
  { id: 'categories', label: 'التصنيفات' },
];

export function Navbar({
  activeSection,
  onNavigateHome,
  onOpenAddGame,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(id === 'home' ? undefined : id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2942] bg-[#07090F]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 h-14 md:h-auto md:py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single brand wordmark element */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md"
        >
          الرياضات الإلكترونية
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A9B5CC]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#/${link.id === 'home' ? '' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm ${
                  isActive ? 'text-white' : 'hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[15px] h-[2px] bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAddGame}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            إضافة لعبة
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#1F2942] bg-[#0E1424] p-2 text-[#E6EBF5] hover:bg-[#141C31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] min-h-[44px] min-w-[44px] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#1F2942] bg-[#0A0E1A] px-4 py-4 animate-view-enter">
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="w-full text-right rounded-lg px-3 py-3 text-sm font-medium text-[#E6EBF5] hover:bg-[#141C31] transition-colors cursor-pointer min-h-[44px]"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAddGame();
              }}
              className="mt-2 w-full rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] transition-colors cursor-pointer min-h-[44px]"
            >
              إضافة لعبة
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
