import { Home, Package, ShoppingBag, User } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types/store';

export type MobileTabKey = 'home' | 'bag' | 'track' | 'profile';

interface MobileBottomNavProps {
  activeTab: MobileTabKey;
  bagCount: number;
  language: Language;
  onSelectTab: (tab: MobileTabKey) => void;
}

export function MobileBottomNav({
  activeTab,
  bagCount,
  language,
  onSelectTab,
}: MobileBottomNavProps) {
  const t = TRANSLATIONS[language];
  const tabs: {
    key: MobileTabKey;
    label: string;
    icon: typeof Home;
    badge?: number;
  }[] = [
    { key: 'home', label: t.mobileHome, icon: Home },
    { key: 'bag', label: t.mobileBag, icon: ShoppingBag, badge: bagCount },
    { key: 'track', label: t.mobileTrack, icon: Package },
    { key: 'profile', label: t.mobileProfile, icon: User },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E5E2] bg-white/95 backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid h-14 max-w-md grid-cols-4 items-center px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectTab(tab.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex h-12 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-[#1B365D]'
                  : 'text-[#52524E] hover:text-[#141413]'
              }`}
            >
              <span className="relative inline-flex items-center justify-center">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1B365D] px-1 text-[10px] font-semibold text-white tabular-nums">
                    {tab.badge}
                  </span>
                )}
              </span>
              <span className="whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
