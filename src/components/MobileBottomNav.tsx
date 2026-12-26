import { Briefcase, Grid2X2, Home, Mail } from 'lucide-react';

export type NavSectionId = 'home' | 'projects' | 'expertise' | 'contact';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', icon: Grid2X2 },
  { id: 'expertise', label: 'Expertise', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#81505a]/70 bg-[#300711]/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-[60px] grid-cols-4 items-center px-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b] ${
                isActive ? 'text-[#f3d36b]' : 'text-[#e4d3cd]/75 hover:text-[#fff8ed]'
              }`}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden="true" />
              <span className="text-[11px] font-medium leading-none whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
