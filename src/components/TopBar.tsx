import { useEffect, useState } from 'react';

interface TopBarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'PROJECTS', id: 'projects' },
  { label: 'RESEARCH', id: 'research' },
  { label: 'SKILLS', id: 'skills' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'CONTACT', id: 'contact' },
] as const;

export function TopBar({ onNavigate }: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-6 py-6 sm:px-10 sm:py-8 lg:px-14">
      <div className="mx-auto flex max-w-[1680px] items-center justify-between">
        {/* Left: Minimal geometric monogram + subtle wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="group flex items-center gap-3.5 text-white focus-visible:outline-white"
          aria-label="Back to top"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <circle cx="14" cy="14" r="11" stroke="white" strokeWidth="1.2" strokeOpacity="0.88" />
            <ellipse
              cx="14"
              cy="14"
              rx="13.2"
              ry="3.8"
              transform="rotate(-14 14 14)"
              stroke="white"
              strokeWidth="1"
              strokeOpacity="0.95"
            />
            <circle cx="14" cy="14" r="4.5" fill="#050505" stroke="white" strokeWidth="0.9" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className="font-mono-hud text-[11px] font-medium tracking-[0.26em] text-white">
              RUDRAKSH
            </span>
            <span className="mt-1 font-mono-hud text-[8px] tracking-[0.3em] text-[#8A8A8A]">
              RAJPUROHIT
            </span>
          </span>
        </a>

        {/* Desktop navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex lg:gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="font-mono-hud text-[11px] tracking-[0.24em] text-[#8A8A8A] transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="font-mono-hud text-[11px] tracking-[0.24em] text-white md:hidden"
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {/* Mobile navigation overlay */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mt-5 flex flex-col gap-4 border border-white/15 bg-[#050505]/95 p-5 backdrop-blur-md md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="font-mono-hud text-xs tracking-[0.24em] text-[#8A8A8A] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
