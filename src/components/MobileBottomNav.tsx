import { Flame, Home, PlusCircle, Star } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: string;
  isOnGamePage: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onOpenAddGame: () => void;
}

export function MobileBottomNav({
  activeSection,
  isOnGamePage,
  onNavigateHome,
  onOpenAddGame,
}: MobileBottomNavProps) {
  const items = [
    {
      id: 'home',
      label: 'الرئيسية',
      icon: Home,
      active: !isOnGamePage && activeSection === 'home',
      onClick: () => onNavigateHome(),
    },
    {
      id: 'featured',
      label: 'الأشهر',
      icon: Star,
      active: !isOnGamePage && activeSection === 'featured',
      onClick: () => onNavigateHome('featured'),
    },
    {
      id: 'popular',
      label: 'الأكثر شعبية',
      icon: Flame,
      active: !isOnGamePage && activeSection === 'popular',
      onClick: () => onNavigateHome('popular'),
    },
    {
      id: 'add',
      label: 'إضافة لعبة',
      icon: PlusCircle,
      active: false,
      onClick: onOpenAddGame,
    },
  ];

  return (
    <nav
      aria-label="التنقل السفلي للجوال"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[#1F2942] bg-[#07090F]/95 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-4 h-[58px]">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors active:scale-95 cursor-pointer ${
                item.active
                  ? 'text-[#60A5FA]'
                  : item.id === 'add'
                    ? 'text-[#A78BFA] hover:text-white'
                    : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={item.active ? 2.4 : 1.9} />
              <span className="text-[11px] font-medium leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
