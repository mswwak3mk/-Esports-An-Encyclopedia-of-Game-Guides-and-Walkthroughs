import { useEffect, useMemo, useState } from 'react';
import { AddGameModal } from './components/AddGameModal';
import { Footer } from './components/Footer';
import { GameDetailView } from './components/GameDetailView';
import { HomeView } from './components/HomeView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { BASE_GAMES } from './data/games';
import type { Game, NewGameInput, ProgressMap } from './types/game';
import {
  ALL_CATEGORIES_LABEL,
  computeOverallEncyclopediaStats,
  createCustomGameFromInput,
  setGameAllChaptersCompleted,
  toggleChapterCompletion,
} from './utils/guideLogic';
import {
  loadCustomGames,
  loadProgress,
  saveCustomGames,
  saveProgress,
} from './utils/storage';

type RouteState =
  | { view: 'home' }
  | { view: 'game'; gameId: string; tab?: 'overview' | 'walkthrough' };

function parseHashRoute(hash: string): RouteState {
  const match = hash.match(/^#\/game\/([^/?]+)(?:\?tab=(walkthrough|overview))?/);
  if (match) {
    return {
      view: 'game',
      gameId: decodeURIComponent(match[1]),
      tab: (match[2] as 'overview' | 'walkthrough' | undefined) ?? 'overview',
    };
  }
  return { view: 'home' };
}

export default function App() {
  const [customGames, setCustomGames] = useState<Game[]>(() => loadCustomGames());
  const [progressMap, setProgressMap] = useState<ProgressMap>(() => loadProgress());
  const [route, setRoute] = useState<RouteState>(() =>
    parseHashRoute(window.location.hash),
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    ALL_CATEGORIES_LABEL,
  );
  const [activeNavSection, setActiveNavSection] = useState<string>('home');
  const [addModalOpen, setAddModalOpen] = useState(false);

  const allGames = useMemo(
    () => [...BASE_GAMES, ...customGames],
    [customGames],
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    saveProgress(progressMap);
  }, [progressMap]);

  useEffect(() => {
    saveCustomGames(customGames);
  }, [customGames]);

  const navigateHome = (sectionId?: string) => {
    setRoute({ view: 'home' });
    setActiveNavSection(sectionId ?? 'home');
    if (window.location.hash && window.location.hash !== '#/') {
      window.history.pushState(null, '', '#/');
    }

    if (sectionId) {
      setSearchQuery('');
      setSelectedCategory(ALL_CATEGORIES_LABEL);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToGame = (gameId: string, openWalkthrough = false) => {
    const tab = openWalkthrough ? 'walkthrough' : 'overview';
    const nextHash = `#/game/${encodeURIComponent(gameId)}${
      openWalkthrough ? '?tab=walkthrough' : ''
    }`;
    window.location.hash = nextHash;
    setRoute({ view: 'game', gameId, tab });
    setActiveNavSection('');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleChapter = (gameId: string, chapterId: string) => {
    setProgressMap((prev) => toggleChapterCompletion(prev, gameId, chapterId));
  };

  const handleSetAllChapters = (game: Game, completed: boolean) => {
    setProgressMap((prev) => setGameAllChaptersCompleted(prev, game, completed));
  };

  const handleAddGame = (input: NewGameInput) => {
    const newGame = createCustomGameFromInput(
      input,
      allGames.length,
      String(Date.now()),
    );
    setCustomGames((prev) => [...prev, newGame]);
    navigateToGame(newGame.id, true);
  };

  const handleDeleteCustomGame = (gameId: string) => {
    setCustomGames((prev) => prev.filter((g) => g.id !== gameId));
    setProgressMap((prev) => {
      const next = { ...prev };
      delete next[gameId];
      return next;
    });
    navigateHome();
  };

  const handleResetAllProgress = () => {
    setProgressMap({});
  };

  const activeGame =
    route.view === 'game'
      ? allGames.find((g) => g.id === route.gameId)
      : undefined;

  const overallStats = useMemo(
    () => computeOverallEncyclopediaStats(allGames, progressMap),
    [allGames, progressMap],
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#07090F] text-[#E6EBF5] pb-[68px] md:pb-0">
      <Navbar
        activeSection={route.view === 'home' ? activeNavSection : ''}
        onNavigateHome={navigateHome}
        onOpenAddGame={() => setAddModalOpen(true)}
      />

      <main className="flex-1">
        {route.view === 'game' && activeGame ? (
          <GameDetailView
            game={activeGame}
            progressMap={progressMap}
            initialTab={route.tab}
            onBack={() => navigateHome()}
            onToggleChapter={handleToggleChapter}
            onSetAllChapters={handleSetAllChapters}
            onDeleteCustomGame={handleDeleteCustomGame}
          />
        ) : (
          <HomeView
            games={allGames}
            progressMap={progressMap}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onSelectGame={navigateToGame}
            onOpenAddGame={() => setAddModalOpen(true)}
          />
        )}
      </main>

      <Footer
        totalGames={overallStats.totalGames}
        totalCompletedChapters={overallStats.completedChapters}
        onNavigateHome={navigateHome}
        onResetAllProgress={handleResetAllProgress}
      />

      <MobileBottomNav
        activeSection={activeNavSection}
        isOnGamePage={route.view === 'game' && Boolean(activeGame)}
        onNavigateHome={navigateHome}
        onOpenAddGame={() => setAddModalOpen(true)}
      />

      <AddGameModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmitGame={handleAddGame}
      />
    </div>
  );
}
