export type ScreenId = 'sanctuary' | 'squad' | 'memories' | 'adoption';

export interface GeneticTrait {
  id: string;
  name: string;
  desc: string;
  shortDesc: string;
}

export interface EndemicSpecies {
  id: string;
  name: string;
  shortName: string;
  biomeId: string;
  summary: string;
  lore: string;
  imageUrl: string;
  fallbackGradient: string;
  icon: string;
}

export interface BiomeRegion {
  id: string;
  country: string;
  biomeName: string;
  badgeLabel: string;
  climateLabel: string;
  weatherIcon: string;
  warRegionName: string;
  speciesIds: [string, string];
}

export interface SurvivalQuest {
  id: string;
  title: string;
  subtitle: string;
  gpReward: number;
  completed: boolean;
  focusEligible?: boolean;
  verifiedTag?: string;
}

export interface SquadMember {
  id: string;
  guardian: string;
  petName: string;
  species: string;
  regionLabel: string;
  stageLabel: string;
  gp: number;
  vitality: number;
  isCurrentUser?: boolean;
}

export interface BiomeWarStanding {
  id: string;
  regionName: string;
  gp: number;
  progressPct: number;
  colorTone: 'primary' | 'secondary' | 'tertiary';
}

export interface ArenaStanding {
  id: string;
  guardianAndPet: string;
  biome: string;
  biomeId: string;
  gp: number;
  berrySent: boolean;
}

export interface MemorialRecord {
  id: string;
  petName: string;
  species: string;
  stage: string;
  biome: string;
  survivedDays: number;
  totalGp: number;
  traitName: string;
  cause: string;
  imageUrl?: string;
  isSpotlight?: boolean;
}

export interface SanctuaryState {
  guardianName: string;
  petName: string;
  dayCount: number;
  streakDays: number;
  biomeId: string;
  speciesId: string;
  traitId: string;
  vitality: number;
  gp: number;
  berries: number;
  shieldActive: boolean;
  quests: SurvivalQuest[];
  bonusDone: boolean;
  focusTimerSeconds: number;
  focusTimerRunning: boolean;
  xoloVitality: number;
  xoloRescued: boolean;
  arenaStandings: ArenaStanding[];
}
