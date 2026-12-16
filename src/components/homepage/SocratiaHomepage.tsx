import { useState } from 'react';
import { HOMEPAGE_COPY, type HomepageLocale } from '../../i18n/homepage';
import { AISection } from './AISection';
import { FinalCTA } from './FinalCTA';
import { Footer } from './Footer';
import { HeroSection } from './HeroSection';
import { LearningProcessSection } from './LearningProcessSection';
import { MethodologySection } from './MethodologySection';
import { Navbar } from './Navbar';
import { NotebookRepositorySection } from './NotebookRepositorySection';
import { PhilosophySection } from './PhilosophySection';

interface SocratiaHomepageProps {
  onEnterWorkspace: () => void;
}

export function SocratiaHomepage({ onEnterWorkspace }: SocratiaHomepageProps) {
  const [locale, setLocale] = useState<HomepageLocale>('en');
  const copy = HOMEPAGE_COPY[locale];

  const scrollToProcess = () => {
    const el = document.getElementById('how-it-works');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#101B2A] text-white">
      <Navbar copy={copy.nav} onPrimaryAction={onEnterWorkspace} />
      <main>
        <HeroSection copy={copy.hero} onExplore={scrollToProcess} />
        <PhilosophySection copy={copy.philosophy} />
        <LearningProcessSection copy={copy.process} />
        <MethodologySection copy={copy.methodology} />
        <AISection copy={copy.roleOfAi} />
        <NotebookRepositorySection copy={copy.repository} />
        <FinalCTA copy={copy.finalCta} onEnter={onEnterWorkspace} />
      </main>
      <Footer copy={copy} locale={locale} onChangeLocale={setLocale} />
    </div>
  );
}
