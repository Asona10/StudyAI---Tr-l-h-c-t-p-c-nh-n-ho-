import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useStudyStore } from '../store/useStudyStore';
import type { AppView } from '../types/study';

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'dashboard', label: 'Tổng quan' },
  { id: 'study-room', label: 'Phòng học AI' },
  { id: 'analytics', label: 'Phân tích' },
  { id: 'blueprint', label: 'Kiến trúc' },
];

export function TopNav() {
  const activeView = useStudyStore((s) => s.activeView);
  const setActiveView = useStudyStore((s) => s.setActiveView);
  const focusMode = useStudyStore((s) => s.focusMode);
  const setFocusMode = useStudyStore((s) => s.setFocusMode);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (focusMode) {
    return null;
  }

  const handleEnterFocus = () => {
    setActiveView('study-room');
    setFocusMode(true);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F7F8FA]/90 dark:bg-[#0B111B]/90 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => setActiveView('home')}
          className="font-display text-xl font-bold tracking-tight text-[#1E3A5F] dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3D6B59] rounded cursor-pointer"
        >
          Socratia
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`py-1.5 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#3D6B59] text-[#0F172A] dark:border-[#6BA38E] dark:text-white font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleEnterFocus}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#1E3A5F] text-white hover:bg-[#162C49] dark:bg-[#3D6B59] dark:hover:bg-[#315849] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Focus Mode
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-slate-100 dark:bg-slate-800 text-[#1E3A5F] dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleEnterFocus}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#1E3A5F] text-white dark:bg-[#3D6B59]"
          >
            Focus Mode
          </button>
        </div>
      )}
    </header>
  );
}
