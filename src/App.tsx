import { useCallback, useEffect, useRef, useState } from 'react';
import { ActiveSanctuaryView } from './components/ActiveSanctuaryView';
import { AdoptionStudioView } from './components/AdoptionStudioView';
import { AppHeader } from './components/AppHeader';
import { HallOfMemoriesView } from './components/HallOfMemoriesView';
import { SquadWarsView } from './components/SquadWarsView';
import {
  BIOME_REGIONS,
  DEFAULT_SANCTUARY_STATE,
  ENDEMIC_SPECIES,
} from './data/faunaData';
import type { SanctuaryState, ScreenId } from './types/fauna';

const STORAGE_KEY = 'faunaquest_state_v1';
const THEME_KEY = 'faunaquest_theme';

function loadInitialState(): SanctuaryState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SANCTUARY_STATE;
    const parsed = JSON.parse(raw) as Partial<SanctuaryState>;
    return {
      ...DEFAULT_SANCTUARY_STATE,
      ...parsed,
      focusTimerRunning: false,
      quests:
        Array.isArray(parsed.quests) && parsed.quests.length > 0
          ? parsed.quests
          : DEFAULT_SANCTUARY_STATE.quests,
      arenaStandings:
        Array.isArray(parsed.arenaStandings) && parsed.arenaStandings.length > 0
          ? parsed.arenaStandings
          : DEFAULT_SANCTUARY_STATE.arenaStandings,
    };
  } catch {
    return DEFAULT_SANCTUARY_STATE;
  }
}

function loadInitialTheme(): boolean {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light') return false;
    return true;
  } catch {
    return true;
  }
}

