import { useState, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  applyTheme,
  effectiveTheme,
  nextTheme,
  readStoredTheme,
  storeTheme,
  subscribeSystemTheme,
  systemTheme,
  type ThemeChoice,
} from '../../lib/theme';
import { useSystem } from '../../store/useSystemStore';

/** Light/dark switch. The cycle itself is nextTheme() in lib/theme.ts. */
export function ThemeToggle() {
  const { logEvent } = useSystem();
  const [choice, setChoice] = useState<ThemeChoice>(readStoredTheme);

  // Re-renders this button when the OS theme flips, so the label never goes stale.
  const system = useSyncExternalStore(subscribeSystemTheme, systemTheme);

  const showing = choice === 'system' ? system : choice;
  const upcoming = showing === 'dark' ? 'light' : 'dark';

  function handleClick() {
    const next = nextTheme(choice);
    applyTheme(next);
    storeTheme(next);
    setChoice(next);
    logEvent('SYS', `theme -> ${effectiveTheme(next)}`);
  }

  const Icon = showing === 'dark' ? Moon : Sun;

  // The visible word starts the accessible name ("light theme, switch to dark"),
  // so voice users can say "click light" (WCAG 2.5.3 Label in Name).
  return (
    <button
      type="button"
      onClick={handleClick}
      className="chip label inline-flex min-h-11 items-center gap-2 px-3"
      data-tone="ink"
    >
      <Icon aria-hidden="true" size={16} strokeWidth={2.25} />
      <span>{showing}</span>
      <span className="sr-only"> theme, switch to {upcoming}</span>
    </button>
  );
}
