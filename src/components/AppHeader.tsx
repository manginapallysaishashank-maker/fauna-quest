import React from 'react';

interface AppHeaderProps {
  guardianName: string;
  dayCount: number;
  streakDays: number;
  gp: number;
  berries: number;
  biomeBadge: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateSanctuary: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  guardianName,
  dayCount,
  streakDays,
  gp,
  berries,
  biomeBadge,
  isDark,
  onToggleTheme,
  onNavigateSanctuary,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low/90 dark:bg-dark-surface-container/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onNavigateSanctuary}
          className="flex items-center gap-gutter-md min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary rounded-md"
        >
          <div className="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              pets
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="font-headline text-title-lg whitespace-nowrap shrink-0">
                FaunaQuest
              </span>
              <span
                role="status"
                className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                  landscape
                </span>
                <span>{biomeBadge}</span>
              </span>
            </div>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              Guardian {guardianName} • Day <span className="font-mono tabular-nums">{dayCount}</span>
            </p>
          </div>
        </button>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
              local_fire_department
            </span>
            <span>{streakDays}d</span>
          </span>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
              bolt
            </span>
            <span>{gp} GP</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
              eco
            </span>
            <span>{berries} Berries</span>
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Sanctuary Theme"
            className="w-10 h-10 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface inline-flex items-center justify-center transition-transform duration-state-change ease-state-change active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
