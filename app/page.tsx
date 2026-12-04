'use client';

import { useEffect } from 'react';
import { useSearchNavigation, useScrollHide } from '@/hooks';
import { scrollToSection } from '@/utils';
import { Header } from '@/components';
import {
  ProfileSection,
  FormationsSection,
  CertificationsSection,
  ExperiencesSection,
  ProjectsSection,
  SkillsSection,
  LanguagesSection,
  ContactsSection,
  FooterSection,
} from '@/components/sections';

export default function HomePage() {
  const { navVisible } = useScrollHide();
  const { query, searchOpen, searchResults, setQuery, setSearchOpen, handleSearchSubmit, handleSearchResultClick } =
    useSearchNavigation();

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (document.getElementById(id)?.classList.contains('timeline-item')) {
      scrollToSection(id);
    }
  }, []);

  return (
    <main className="page-shell">
      <Header
        navVisible={navVisible}
        query={query}
        searchOpen={searchOpen}
        searchResults={searchResults}
        onQueryChange={setQuery}
        onSearchOpen={setSearchOpen}
        onSearchSubmit={(event) => handleSearchSubmit(event, scrollToSection)}
        onSearchResultClick={(id) => handleSearchResultClick(id, scrollToSection)}
      />

      <ProfileSection />
      <FormationsSection />
      <CertificationsSection />
      <ExperiencesSection />
      <ProjectsSection />
      <SkillsSection />
      <LanguagesSection />
      <ContactsSection />
      <FooterSection />
    </main>
  );
}

