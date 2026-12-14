import React from 'react';
import { MEMORIAL_RECORDS } from '../data/faunaData';
import type { ScreenId } from '../types/fauna';
import { NavTabs } from './NavTabs';
import { SpeciesImage } from './SpeciesImage';

interface HallOfMemoriesViewProps {
  onSelectScreen: (screen: ScreenId) => void;
}

export const HallOfMemoriesView: React.FC<HallOfMemoriesViewProps> = ({
  onSelectScreen,
}) => {
  const spotlight = MEMORIAL_RECORDS.find((m) => m.isSpotlight) ?? MEMORIAL_RECORDS[0];
  const archived = MEMORIAL_RECORDS.filter((m) => !m.isSpotlight);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      <NavTabs
        activeScreen="memories"
        onSelectScreen={onSelectScreen}
        maxWidthClass="max-w-2xl"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* LEFT COLUMN: PERMADEATH MEMORIAL SPOTLIGHT (5 COLS) */}
        <section className="lg:col-span-5">
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-error dark:border-dark-error text-center flex flex-col items-center gap-gutter-lg">
            <span className="font-mono text-mono-sm uppercase px-gutter-md py-gutter-xs rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container">
              Vitality Reached 0%
            </span>

            <div>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg">
                Rest in Peace, {spotlight.petName}
              </h1>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-gutter-xs text-pretty">
                {spotlight.species} • {spotlight.biome}. {spotlight.cause}
              </p>
            </div>

            {/* Dignified Monochrome Memorial Portrait */}
            <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-light-outline-variant dark:border-dark-outline-variant grayscale opacity-85">
              <SpeciesImage
                src={spotlight.imageUrl ?? ''}
                alt="Japanese Red-Crowned Crane in misty silver marsh reeds"
                fallbackGradient="linear-gradient(180deg, #1e293b 0%, #475569 50%, #cbd5e1 92%)"
                fallbackIcon="flutter_dash"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-gutter-sm w-full">
              <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
                <div className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                  Survived
                </div>
                <div className="font-mono text-headline-md tabular-nums mt-gutter-xs">
                  {spotlight.survivedDays}d
                </div>
              </div>
              <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
                <div className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                  Stage
                </div>
                <div className="font-title text-title-md text-light-primary dark:text-dark-primary mt-gutter-xs">
                  {spotlight.stage}
                </div>
              </div>
              <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
                <div className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                  Total GP
                </div>
                <div className="font-mono text-headline-md tabular-nums text-light-secondary dark:text-dark-secondary mt-gutter-xs">
                  {spotlight.totalGp}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectScreen('adoption')}
              className="w-full py-gutter-md px-gutter-lg rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap transition-transform duration-state-change active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                psychiatry
              </span>
              <span>Adopt a New Companion</span>
            </button>
          </article>
        </section>

        {/* RIGHT COLUMN: HALL OF MEMORIES ARCHIVE (7 COLS) */}
        <section className="lg:col-span-7">
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-lg">
            <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <div>
                <h2 className="font-headline text-headline-md">Hall of Memories Archive</h2>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Permanent record of past companions and their genetic legacy.
                </p>
              </div>
              <span className="font-mono text-mono-sm px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant tabular-nums whitespace-nowrap">
                {archived.length} Archived
              </span>
            </header>

            <div className="flex flex-col gap-gutter-md">
              {archived.map((record) => (
                <div
                  key={record.id}
                  className="p-gutter-lg rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <div className="flex items-center gap-gutter-sm flex-wrap">
                      <span className="font-title text-title-lg">
                        {record.petName} ({record.species})
                      </span>
                      <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                        {record.stage}
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {record.biome} • Survived {record.survivedDays}d •{' '}
                      <span className="font-mono tabular-nums">{record.totalGp} GP</span> •{' '}
                      {record.traitName}
                    </p>
                    <p className="text-body-sm text-light-error dark:text-dark-error">
                      {record.cause}
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined text-headline-lg text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    deceased
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
};
