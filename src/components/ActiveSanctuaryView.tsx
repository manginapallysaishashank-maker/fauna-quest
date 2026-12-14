import React from 'react';
import {
  BIOME_REGIONS,
  ENDEMIC_SPECIES,
  EVOLUTION_STAGES,
  GENETIC_TRAITS,
  getEvolutionStage,
  getVitalityMood,
} from '../data/faunaData';
import type { SanctuaryState, ScreenId } from '../types/fauna';
import { NavTabs } from './NavTabs';
import { SpeciesImage } from './SpeciesImage';

interface ActiveSanctuaryViewProps {
  state: SanctuaryState;
  hopTick: number;
  speechVisible: boolean;
  speechMessage: string;
  onPokePet: () => void;
  onToggleQuest: (questId: string) => void;
  onToggleBonus: () => void;
  onToggleFocusTimer: () => void;
  onToggleShield: () => void;
  onSelectScreen: (screen: ScreenId) => void;
}

const CIRCUMFERENCE = 150.8;

export const ActiveSanctuaryView: React.FC<ActiveSanctuaryViewProps> = ({
  state,
  hopTick,
  speechVisible,
  speechMessage,
  onPokePet,
  onToggleQuest,
  onToggleBonus,
  onToggleFocusTimer,
  onToggleShield,
  onSelectScreen,
}) => {
  const region =
    BIOME_REGIONS.find((r) => r.id === state.biomeId) ?? BIOME_REGIONS[0];
  const species =
    ENDEMIC_SPECIES[state.speciesId] ?? ENDEMIC_SPECIES['sierra-red-fox'];
  const trait =
    GENETIC_TRAITS.find((t) => t.id === state.traitId) ?? GENETIC_TRAITS[1];

  const evo = getEvolutionStage(state.gp);
  const mood = getVitalityMood(state.vitality);

  const vitalityOffset = CIRCUMFERENCE - (state.vitality / 100) * CIRCUMFERENCE;
  const gpSpan = Math.max(1, evo.nextThreshold - evo.prevThreshold);
  const gpProgress = Math.min(
    1,
    Math.max(0.08, (state.gp - evo.prevThreshold) / gpSpan)
  );
  const growthOffset = CIRCUMFERENCE - gpProgress * CIRCUMFERENCE;

  const timerMinutes = Math.floor(state.focusTimerSeconds / 60);
  const timerSeconds = String(state.focusTimerSeconds % 60).padStart(2, '0');

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* LEFT BENTO COLUMN: HABITAT, RINGS, TRAIT & SHIELD (5 COLS) */}
      <section className="lg:col-span-5 flex flex-col gap-gutter-lg">
        <article className="p-gutter-lg rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-lg">
          {/* Live Biome Habitat Viewport */}
          <div
            id="habitat-viewport"
            onClick={onPokePet}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPokePet();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Tap ${state.petName} the ${species.name} to cheer`}
            className="habitat-viewport rounded-lg border border-light-outline-variant dark:border-dark-outline-variant cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <div
              key={hopTick}
              className={`absolute inset-0 w-full h-full ${hopTick > 0 ? 'habitat-hop' : ''}`}
            >
              <div className="pet-breathe w-full h-full">
                <SpeciesImage
                  src={species.imageUrl}
                  alt={`${species.name} in ${region.climateLabel}`}
                  fallbackGradient={species.fallbackGradient}
                  fallbackIcon={species.icon}
                  fallbackLabel={species.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Subtle atmospheric biome particles */}
            <span
              className="biome-particle w-1.5 h-1.5 left-[18%] top-[12%]"
              style={{ animationDelay: '0s' }}
              aria-hidden="true"
            />
            <span
              className="biome-particle w-1 h-1 left-[52%] top-[6%]"
              style={{ animationDelay: '2.1s' }}
              aria-hidden="true"
            />
            <span
              className="biome-particle w-1.5 h-1.5 left-[79%] top-[15%]"
              style={{ animationDelay: '4.3s' }}
              aria-hidden="true"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/90 via-transparent to-dark-surface-container-lowest/55 pointer-events-none" />

            {/* Top HUD inside Habitat */}
            <div className="absolute top-gutter-md left-gutter-md right-gutter-md z-20 flex items-center justify-between gap-gutter-sm">
              <div className="px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-lowest/85 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface flex items-center gap-gutter-sm min-w-0">
                <span className="font-title text-label-lg truncate">{state.petName}</span>
                <span className="font-mono text-mono-sm text-dark-primary whitespace-nowrap shrink-0">
                  {species.shortName}
                </span>
              </div>
              <div className="px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-lowest/85 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface flex items-center gap-gutter-xs shrink-0">
                <span
                  className="material-symbols-outlined text-label-sm text-dark-secondary"
                  aria-hidden="true"
                >
                  {region.weatherIcon}
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">
                  {region.climateLabel}
                </span>
              </div>
            </div>

            {/* Interactive Speech Toast */}
            <div
              className={`transition-opacity duration-surface-enter absolute top-14 left-1/2 -translate-x-1/2 z-30 px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-lowest/90 text-dark-on-surface border border-dark-outline-variant font-label text-label-sm whitespace-nowrap pointer-events-none ${
                speechVisible ? 'opacity-100' : 'opacity-0'
              }`}
              aria-live="polite"
            >
              {speechMessage}
            </div>

            {/* Bottom Status Bar inside Habitat */}
            <div className="absolute bottom-gutter-sm left-gutter-md right-gutter-md z-20 px-gutter-md py-gutter-xs rounded-md bg-dark-surface-container-lowest/80 backdrop-blur-md border border-dark-outline-variant text-dark-on-surface flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm whitespace-nowrap">
                {evo.current.stageTitle} • {state.vitality >= 80 ? 'Vibrant' : mood}
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant whitespace-nowrap">
                Tap habitat to cheer
              </span>
            </div>
          </div>

          {/* Dual Telemetry Rings (Vitality & Evolution) */}
          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="p-gutter-sm sm:p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm sm:gap-gutter-md">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center">
                <svg className="w-12 h-12 sm:w-14 sm:h-14" viewBox="0 0 60 60" aria-hidden="true">
                  <circle
                    cx="30"
                    cy="30"
                    r="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="text-light-outline-variant dark:text-dark-outline-variant"
                  />
                  <circle
                    cx="30"
                    cy="30"
                    r="24"
                    fill="none"
                    stroke="#2FA09F"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={vitalityOffset}
                    className="ring-progress"
                  />
                </svg>
                <span
                  className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary absolute"
                  aria-hidden="true"
                >
                  favorite
                </span>
              </div>
              <div className="min-w-0">
                <div className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                  Vitality
                </div>
                <div className="font-mono text-headline-md tabular-nums text-light-primary dark:text-dark-primary">
                  {state.vitality}%
                </div>
                <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {mood}
                </div>
              </div>
            </div>

            <div className="p-gutter-sm sm:p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm sm:gap-gutter-md">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center">
                <svg className="w-12 h-12 sm:w-14 sm:h-14" viewBox="0 0 60 60" aria-hidden="true">
                  <circle
                    cx="30"
                    cy="30"
                    r="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="text-light-outline-variant dark:text-dark-outline-variant"
                  />
                  <circle
                    cx="30"
                    cy="30"
                    r="24"
                    fill="none"
                    stroke="#E1712D"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={growthOffset}
                    className="ring-progress"
                  />
                </svg>
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary dark:text-dark-secondary absolute"
                  aria-hidden="true"
                >
                  psychiatry
                </span>
              </div>
              <div className="min-w-0">
                <div className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                  Evolution
                </div>
                <div className="font-mono text-headline-md tabular-nums text-light-secondary dark:text-dark-secondary">
                  {state.gp} GP
                </div>
                <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Next: {evo.nextThreshold} GP
                </div>
              </div>
            </div>
          </div>

          {/* 5-Stage Evolution Stepper */}
          <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Evolution Milestones
              </span>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                Stage {evo.stageNumber} / {evo.totalStages}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-gutter-xs">
              {EVOLUTION_STAGES.map((stage, idx) => {
                const unlocked = idx <= evo.stageIndex;
                return (
                  <div
                    key={stage.id}
                    className={`py-gutter-xs px-gutter-xs rounded-sm text-center font-label text-label-sm ${
                      unlocked
                        ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    {stage.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Genetic Trait & Hibernation Shield Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-tertiary dark:text-dark-tertiary"
                aria-hidden="true"
              >
                genetics
              </span>
              <div className="min-w-0">
                <div className="font-label text-label-sm text-light-tertiary dark:text-dark-tertiary">
                  {trait.name}
                </div>
                <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {trait.shortDesc}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleShield}
              aria-pressed={state.shieldActive}
              className={`p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border flex items-center gap-gutter-sm text-left transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                state.shieldActive
                  ? 'border-light-primary dark:border-dark-primary'
                  : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                shield_moon
              </span>
              <div className="min-w-0">
                <div className="font-label text-label-sm">
                  {state.shieldActive ? 'Hibernation Active' : 'Hibernation Pass'}
                </div>
                <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {state.shieldActive ? 'Decay paused for 72h' : 'Ready (Pause 3d decay)'}
                </div>
              </div>
            </button>
          </div>
        </article>
      </section>

      {/* RIGHT BENTO COLUMN: NAVIGATION TABS + QUESTS + FOCUS TIMER (7 COLS) */}
      <section className="lg:col-span-7 flex flex-col gap-gutter-lg">
        <NavTabs activeScreen="sanctuary" onSelectScreen={onSelectScreen} />

        {/* Focus Timer Mode Active Card (1.5x GP Multiplier) */}
        <article className="p-gutter-lg rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 rounded-lg bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                timer
              </span>
            </div>
            <div>
              <div className="flex items-center gap-gutter-sm flex-wrap">
                <h2 className="font-title text-title-lg">Focus Timer Mode</h2>
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container font-mono text-mono-sm whitespace-nowrap">
                  1.5x GP
                </span>
              </div>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Deep Work 45m • Verified elapsed session
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-headline-md tabular-nums">
              {timerMinutes}:{timerSeconds}
            </span>
            <button
              type="button"
              onClick={onToggleFocusTimer}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {state.focusTimerRunning ? 'pause' : 'play_arrow'}
              </span>
              <span>{state.focusTimerRunning ? 'Pause Focus' : 'Start Focus'}</span>
            </button>
          </div>
        </article>

        {/* Daily Survival Quests Card */}
        <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-lg">
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h1 className="font-headline text-headline-md">Daily Survival Quests</h1>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Each habit restores{' '}
                <span className="font-mono text-light-primary dark:text-dark-primary">
                  +15% Vitality
                </span>{' '}
                and grants{' '}
                <span className="font-mono text-light-secondary dark:text-dark-secondary">
                  +25 GP
                </span>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectScreen('adoption')}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm whitespace-nowrap shrink-0 hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                tune
              </span>
              <span>Configure</span>
            </button>
          </header>

          <div className="flex flex-col gap-gutter-sm">
            {state.quests.map((quest) => {
              const isFocus = quest.focusEligible;
              return (
                <button
                  key={quest.id}
                  type="button"
                  onClick={() => onToggleQuest(quest.id)}
                  aria-pressed={quest.completed}
                  className={`p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border flex items-center justify-between gap-gutter-md text-left transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                    quest.completed
                      ? 'border-light-primary dark:border-dark-primary'
                      : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                  }`}
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    {quest.completed ? (
                      <span className="w-6 h-6 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          check
                        </span>
                      </span>
                    ) : (
                      <span className="w-6 h-6 rounded-sm border-2 border-light-outline dark:border-dark-outline shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`font-title text-title-md ${
                          quest.completed
                            ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                            : ''
                        }`}
                      >
                        {quest.title}
                      </div>
                      <div
                        className={`text-body-sm ${
                          quest.completed && quest.verifiedTag
                            ? 'text-light-primary dark:text-dark-primary'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {quest.subtitle}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full shrink-0 whitespace-nowrap tabular-nums ${
                      quest.completed
                        ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : isFocus
                          ? 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container'
                          : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    +{quest.gpReward} GP
                  </span>
                </button>
              );
            })}
          </div>
        </article>

        {/* Apex Bonus Habit Card */}
        <article className="p-gutter-lg rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-secondary dark:border-dark-secondary flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <h2 className="font-title text-title-lg text-light-secondary dark:text-dark-secondary">
                Apex Bonus Habit
              </h2>
            </div>
            <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container whitespace-nowrap">
              +20% Vitality • +40 GP
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleBonus}
            aria-pressed={state.bonusDone}
            className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary dark:hover:border-dark-secondary flex items-center justify-between gap-gutter-md text-left transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary dark:focus-visible:outline-dark-secondary"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              {state.bonusDone ? (
                <span className="w-6 h-6 rounded-sm bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check
                  </span>
                </span>
              ) : (
                <span className="w-6 h-6 rounded-sm border-2 border-light-secondary dark:border-dark-secondary shrink-0 flex items-center justify-center" />
              )}
              <span
                className={`font-title text-title-md ${state.bonusDone ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant' : ''}`}
              >
                Digital Sunset (No Screens 1h Before Bed)
              </span>
            </div>
            <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary shrink-0 whitespace-nowrap">
              Ether Wings
            </span>
          </button>
        </article>
      </section>
    </main>
  );
};
