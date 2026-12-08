import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

export type BlueprintTab =
  | 'references'
  | 'top-five'
  | 'design-system'
  | 'wireframes'
  | 'engineering';

export type ActiveSection =
  | 'overview'
  | 'directory'
  | 'top10'
  | 'scoring'
  | 'recommendation';

interface TopBarProps {
  activeTab: BlueprintTab;
  onSelectTab: (tab: BlueprintTab) => void;
  onExportBlueprint: () => void;
}

const NAV_ITEMS: { id: BlueprintTab; label: string }[] = [
  { id: 'references', label: 'References' },
  { id: 'top-five', label: 'Top 5 & Pick' },
  { id: 'design-system', label: 'Design System' },
  { id: 'wireframes', label: 'Wireframes' },
  { id: 'engineering', label: 'Engineering' },
];

export function TopBar({ activeTab, onSelectTab, onExportBlueprint }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: BlueprintTab) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E1D8] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-3 sm:px-6 md:gap-8">
        {/* Left Zone: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('references')}
          className="flex min-w-0 shrink-0 items-baseline gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
        >
          <span className="font-serif text-[19px] font-medium tracking-[-0.02em] text-[#1C1917] sm:text-[21px]">
            Sanmati Blueprint
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E] lg:inline">
            Phase 02 · Hubballi
          </span>
        </button>

        {/* Center Zone: 5 Single-Line Navigation Links */}
        <nav aria-label="Blueprint sections" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                  isActive ? 'text-[#14532D]' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#14532D]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Zone: Single Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onExportBlueprint}
            className="inline-flex h-9 items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#14532D] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#0F3F22] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 sm:px-4"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export Blueprint</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E6E1D8] bg-white text-[#1C1917] md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile blueprint sections"
          className="border-t border-[#E6E1D8] bg-[#FBF9F5] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#E6E1D8]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex h-11 items-center justify-between text-left text-[15px] font-medium ${
                    isActive ? 'text-[#14532D]' : 'text-[#1C1917]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