export default function App() {
  const [state, setState] = useState<SanctuaryState>(loadInitialState);
  const [activeScreen, setActiveScreen] = useState<ScreenId>('sanctuary');
  const [isDark, setIsDark] = useState<boolean>(loadInitialTheme);
  const [hopTick, setHopTick] = useState(0);
  const [speechVisible, setSpeechVisible] = useState(false);
  const [speechMessage, setSpeechMessage] = useState('');
  const speechTimerRef = useRef<number | null>(null);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Persist sanctuary state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  // Sync document title to active screen
  useEffect(() => {
    const titles: Record<ScreenId, string> = {
      sanctuary: 'FaunaQuest — Active Sanctuary & Quests',
      squad: 'FaunaQuest — Squad Rooms & Biome Wars',
      memories: 'FaunaQuest — Hall of Memories & Memorial',
      adoption: 'FaunaQuest — Adoption Studio & Traits',
    };
    document.title = titles[activeScreen];
  }, [activeScreen]);

  const triggerCheer = useCallback(
    (customMessage?: string) => {
      const region =
        BIOME_REGIONS.find((r) => r.id === state.biomeId) ?? BIOME_REGIONS[0];
      const msg =
        customMessage ??
        `${state.petName} feels vibrant in the ${region.biomeName} twilight!`;
      setHopTick((t) => t + 1);
      setSpeechMessage(msg);
      setSpeechVisible(true);
      if (speechTimerRef.current !== null) {
        window.clearTimeout(speechTimerRef.current);
      }
      speechTimerRef.current = window.setTimeout(() => {
        setSpeechVisible(false);
      }, 2200);
    },
    [state.biomeId, state.petName]
  );

  // Focus timer countdown
  useEffect(() => {
    if (!state.focusTimerRunning) return;
    const id = window.setInterval(() => {
      setState((prev) => {
        if (prev.focusTimerSeconds <= 1) {
          return {
            ...prev,
            focusTimerSeconds: 0,
            focusTimerRunning: false,
            gp: prev.gp + 15,
            berries: prev.berries + 5,
          };
        }
        return {
          ...prev,
          focusTimerSeconds: prev.focusTimerSeconds - 1,
        };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.focusTimerRunning]);

  useEffect(() => {
    return () => {
      if (speechTimerRef.current !== null) {
        window.clearTimeout(speechTimerRef.current);
      }
    };
  }, []);

  const handleToggleQuest = (questId: string) => {
    setState((prev) => {
      const target = prev.quests.find((q) => q.id === questId);
      if (!target) return prev;
      const nextCompleted = !target.completed;
      const vitalityDelta = prev.traitId === 'solar-charged' ? 18 : 15;
      const nextVitality = nextCompleted
        ? Math.min(100, prev.vitality + vitalityDelta)
        : Math.max(10, prev.vitality - vitalityDelta);
      const nextGp = nextCompleted
        ? prev.gp + target.gpReward
        : Math.max(0, prev.gp - target.gpReward);

      return {
        ...prev,
        vitality: nextVitality,
        gp: nextGp,
        quests: prev.quests.map((q) =>
          q.id === questId ? { ...q, completed: nextCompleted } : q
        ),
      };
    });

    const q = state.quests.find((item) => item.id === questId);
    if (q && !q.completed) {
      triggerCheer(`${state.petName} cheered! +${q.gpReward} GP earned.`);
    }
  };

  const handleToggleBonus = () => {
    const nextDone = !state.bonusDone;
    setState((prev) => ({
      ...prev,
      bonusDone: nextDone,
      vitality: nextDone
        ? Math.min(100, prev.vitality + 20)
        : Math.max(10, prev.vitality - 20),
      gp: nextDone ? prev.gp + 40 : Math.max(0, prev.gp - 40),
    }));
    if (nextDone) {
      triggerCheer(`${state.petName} gained Ether Wings glow! +40 GP.`);
    }
  };

  const handleToggleFocusTimer = () => {
    setState((prev) => ({
      ...prev,
      focusTimerRunning: !prev.focusTimerRunning,
      focusTimerSeconds:
        prev.focusTimerSeconds === 0 ? 45 * 60 : prev.focusTimerSeconds,
    }));
  };

  const handleToggleShield = () => {
    setState((prev) => ({
      ...prev,
      shieldActive: !prev.shieldActive,
    }));
  };

  const handleSendCarePackage = () => {
    setState((prev) => {
      if (prev.berries < 15 || prev.xoloRescued) return prev;
      const heal = prev.traitId === 'squad-kinship' ? 15 : 10;
      return {
        ...prev,
        berries: prev.berries - 15,
        xoloVitality: Math.min(100, prev.xoloVitality + heal),
        xoloRescued: true,
      };
    });
  };

  const handleSendArenaBerry = (standingId: string) => {
    setState((prev) => {
      const target = prev.arenaStandings.find((s) => s.id === standingId);
      if (!target || target.berrySent || prev.berries < 1) return prev;
      return {
        ...prev,
        berries: prev.berries - 1,
        arenaStandings: prev.arenaStandings.map((s) =>
          s.id === standingId ? { ...s, berrySent: true } : s
        ),
      };
    });
  };

  const handleHatchCompanion = (payload: {
    guardianName: string;
    petName: string;
    biomeId: string;
    speciesId: string;
    traitId: string;
    questTitles: [string, string, string];
  }) => {
    const chosenSpecies =
      ENDEMIC_SPECIES[payload.speciesId] ?? ENDEMIC_SPECIES['clouded-leopard'];
    setState((prev) => ({
      ...prev,
      guardianName: payload.guardianName,
      petName: payload.petName,
      biomeId: payload.biomeId,
      speciesId: chosenSpecies.id,
      traitId: payload.traitId,
      dayCount: 1,
      streakDays: 1,
      vitality: 85,
      gp: 40,
      shieldActive: false,
      bonusDone: false,
      focusTimerRunning: false,
      focusTimerSeconds: 45 * 60,
      quests: [
        {
          id: 'q-custom-1',
          title: payload.questTitles[0],
          subtitle: 'Focus Timer Eligible (1.5x GP)',
          gpReward: 38,
          completed: false,
          focusEligible: true,
        },
        {
          id: 'q-custom-2',
          title: payload.questTitles[1],
          subtitle: 'Daily Vitality Habit (+15% Vitality)',
          gpReward: 25,
          completed: false,
        },
        {
          id: 'q-custom-3',
          title: payload.questTitles[2],
          subtitle: 'Optional Squad Proof Snapshot',
          gpReward: 25,
          completed: false,
        },
      ],
    }));
    setActiveScreen('sanctuary');
    window.setTimeout(() => {
      triggerCheer(`${payload.petName} hatched into your sanctuary!`);
    }, 150);
  };

  const currentRegion =
    BIOME_REGIONS.find((r) => r.id === state.biomeId) ?? BIOME_REGIONS[0];

  if (activeScreen === 'adoption') {
    return (
      <AdoptionStudioView
        currentState={state}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onBackToSanctuary={() => setActiveScreen('sanctuary')}
        onHatchCompanion={handleHatchCompanion}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader
        guardianName={state.guardianName}
        dayCount={state.dayCount}
        streakDays={state.streakDays}
        gp={state.gp}
        berries={state.berries}
        biomeBadge={currentRegion.badgeLabel}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onNavigateSanctuary={() => setActiveScreen('sanctuary')}
      />

      {activeScreen === 'sanctuary' && (
        <ActiveSanctuaryView
          state={state}
          hopTick={hopTick}
          speechVisible={speechVisible}
          speechMessage={speechMessage}
          onPokePet={() => triggerCheer()}
          onToggleQuest={handleToggleQuest}
          onToggleBonus={handleToggleBonus}
          onToggleFocusTimer={handleToggleFocusTimer}
          onToggleShield={handleToggleShield}
          onSelectScreen={setActiveScreen}
        />
      )}

      {activeScreen === 'squad' && (
        <SquadWarsView
          state={state}
          onSelectScreen={setActiveScreen}
          onSendCarePackage={handleSendCarePackage}
          onSendArenaBerry={handleSendArenaBerry}
        />
      )}

      {activeScreen === 'memories' && (
        <HallOfMemoriesView onSelectScreen={setActiveScreen} />
      )}
    </div>
  );
}
