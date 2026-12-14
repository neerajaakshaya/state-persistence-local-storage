import { useCallback, useEffect, useState } from 'react';
import { BookmarksSection } from './components/BookmarksSection';
import { CodeExamplesSection } from './components/CodeExamplesSection';
import { FaqSection } from './components/FaqSection';
import { FiltersSection } from './components/FiltersSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InspectorSection } from './components/InspectorSection';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { PlaygroundSection } from './components/PlaygroundSection';
import { SmartFormSection } from './components/SmartFormSection';
import {
  StorageBridge,
  StorageEntry,
  seedInitialDemoKeys,
} from './utils/storageBridge';

seedInitialDemoKeys();

export default function App() {
  const [syncRevision, setSyncRevision] = useState(0);
  const [localEntries, setLocalEntries] = useState<StorageEntry[]>(() =>
    StorageBridge.entries('local')
  );
  const [sessionEntries, setSessionEntries] = useState<StorageEntry[]>(() =>
    StorageBridge.entries('session')
  );
  const [usingFallback] = useState(() => StorageBridge.isUsingFallback());
  const [crossTabNotice, setCrossTabNotice] = useState<string | null>(null);

  const syncAllViews = useCallback(() => {
    setLocalEntries(StorageBridge.entries('local'));
    setSessionEntries(StorageBridge.entries('session'));
    setSyncRevision((r) => r + 1);
  }, []);

  useEffect(() => {
    const handleStorageEvent = (e: StorageEvent) => {
      syncAllViews();
      if (e.key) {
        setCrossTabNotice(`Cross-tab update detected for key "${e.key}".`);
      } else {
        setCrossTabNotice('Cross-tab storage clear event detected.');
      }
    };

    window.addEventListener('storage', handleStorageEvent);
    return () => window.removeEventListener('storage', handleStorageEvent);
  }, [syncAllViews]);

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Navbar usingFallback={usingFallback} />

      <main className="flex-1">
        <HeroSection
          localCount={localEntries.length}
          sessionCount={sessionEntries.length}
        />
        <OverviewSection />
        <PlaygroundSection
          localEntries={localEntries}
          sessionEntries={sessionEntries}
          onStorageChange={syncAllViews}
        />
        <FiltersSection syncRevision={syncRevision} onStorageChange={syncAllViews} />
        <BookmarksSection syncRevision={syncRevision} onStorageChange={syncAllViews} />
        <SmartFormSection
          syncRevision={syncRevision}
          crossTabNotice={crossTabNotice}
          onDismissCrossTabNotice={() => setCrossTabNotice(null)}
          onStorageChange={syncAllViews}
        />
        <InspectorSection
          localEntries={localEntries}
          sessionEntries={sessionEntries}
          onStorageChange={syncAllViews}
        />
        <CodeExamplesSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
