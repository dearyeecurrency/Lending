/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {EducationSection} from './components/EducationSection';
import {FaqAndFooter} from './components/FaqAndFooter';
import {HeroSection} from './components/HeroSection';
import {MasterAccessSection} from './components/MasterAccessSection';
import {Navbar} from './components/Navbar';
import {ProgramsSection} from './components/ProgramsSection';
import {RoadmapSection} from './components/RoadmapSection';
import {TokenomicsSection} from './components/TokenomicsSection';
import {BOSSX_CONTENT, Language} from './content/bossxContent';

export default function App() {
  const [language, setLanguage] = useState<Language>('id');

  const content = BOSSX_CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      <Navbar nav={content.nav} />

      <main>
        <HeroSection
          hero={content.hero}
          language={language}
          onChangeLanguage={setLanguage}
        />

        <EducationSection education={content.education} />

        <MasterAccessSection masterAccess={content.masterAccess} />

        <ProgramsSection programs={content.programs} />

        <TokenomicsSection tokenomics={content.tokenomics} />

        <RoadmapSection roadmap={content.roadmap} />

        <FaqAndFooter
          faq={content.faq}
          footer={content.footer}
          nav={content.nav}
          language={language}
          onChangeLanguage={setLanguage}
        />
      </main>
    </div>
  );
}
