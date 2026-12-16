import { useEffect } from 'react';
import { AnalyticsView } from './components/AnalyticsView';
import { BlueprintView } from './components/BlueprintView';
import { DashboardView } from './components/DashboardView';
import { TopNav } from './components/TopNav';
import { SocratiaHomepage } from './components/homepage/SocratiaHomepage';
import { StudyRoomView } from './components/study-room/StudyRoomView';
import { useStudyStore } from './store/useStudyStore';
import type { AppView } from './types/study';

export default function App() {
  const theme = useStudyStore((s) => s.theme);
  const activeView = useStudyStore((s) => s.activeView);
  const setActiveView = useStudyStore((s) => s.setActiveView);
  const pomodoroRunning = useStudyStore((s) => s.pomodoroRunning);
  const tickPomodoro = useStudyStore((s) => s.tickPomodoro);

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (activeView !== 'home' && theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme, activeView]);

  // Support query params (?autostart=1 or ?view=...) for deep-linking
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      setActiveView('study-room');
      return;
    }
    const viewParam = params.get('view') as AppView | null;
    if (
      viewParam === 'home' ||
      viewParam === 'dashboard' ||
      viewParam === 'study-room' ||
      viewParam === 'analytics' ||
      viewParam === 'blueprint'
    ) {
      setActiveView(viewParam);
    }
  }, [setActiveView]);

  // Global Pomodoro interval tick
  useEffect(() => {
    if (!pomodoroRunning) return;
    const id = window.setInterval(() => {
      tickPomodoro();
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomodoroRunning, tickPomodoro]);

  const handleEnterWorkspace = () => {
    setActiveView('study-room');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (activeView === 'home') {
    return <SocratiaHomepage onEnterWorkspace={handleEnterWorkspace} />;
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0F172A] dark:bg-[#0B111B] dark:text-[#E2E8F0] transition-colors duration-150">
      <TopNav />
      {activeView === 'dashboard' && <DashboardView />}
      {activeView === 'study-room' && <StudyRoomView />}
      {activeView === 'analytics' && <AnalyticsView />}
      {activeView === 'blueprint' && <BlueprintView />}
    </div>
  );
}
