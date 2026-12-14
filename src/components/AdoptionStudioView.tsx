import React, { useState } from 'react';
import {
  BIOME_REGIONS,
  ENDEMIC_SPECIES,
  GENETIC_TRAITS,
} from '../data/faunaData';
import type { SanctuaryState } from '../types/fauna';
import { SpeciesImage } from './SpeciesImage';

interface AdoptionStudioViewProps {
  currentState: SanctuaryState;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackToSanctuary: () => void;
  onHatchCompanion: (payload: {
    guardianName: string;
    petName: string;
    biomeId: string;
    speciesId: string;
    traitId: string;
    questTitles: [string, string, string];
  }) => void;
}

export const AdoptionStudioView: React.FC<AdoptionStudioViewProps> = ({
  currentState,
  isDark,
  onToggleTheme,
  onBackToSanctuary,
  onHatchCompanion,
}) => {
  const [guardianName, setGuardianName] = useState(currentState.guardianName || 'Aarav');
  const [petName, setPetName] = useState('Kora');
  const [biomeId, setBiomeId] = useState('india-cloud');
  const [speciesId, setSpeciesId] = useState('clouded-leopard');
  const [traitIdx, setTraitIdx] = useState(0);
  const [quest1, setQuest1] = useState('Deep Work 45m (Focus Timer 1.5x GP)');
  const [quest2, setQuest2] = useState('Workout 30m');
  const [quest3, setQuest3] = useState('Read 15 Pages');

  const selectedRegion =
    BIOME_REGIONS.find((r) => r.id === biomeId) ?? BIOME_REGIONS[1];
  const regionSpecies = selectedRegion.speciesIds
    .map((id) => ENDEMIC_SPECIES[id])
    .filter(Boolean);
  const selectedSpecies =
    ENDEMIC_SPECIES[speciesId] ?? regionSpecies[0] ?? ENDEMIC_SPECIES['clouded-leopard'];
  const currentTrait = GENETIC_TRAITS[traitIdx % GENETIC_TRAITS.length];

  const handleSelectBiome = (nextBiomeId: string) => {
    setBiomeId(nextBiomeId);
    const nextRegion = BIOME_REGIONS.find((r) => r.id === nextBiomeId);
    if (nextRegion && nextRegion.speciesIds[0]) {
      setSpeciesId(nextRegion.speciesIds[0]);
    }
  };

  const handleRerollTrait = () => {
    setTraitIdx((prev) => (prev + 1) % GENETIC_TRAITS.length);
  };

  const handleHatch = (e: React.FormEvent) => {
    e.preventDefault();
    onHatchCompanion({
      guardianName: guardianName.trim() || 'Aarav',
      petName: petName.trim() || 'Kora',
      biomeId,
      speciesId: selectedSpecies.id,
      traitId: currentTrait.id,
      questTitles: [
        quest1.trim() || 'Deep Work 45m',
        quest2.trim() || 'Workout 30m',
        quest3.trim() || 'Read 15 Pages',
      ],
    });
  };

  return (
    <div className="min-h-screen max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Onboarding Studio Header */}
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div className="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              public
            </span>
          </div>
          <div>
            <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-primary">
              Adoption Studio
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg">
              Bond With a Regional Companion
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBackToSanctuary}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap shrink-0 hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Sanctuary</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            className="w-10 h-10 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant inline-flex items-center justify-center transition-transform duration-state-change active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </header>

      {/* Split-Pane Studio Grid */}
      <form
        onSubmit={handleHatch}
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        {/* Left Column: Live Preview & Rolled Genetic Trait (5 cols) */}
        <aside className="lg:col-span-5 lg:sticky lg:top-6 flex flex-col gap-gutter-lg">
          <article className="p-gutter-lg rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <div className="preview-habitat rounded-lg border border-light-outline-variant dark:border-dark-outline-variant">
              <div className="pet-breathe w-full h-full">
                <SpeciesImage
                  src={selectedSpecies.imageUrl}
                  alt={`${selectedSpecies.name} in ${selectedRegion.climateLabel}`}
                  fallbackGradient={selectedSpecies.fallbackGradient}
                  fallbackIcon={selectedSpecies.icon}
                  fallbackLabel={selectedSpecies.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/80 via-transparent to-dark-surface-container-lowest/40 pointer-events-none" />
              <div className="absolute top-gutter-md left-gutter-md z-20 px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-lowest/85 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface">
                <span className="font-title text-label-lg">{petName || 'Kora'}</span>
                <span className="font-mono text-mono-sm text-dark-primary"> • Hatchling</span>
              </div>
            </div>

            <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                <h2 className="font-title text-title-lg">{selectedSpecies.name}</h2>
                <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container whitespace-nowrap">
                  {selectedRegion.badgeLabel}
                </span>
              </div>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {selectedSpecies.lore}
              </p>
            </div>

            {/* Genetic Trait Roll Card */}
            <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-tertiary dark:border-dark-tertiary flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span
                  className="material-symbols-outlined text-title-lg text-light-tertiary dark:text-dark-tertiary"
                  aria-hidden="true"
                >
                  genetics
                </span>
                <div className="min-w-0">
                  <div className="font-title text-title-md text-light-tertiary dark:text-dark-tertiary">
                    {currentTrait.name}
                  </div>
                  <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {currentTrait.desc}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRerollTrait}
                className="px-gutter-md py-gutter-xs rounded-md bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container font-label text-label-sm shrink-0 whitespace-nowrap transition-transform duration-state-change active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-tertiary dark:focus-visible:outline-dark-tertiary"
              >
                Re-roll
              </button>
            </div>

            {/* Survival Pact Warning */}
            <div className="p-gutter-md rounded-lg bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                warning
              </span>
              <p className="text-body-sm">
                <strong>Survival Pact:</strong> Completing habits feeds +15% Vitality. Skipping days
                drains Vitality—at 0%, permadeath archives your companion.
              </p>
            </div>
          </article>
        </aside>

        {/* Right Column: Step Configuration (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-lg">
          {/* Step 1: Identity */}
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md">Guardian &amp; Companion Identity</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Guardian Name
                </span>
                <input
                  type="text"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  className="px-gutter-md py-gutter-sm rounded-md bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-title text-title-md focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Companion Name
                </span>
                <input
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="px-gutter-md py-gutter-sm rounded-md bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-title text-title-md focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                />
              </label>
            </div>
          </article>

          {/* Step 2: Select Country & Native Biome */}
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md">Select Country &amp; Biome</h2>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary whitespace-nowrap">
                6 Endemic Regions
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
              {BIOME_REGIONS.map((region) => {
                const isSelected = region.id === biomeId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => handleSelectBiome(region.id)}
                    aria-pressed={isSelected}
                    className={`p-gutter-md rounded-lg text-left transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                      isSelected
                        ? 'bg-light-primary-container/20 dark:bg-dark-primary-container/20 border-2 border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                    }`}
                  >
                    <div
                      className={`font-title text-title-md ${
                        isSelected ? 'text-light-primary dark:text-dark-primary' : ''
                      }`}
                    >
                      {region.country}
                    </div>
                    <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {region.biomeName}
                    </div>
                  </button>
                );
              })}
            </div>
          </article>

          {/* Step 3: Native Species */}
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md">Choose Rare Endemic Species</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {regionSpecies.map((sp) => {
                const isSelected = sp.id === selectedSpecies.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSpeciesId(sp.id)}
                    aria-pressed={isSelected}
                    className={`p-gutter-md rounded-lg text-left flex flex-col gap-gutter-xs transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary dark:focus-visible:outline-dark-secondary ${
                      isSelected
                        ? 'bg-light-secondary-container/20 dark:bg-dark-secondary-container/20 border-2 border-light-secondary dark:border-dark-secondary'
                        : 'bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                    }`}
                  >
                    <div className="font-title text-title-md">{sp.shortName}</div>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {sp.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </article>

          {/* Step 4: Daily Quests & Hatch CTA */}
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md">Daily Survival Quests</h2>
            <div className="flex flex-col gap-gutter-sm">
              <input
                type="text"
                aria-label="Primary Focus Quest"
                value={quest1}
                onChange={(e) => setQuest1(e.target.value)}
                className="px-gutter-md py-gutter-sm rounded-md bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
              />
              <input
                type="text"
                aria-label="Movement Quest"
                value={quest2}
                onChange={(e) => setQuest2(e.target.value)}
                className="px-gutter-md py-gutter-sm rounded-md bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
              />
              <input
                type="text"
                aria-label="Mindful Reading Quest"
                value={quest3}
                onChange={(e) => setQuest3(e.target.value)}
                className="px-gutter-md py-gutter-sm rounded-md bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
              />
            </div>

            <button
              type="submit"
              className="w-full py-gutter-md px-gutter-lg rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg text-center inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap transition-transform duration-state-change active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                egg
              </span>
              <span>Hatch Companion &amp; Enter Sanctuary</span>
            </button>
          </article>
        </section>
      </form>
    </div>
  );
};
