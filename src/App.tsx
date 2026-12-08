/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ClinicLanguageProvider } from './context/ClinicLanguageContext';
import { ClinicHeader } from './components/clinic/ClinicHeader';
import { ClinicFooter } from './components/clinic/ClinicFooter';
import { HomePage } from './components/clinic/HomePage';
import { ServicesPage } from './components/clinic/ServicesPage';
import { AquaTherapyPage } from './components/clinic/AquaTherapyPage';
import { AboutPage } from './components/clinic/AboutPage';
import { ResourcesPage } from './components/clinic/ResourcesPage';
import { ContactPage } from './components/clinic/ContactPage';
import { DossierPage } from './components/clinic/DossierPage';
import { MedicalCursor } from './components/clinic/MedicalCursor';
import {
  buildClinicHash,
  parseClinicHash,
  type ClinicPageId,
  type ParsedClinicRoute,
} from './utils/clinicHelpers';

export default function App() {
  const [route, setRoute] = useState<ParsedClinicRoute>(() =>
    parseClinicHash(typeof window !== 'undefined' ? window.location.hash : ''),
  );
  const [preselectedConcern, setPreselectedConcern] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseClinicHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: ClinicPageId, slug?: string) => {
    const targetHash = buildClinicHash(page, slug);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute({ page, serviceSlug: slug });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBookWithConcern = useCallback(
    (concern: string) => {
      setPreselectedConcern(concern);
      navigate('contact');
    },
    [navigate],
  );

  return (
    <ClinicLanguageProvider>
      <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
        <MedicalCursor />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#122B24] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ClinicHeader currentPage={route.page} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          {route.page === 'home' && (
            <HomePage onNavigate={navigate} onBookWithConcern={handleBookWithConcern} />
          )}
          {route.page === 'services' && (
            <ServicesPage
              selectedSlug={route.serviceSlug}
              onNavigate={navigate}
              onBookWithConcern={handleBookWithConcern}
            />
          )}
          {route.page === 'aqua-therapy' && (
            <AquaTherapyPage onNavigate={navigate} onBookWithConcern={handleBookWithConcern} />
          )}
          {route.page === 'about' && (
            <AboutPage onNavigate={navigate} onBookWithConcern={handleBookWithConcern} />
          )}
          {route.page === 'resources' && <ResourcesPage onNavigate={navigate} />}
          {route.page === 'contact' && <ContactPage preselectedConcern={preselectedConcern} />}
          {route.page === 'dossier' && <DossierPage onNavigate={navigate} />}
        </main>

        <ClinicFooter onNavigate={navigate} />
      </div>
    </ClinicLanguageProvider>
  );
}
