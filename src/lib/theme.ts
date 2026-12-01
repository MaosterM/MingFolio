/**
 * Theme handling. The CSS does the real work (light-dark() in tokens.css);
 * this file only decides what `data-theme` on <html> should be and remembers it.
 *
 *   'system' → no data-theme attribute, the OS preference wins
 *   'light' / 'dark' → data-theme pins that scheme
 */
export type ThemeChoice = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'mingfolio:theme';

function isThemeChoice(value: unknown): value is ThemeChoice {
  return value === 'system' || value === 'light' || value === 'dark';
}

/** The saved choice, or 'system' when nothing is saved or storage is blocked. */
export function readStoredTheme(): ThemeChoice {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isThemeChoice(value) ? value : 'system';
  } catch {
    return 'system'; // private mode or blocked site data
  }
}

export function storeTheme(choice: ThemeChoice): void {
  try {
    if (choice === 'system') window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage unavailable: the theme still applies, it just won't survive a reload.
  }
}

export function applyTheme(choice: ThemeChoice): void {
  const root = document.documentElement;
  if (choice === 'system') delete root.dataset.theme;
  else root.dataset.theme = choice;
}

const DARK_QUERY = '(prefers-color-scheme: dark)';

/** The OS preference right now. */
export function systemTheme(): 'light' | 'dark' {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

/**
 * Calls `onChange` every time the OS flips between light and dark.
 * Returns a function that stops listening; React calls it when the component unmounts.
 * Shaped for useSyncExternalStore(subscribe, getSnapshot).
 */
export function subscribeSystemTheme(onChange: () => void): () => void {
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** What the user actually sees right now, after resolving 'system'. */
export function effectiveTheme(choice: ThemeChoice): 'light' | 'dark' {
  if (choice !== 'system') return choice;
  return systemTheme();
}

/**
 * Which choice the theme toggle button moves to when clicked.
 * `current` is the stored choice ('system' on a first visit).
 */
export function nextTheme(current: ThemeChoice): ThemeChoice {
if (current === 'system') 
return effectiveTheme('system') === 'dark' ? 'light' : 'dark'; if (current === 'light') return 'dark';
return 'light';
}


