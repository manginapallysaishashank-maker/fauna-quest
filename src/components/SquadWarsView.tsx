import React, { useState } from 'react';
import {
  BIOME_REGIONS,
  BIOME_WAR_STANDINGS,
  ENDEMIC_SPECIES,
  STATIC_SQUAD_MEMBERS,
  STITCH_IMAGES,
  getEvolutionStage,
} from '../data/faunaData';
import type { SanctuaryState, ScreenId } from '../types/fauna';
import { NavTabs } from './NavTabs';
import { SpeciesImage } from './SpeciesImage';

interface SquadWarsViewProps {
  state: SanctuaryState;
  onSelectScreen: (screen: ScreenId) => void;
  onSendCarePackage: () => void;
  onSendArenaBerry: (standingId: string) => void;
}

export const SquadWarsView: React.FC<SquadWarsViewProps> = ({
  state,
  onSelectScreen,
  onSendCarePackage,
  onSendArenaBerry,
}) => {
  const [scope, setScope] = useState<'global' | 'biome'>('global');

  const region =
    BIOME_REGIONS.find((r) => r.id === state.biomeId) ?? BIOME_REGIONS[0];
  const species =
    ENDEMIC_SPECIES[state.speciesId] ?? ENDEMIC_SPECIES['sierra-red-fox'];
  const evo = getEvolutionStage(state.gp);

  const healAmount = state.traitId === 'squad-kinship' ? 15 : 10;
  const canAffordPackage = state.berries >= 15 && !state.xoloRescued;

  const filteredStandings =
    scope === 'global'
      ? state.arenaStandings.slice(0, 2)
      : state.arenaStandings.filter((s) => s.biomeId === state.biomeId);

  const standingsToShow =
    filteredStandings.length > 0 ? filteredStandings : state.arenaStandings.slice(0, 2);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      <NavTabs
        activeScreen="squad"
        onSelectScreen={onSelectScreen}
        maxWidthClass="max-w-2xl"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* LEFT COLUMN: LIVE SQUAD ROOM & EMERGENCY RESCUE (6 COLS) */}
        <section className="lg:col-span-6 flex flex-col gap-gutter-lg">
          {/* Urgent Squad Care Package Alert */}
          <article
            className={`p-gutter-lg rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border-2 text-light-on-surface dark:text-dark-on-surface flex flex-col gap-gutter-md ${
              state.xoloRescued
                ? 'border-light-primary dark:border-dark-primary'
                : 'border-light-error dark:border-dark-error'
            }`}
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <div
                  className={`w-14 h-14 rounded-lg overflow-hidden border shrink-0 ${
                    state.xoloRescued
                      ? 'border-light-primary dark:border-dark-primary'
                      : 'border-light-error dark:border-dark-error'
                  }`}
                >
                  <SpeciesImage
                    src={STITCH_IMAGES.xochimilcoAxolotl}
                    alt="Xochimilco Axolotl in glowing canal waters"
                    fallbackGradient="linear-gradient(180deg, #082f49 0%, #0e7490 52%, #2dd4bf 92%)"
                    fallbackIcon="water"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h1 className="font-title text-title-lg">Xolo (Axolotl) • Mexico</h1>
                  <p
                    className={`text-body-sm text-pretty ${
                      state.xoloRescued
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-error dark:text-dark-error'
                    }`}
                  >
                    {state.xoloRescued
                      ? 'Care package received! Xolo stabilized above critical threshold.'
                      : "Freja missed yesterday's streak. Critical permadeath risk."}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full tabular-nums shrink-0 ${
                  state.xoloRescued
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
                }`}
              >
                {state.xoloVitality}%
              </span>
            </header>

            <footer className="flex items-center justify-between gap-gutter-md flex-wrap">
              <span className="text-body-sm">
                Cost: <span className="font-mono">15 Berries</span> → Restores{' '}
                <span className="font-mono">+{healAmount}% Vitality</span>
              </span>
              <button
                type="button"
                onClick={onSendCarePackage}
                disabled={!canAffordPackage}
                className={`px-gutter-lg py-gutter-sm rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                  !canAffordPackage ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {state.xoloRescued
                  ? 'Care Package Sent'
                  : state.berries < 15
                    ? 'Need 15 Berries'
                    : 'Send Care Package'}
              </button>
            </footer>
          </article>

          {/* Live Squad Room Roster (4-8 Players) */}
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <div>
                <h2 className="font-headline text-headline-md">Pacific &amp; Cloud Squad</h2>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Invite-only live room • 5 / 8 players active
                </p>
              </div>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary" />
                <span>Live Sync</span>
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {/* Member 1: Tenzin */}
              <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                <div>
                  <div className="font-title text-title-md">
                    {STATIC_SQUAD_MEMBERS[0].guardian} &amp; {STATIC_SQUAD_MEMBERS[0].petName} (
                    {STATIC_SQUAD_MEMBERS[0].species})
                  </div>
                  <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {STATIC_SQUAD_MEMBERS[0].regionLabel} • {STATIC_SQUAD_MEMBERS[0].stageLabel}
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums shrink-0">
                  <div className="text-mono-md text-light-primary dark:text-dark-primary">
                    {STATIC_SQUAD_MEMBERS[0].gp} GP
                  </div>
                  <div className="text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {STATIC_SQUAD_MEMBERS[0].vitality}% Vitality
                  </div>
                </div>
              </div>

              {/* Member 2: Current Guardian (Aarav & Ember) */}
              <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-primary dark:border-dark-primary flex items-center justify-between gap-gutter-md">
                <div>
                  <div className="font-title text-title-md">
                    {state.guardianName} &amp; {state.petName} ({species.shortName})
                  </div>
                  <div className="text-body-sm text-light-primary dark:text-dark-primary">
                    {region.country} • {evo.current.stageTitle} {evo.current.label}
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums shrink-0">
                  <div className="text-mono-md text-light-primary dark:text-dark-primary">
                    {state.gp} GP
                  </div>
                  <div className="text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {state.vitality}% Vitality
                  </div>
                </div>
              </div>

              {/* Member 3: Kenji */}
              <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                <div>
                  <div className="font-title text-title-md">
                    {STATIC_SQUAD_MEMBERS[1].guardian} &amp; {STATIC_SQUAD_MEMBERS[1].petName} (
                    {STATIC_SQUAD_MEMBERS[1].species})
                  </div>
                  <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {STATIC_SQUAD_MEMBERS[1].regionLabel} • {STATIC_SQUAD_MEMBERS[1].stageLabel}
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums shrink-0">
                  <div className="text-mono-md text-light-primary dark:text-dark-primary">
                    {STATIC_SQUAD_MEMBERS[1].gp} GP
                  </div>
                  <div className="text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {STATIC_SQUAD_MEMBERS[1].vitality}% Vitality
                  </div>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* RIGHT COLUMN: WEEKLY BIOME WARS & LEADERBOARD (6 COLS) */}
        <section className="lg:col-span-6 flex flex-col gap-gutter-lg">
          {/* Weekly Biome Wars Co-op Event */}
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <div>
                <span className="font-mono text-mono-sm uppercase text-light-secondary dark:text-dark-secondary">
                  Weekly Co-op Event
                </span>
                <h2 className="font-headline text-headline-md">Biome Wars: Summit Clash</h2>
              </div>
              <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container tabular-nums whitespace-nowrap">
                2d 14h left
              </span>
            </header>

            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Winning region unlocks the exclusive <strong>Aurora-Lit Summit Habitat</strong>{' '}
              variant for all active guardians.
            </p>

            <div className="flex flex-col gap-gutter-md">
              {BIOME_WAR_STANDINGS.map((war) => {
                const textTone =
                  war.colorTone === 'primary'
                    ? 'text-light-primary dark:text-dark-primary'
                    : war.colorTone === 'secondary'
                      ? 'text-light-secondary dark:text-dark-secondary'
                      : 'text-light-tertiary dark:text-dark-tertiary';
                const barTone =
                  war.colorTone === 'primary'
                    ? 'bg-light-primary dark:bg-dark-primary'
                    : war.colorTone === 'secondary'
                      ? 'bg-light-secondary dark:bg-dark-secondary'
                      : 'bg-light-tertiary dark:bg-dark-tertiary';

                return (
                  <div key={war.id} className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between font-mono text-mono-sm tabular-nums">
                      <span>{war.regionName}</span>
                      <span className={textTone}>{war.gp.toLocaleString()} GP</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barTone}`}
                        style={{ width: `${war.progressPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Regional & Global Standings */}
          <article className="p-gutter-xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <h2 className="font-headline text-headline-md">Global Arena Standings</h2>
              <div
                role="tablist"
                aria-label="Leaderboard scope"
                className="inline-flex p-gutter-xs rounded-md bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant gap-gutter-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'global'}
                  onClick={() => setScope('global')}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm whitespace-nowrap transition-colors duration-state-change ${
                    scope === 'global'
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  Global
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'biome'}
                  onClick={() => setScope('biome')}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm whitespace-nowrap transition-colors duration-state-change ${
                    scope === 'biome'
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  My Biome
                </button>
              </div>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {standingsToShow.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span
                      className={`font-mono text-mono-md tabular-nums ${
                        idx === 0
                          ? 'text-light-secondary dark:text-dark-secondary'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-title text-title-md truncate">
                        {entry.guardianAndPet}
                      </div>
                      <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {entry.biome} • <span className="font-mono tabular-nums">{entry.gp} GP</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={entry.berrySent || state.berries < 1}
                    onClick={() => onSendArenaBerry(entry.id)}
                    className={`px-gutter-md py-gutter-xs rounded-md bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container font-label text-label-sm whitespace-nowrap shrink-0 transition-opacity duration-state-change ${
                      entry.berrySent || state.berries < 1
                        ? 'opacity-50 cursor-not-allowed'
                        : ''
                    }`}
                  >
                    {entry.berrySent ? 'Berry Sent' : 'Send Berry'}
                  </button>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
};
