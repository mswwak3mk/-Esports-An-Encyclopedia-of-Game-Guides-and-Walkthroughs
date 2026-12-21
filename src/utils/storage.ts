import type { Game, ProgressMap } from '../types/game';

const PROGRESS_KEY = 'esports_ar_progress_v1';
const CUSTOM_GAMES_KEY = 'esports_ar_custom_games_v1';

export function loadProgress(): ProgressMap {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as ProgressMap;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadCustomGames(): Game[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_GAMES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Game[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomGames(games: Game[]): void {
  try {
    window.localStorage.setItem(CUSTOM_GAMES_KEY, JSON.stringify(games));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
