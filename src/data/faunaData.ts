import type {
  BiomeRegion,
  BiomeWarStanding,
  EndemicSpecies,
  GeneticTrait,
  MemorialRecord,
  SanctuaryState,
  SquadMember,
} from '../types/fauna';

export const STITCH_IMAGES = {
  sierraRedFox:
    'https://lh3.googleusercontent.com/aida/ALJJyrARhrF01m3g-Mnh1vJutqsZ3PdGUtfRo4hLweiFNkx3wn6czVosNk2hHtdfxnTFhl67YBS2mRLY18JYHpgHjS8R8bg_oh-F0DDLLPxnc5ozDm3bsyDr93al0srMQ-E7f-vZhPD0oQ1sdy9Dj9LM2YNQS8jfr5aYCcm-0Pnr4xwMx-lfZGcvEvvo2QV-CRy-282-nk-K26qyVa6sU15elLL9Wat-YEqVe8r-rWnRJwa54x8hGBEsIeI',
  cloudedLeopard:
    'https://lh3.googleusercontent.com/aida/ALJJyrApJwtS8MThI2xkmZyYyuDliK_mj-IYUZaKYDp_XzvNHydzitqEIKeqBAeM-y--0gcyeQVkV-FAK85GKJXbrHXjWFSULS413tfUznwJgQrOz0Pm-myVSVgMT2uoLvWdJnNqMM4U6KJ_mYM_vypZtvFr4IsxW5lkpyLNCzUW4wEGUZo7zxYn82dtiofMHlcLOj3TAp5Uuul89wmXHs8JzV9BdXv6jhQ43b4EmyBY6Vg5Q-uf2CLMzWRh',
  redCrownedCrane:
    'https://lh3.googleusercontent.com/aida/ALJJyrCrk3JorKPME7OG0A9xY1A-dTAZuoiZNu_sHnvKFrUdhMaPWBT7SK9kW1mJW-uvecpHb2O_tAcYOD954_r8mKw51t8PAEzKppSQGqAkLTYmNqdsBebG2jW7YjPy9TMWLY_9I1Fr7StwYS5DcSmPcGV5UCE7s17CzayIG3i6E1RD4jsX4ftgbpUnvUB-gpWdVeYqe4z08II3yWtsjXQvBo3VfGqKSP9m1HE7T3BRZJvUTNMtQgNSeoXcvQKG',
  xochimilcoAxolotl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDGkS0P2aJpu65SkMPDBnNgpoX03C6qIytfNNdadFgXsvMS6y9ycDuufX3xGC9-dMS7tPW4CEJIpzM564B67R4R4pgkS4No9U8-anCJKX-uL2T-f-Fpp9scEjEl4MCEYjGeMZLP9VM43xwt0kb8SLUYWr1TFrrT8s2QlnGIXAqV0A46WK1fydGgbSydyoIlU8F54pPYiiA4UdG-E1R_pfQmCtkHA9WvPSMtithRNmUBLNp58PqtNzNDh9gfiA',
};

export const GENETIC_TRAITS: GeneticTrait[] = [
  {
    id: 'hardy-mutation',
    name: 'Hardy Mutation',
    desc: '20% slower Vitality drain on missed days',
    shortDesc: '-20% drain on missed days',
  },
  {
    id: 'nocturnal-trait',
    name: 'Nocturnal Trait',
    desc: 'Bonus +20% GP for tasks completed after 8 PM',
    shortDesc: '+20% GP after 8 PM',
  },
  {
    id: 'solar-charged',
    name: 'Solar-Charged',
    desc: '+10% extra Vitality from morning quests',
    shortDesc: '+10% Vitality in AM',
  },
  {
    id: 'squad-kinship',
    name: 'Squad Kinship',
    desc: 'Emergency berries heal +15% instead of +10%',
    shortDesc: '+15% squad berry heal',
  },
];

export const BIOME_REGIONS: BiomeRegion[] = [
  {
    id: 'us-sierra',
    country: 'United States',
    biomeName: 'High Sierra',
    badgeLabel: 'US • High Sierra',
    climateLabel: 'Sequoia Mist • 6°C',
    weatherIcon: 'nights_stay',
    warRegionName: 'High Sierra Range',
    speciesIds: ['sierra-red-fox', 'california-condor'],
  },
  {
    id: 'india-cloud',
    country: 'India',
    biomeName: 'Cloud Forest',
    badgeLabel: 'India • Cloud Forest',
    climateLabel: 'Eastern Himalayas • 9°C',
    weatherIcon: 'foggy',
    warRegionName: 'Himalayan Highlands',
    speciesIds: ['clouded-leopard', 'malabar-civet'],
  },
  {
    id: 'mexico-xochimilco',
    country: 'Mexico',
    biomeName: 'Xochimilco',
    badgeLabel: 'Mexico • Xochimilco',
    climateLabel: 'Floating Canals • 14°C',
    weatherIcon: 'water_drop',
    warRegionName: 'Xochimilco Canals',
    speciesIds: ['xochimilco-axolotl', 'vaquita-porpoise'],
  },
  {
    id: 'japan-kushiro',
    country: 'Japan',
    biomeName: 'Kushiro Marsh',
    badgeLabel: 'Japan • Kushiro',
    climateLabel: 'Misty Marshlands • 4°C',
    weatherIcon: 'ac_unit',
    warRegionName: 'Kushiro Basin',
    speciesIds: ['red-crowned-crane', 'iriomote-cat'],
  },
  {
    id: 'madagascar-spiny',
    country: 'Madagascar',
    biomeName: 'Spiny Forest',
    badgeLabel: 'Madagascar • Spiny',
    climateLabel: 'Baobab Twilight • 22°C',
    weatherIcon: 'wb_twilight',
    warRegionName: 'Baobab & Spiny Belt',
    speciesIds: ['aye-aye', 'silky-sifaka'],
  },
  {
    id: 'australia-dryandra',
    country: 'Australia',
    biomeName: 'Wandoo Bush',
    badgeLabel: 'Australia • Dryandra',
    climateLabel: 'Wandoo Woodland • 19°C',
    weatherIcon: 'park',
    warRegionName: 'Dryandra Woodlands',
    speciesIds: ['numbat', 'gilberts-potoroo'],
  },
];

export const ENDEMIC_SPECIES: Record<string, EndemicSpecies> = {
  'sierra-red-fox': {
    id: 'sierra-red-fox',
    name: 'Sierra Red Fox',
    shortName: 'Sierra Red Fox',
    biomeId: 'us-sierra',
    summary: 'High-altitude twilight runner • Swift streak keeper',
    lore: 'Subalpine twilight forager of the High Sierra snowline. Gains momentum from evening deep-work sessions.',
    imageUrl: STITCH_IMAGES.sierraRedFox,
    fallbackGradient: 'linear-gradient(180deg, #0f172a 0%, #1e3a5f 48%, #38bdf8 85%, #e0f2fe 100%)',
    icon: 'pets',
  },
  'california-condor': {
    id: 'california-condor',
    name: 'California Condor',
    shortName: 'California Condor',
    biomeId: 'us-sierra',
    summary: 'Canyon thermal glider • High endurance ceiling',
    lore: 'Ancient ridge-soarer of Sierra granite cliffs. Sustained daily habits lift its wingspan into Apex flight.',
    imageUrl: STITCH_IMAGES.sierraRedFox,
    fallbackGradient: 'linear-gradient(180deg, #1e293b 0%, #334155 50%, #f59e0b 95%)',
    icon: 'flutter_dash',
  },
  'clouded-leopard': {
    id: 'clouded-leopard',
    name: 'Clouded Leopard',
    shortName: 'Clouded Leopard',
    biomeId: 'india-cloud',
    summary: 'Marbled canopy climber • High GP ceiling',
    lore: 'Elusive marbled-jade climber of the Eastern Himalayas. Thrives on deep-focus streaks and quiet consistency.',
    imageUrl: STITCH_IMAGES.cloudedLeopard,
    fallbackGradient: 'linear-gradient(180deg, #064e3b 0%, #047857 52%, #34d399 88%, #fef3c7 100%)',
    icon: 'pets',
  },
  'malabar-civet': {
    id: 'malabar-civet',
    name: 'Malabar Large-Spotted Civet',
    shortName: 'Malabar Civet',
    biomeId: 'india-cloud',
    summary: 'Nocturnal Ghats guardian • Resilient',
    lore: 'Critically rare nocturnal forest dweller of the Western Ghats. Quiet, steady, and resilient.',
    imageUrl: STITCH_IMAGES.cloudedLeopard,
    fallbackGradient: 'linear-gradient(180deg, #052e16 0%, #065f46 55%, #10b981 95%)',
    icon: 'forest',
  },
  'xochimilco-axolotl': {
    id: 'xochimilco-axolotl',
    name: 'Xochimilco Axolotl',
    shortName: 'Axolotl',
    biomeId: 'mexico-xochimilco',
    summary: 'Canal sanctuary salamander • Fast vitality recovery',
    lore: 'Bioluminescent water guardian of ancient chinampa canals. Regenerates Vitality rapidly when cared for by a squad.',
    imageUrl: STITCH_IMAGES.xochimilcoAxolotl,
    fallbackGradient: 'linear-gradient(180deg, #082f49 0%, #0e7490 52%, #2dd4bf 92%)',
    icon: 'water',
  },
  'vaquita-porpoise': {
    id: 'vaquita-porpoise',
    name: 'Vaquita Marina',
    shortName: 'Vaquita',
    biomeId: 'mexico-xochimilco',
    summary: 'Rare coastal sentinel • High squad synergy',
    lore: 'Gentle estuarine navigator needing vigilant daily protection from missed streaks.',
    imageUrl: STITCH_IMAGES.xochimilcoAxolotl,
    fallbackGradient: 'linear-gradient(180deg, #0c4a6e 0%, #0284c7 60%, #7dd3fc 95%)',
    icon: 'waves',
  },
  'red-crowned-crane': {
    id: 'red-crowned-crane',
    name: 'Red-Crowned Crane',
    shortName: 'Red-Crowned Crane',
    biomeId: 'japan-kushiro',
    summary: 'Winter reed dancer • Precision focus bonus',
    lore: 'Silver-plumed sentinel of misty Hokkaido marshlands. Rewards disciplined focus intervals.',
    imageUrl: STITCH_IMAGES.redCrownedCrane,
    fallbackGradient: 'linear-gradient(180deg, #1e293b 0%, #475569 50%, #cbd5e1 92%)',
    icon: 'flutter_dash',
  },
  'iriomote-cat': {
    id: 'iriomote-cat',
    name: 'Iriomote Wildcat',
    shortName: 'Iriomote Cat',
    biomeId: 'japan-kushiro',
    summary: 'Subtropical twilight stalker • Agile streak saver',
    lore: 'Island-endemic forest feline tuned to quiet twilight routines.',
    imageUrl: STITCH_IMAGES.cloudedLeopard,
    fallbackGradient: 'linear-gradient(180deg, #14532d 0%, #15803d 55%, #86efac 95%)',
    icon: 'pets',
  },
  'aye-aye': {
    id: 'aye-aye',
    name: 'Madagascar Aye-Aye',
    shortName: 'Aye-Aye',
    biomeId: 'madagascar-spiny',
    summary: 'Nocturnal canopy listener • Bonus night GP',
    lore: 'Singular twilight explorer of spiny baobab forests. Excels when quests finish under starlight.',
    imageUrl: STITCH_IMAGES.sierraRedFox,
    fallbackGradient: 'linear-gradient(180deg, #3b0764 0%, #6b21a8 50%, #f97316 95%)',
    icon: 'nights_stay',
  },
  'silky-sifaka': {
    id: 'silky-sifaka',
    name: 'Silky Sifaka',
    shortName: 'Silky Sifaka',
    biomeId: 'madagascar-spiny',
    summary: 'Pearl-furred cloud leaper • High social vitality',
    lore: 'Luminous guardian of high-canopy mist ridges with deep affinity for squad support.',
    imageUrl: STITCH_IMAGES.cloudedLeopard,
    fallbackGradient: 'linear-gradient(180deg, #1e1b4b 0%, #4338ca 55%, #fde68a 95%)',
    icon: 'park',
  },
  numbat: {
    id: 'numbat',
    name: 'Dryandra Numbat',
    shortName: 'Numbat',
    biomeId: 'australia-dryandra',
    summary: 'Daylight woodland sprinter • Morning quest boost',
    lore: 'Banded diurnal marsupial of Western Australian wandoo woodlands. Thrives on morning routines.',
    imageUrl: STITCH_IMAGES.sierraRedFox,
    fallbackGradient: 'linear-gradient(180deg, #431407 0%, #9a3412 52%, #fb923c 92%)',
    icon: 'wb_sunny',
  },
  'gilberts-potoroo': {
    id: 'gilberts-potoroo',
    name: "Gilbert's Potoroo",
    shortName: 'Potoroo',
    biomeId: 'australia-dryandra',
    summary: 'Rare heathland forager • Steady vitality shield',
    lore: 'One of the rarest mammals on Earth, thriving through meticulous daily stewardship.',
    imageUrl: STITCH_IMAGES.sierraRedFox,
    fallbackGradient: 'linear-gradient(180deg, #3f2e1d 0%, #78552b 55%, #d6b88d 95%)',
    icon: 'eco',
  },
};

export const EVOLUTION_STAGES = [
  { id: 'hatch', label: 'Hatch', stageTitle: 'Hatchling', minGp: 0, nextGp: 75 },
  { id: 'cub', label: 'Cub', stageTitle: 'Baby Cub', minGp: 75, nextGp: 150 },
  { id: 'scarf', label: 'Scarf', stageTitle: 'Juvenile', minGp: 150, nextGp: 380 },
  { id: 'crown', label: 'Crown', stageTitle: 'Adult Crown', minGp: 380, nextGp: 600 },
  { id: 'apex', label: 'Apex', stageTitle: 'Apex Guardian', minGp: 600, nextGp: 900 },
];

export function getEvolutionStage(gp: number) {
  let stageIndex = 0;
  for (let i = 0; i < EVOLUTION_STAGES.length; i++) {
    if (gp >= EVOLUTION_STAGES[i].minGp) {
      stageIndex = i;
    }
  }
  return {
    stageIndex,
    stageNumber: stageIndex + 1,
    totalStages: EVOLUTION_STAGES.length,
    current: EVOLUTION_STAGES[stageIndex],
    nextThreshold: EVOLUTION_STAGES[stageIndex].nextGp,
    prevThreshold: EVOLUTION_STAGES[stageIndex].minGp,
  };
}

export function getVitalityMood(vitality: number) {
  if (vitality >= 80) return 'Thriving';
  if (vitality >= 55) return 'Steady';
  if (vitality >= 30) return 'Vulnerable';
  return 'Critical';
}

export const DEFAULT_SANCTUARY_STATE: SanctuaryState = {
  guardianName: 'Aarav',
  petName: 'Ember',
  dayCount: 12,
  streakDays: 12,
  biomeId: 'us-sierra',
  speciesId: 'sierra-red-fox',
  traitId: 'nocturnal-trait',
  vitality: 84,
  gp: 240,
  berries: 45,
  shieldActive: false,
  quests: [
    {
      id: 'q-1',
      title: 'Ship 1 GitHub Commit',
      subtitle: 'Verified via GitHub API',
      gpReward: 25,
      completed: true,
      verifiedTag: 'Verified via GitHub API',
    },
    {
      id: 'q-2',
      title: 'Deep Work 45m',
      subtitle: 'Focus Timer Eligible (1.5x GP)',
      gpReward: 38,
      completed: false,
      focusEligible: true,
    },
    {
      id: 'q-3',
      title: 'Walk 8,000 Steps',
      subtitle: 'Google Fit Sync (6,420 / 8,000)',
      gpReward: 25,
      completed: false,
    },
    {
      id: 'q-4',
      title: 'Read 15 Pages',
      subtitle: 'Optional Squad Proof Snapshot',
      gpReward: 25,
      completed: false,
    },
  ],
  bonusDone: false,
  focusTimerSeconds: 24 * 60 + 18,
  focusTimerRunning: false,
  xoloVitality: 18,
  xoloRescued: false,
  arenaStandings: [
    {
      id: 'arena-1',
      guardianAndPet: 'Tenzin & Kora',
      biome: 'Himalayas',
      biomeId: 'india-cloud',
      gp: 310,
      berrySent: false,
    },
    {
      id: 'arena-2',
      guardianAndPet: 'Ananya & Raja',
      biome: 'Sundarbans',
      biomeId: 'india-cloud',
      gp: 265,
      berrySent: false,
    },
    {
      id: 'arena-3',
      guardianAndPet: 'Maya & Sol',
      biome: 'High Sierra',
      biomeId: 'us-sierra',
      gp: 255,
      berrySent: false,
    },
    {
      id: 'arena-4',
      guardianAndPet: 'Liam & Ridge',
      biome: 'High Sierra',
      biomeId: 'us-sierra',
      gp: 215,
      berrySent: false,
    },
  ],
};

export const STATIC_SQUAD_MEMBERS: SquadMember[] = [
  {
    id: 'sq-tenzin',
    guardian: 'Tenzin',
    petName: 'Kora',
    species: 'Clouded Leopard',
    regionLabel: 'India',
    stageLabel: 'Adult Crown',
    gp: 310,
    vitality: 96,
  },
  {
    id: 'sq-kenji',
    guardian: 'Kenji',
    petName: 'Tsuru',
    species: 'Red-Crowned Crane',
    regionLabel: 'Japan',
    stageLabel: 'Adult Crown',
    gp: 265,
    vitality: 90,
  },
];

export const BIOME_WAR_STANDINGS: BiomeWarStanding[] = [
  {
    id: 'war-himalayas',
    regionName: '1. Himalayan Highlands',
    gp: 48920,
    progressPct: 84,
    colorTone: 'primary',
  },
  {
    id: 'war-deccan',
    regionName: '2. Deccan & Sundarbans',
    gp: 44180,
    progressPct: 76,
    colorTone: 'secondary',
  },
  {
    id: 'war-nordic',
    regionName: '3. Nordic Tundra',
    gp: 39540,
    progressPct: 68,
    colorTone: 'tertiary',
  },
];

export const MEMORIAL_RECORDS: MemorialRecord[] = [
  {
    id: 'mem-tsuru',
    petName: 'Tsuru',
    species: 'Red-Crowned Crane',
    stage: 'Juvenile',
    biome: 'Japan (Kushiro Marshlands)',
    survivedDays: 9,
    totalGp: 185,
    traitName: 'Nocturnal Trait',
    cause: 'Three missed days drained Vitality to zero.',
    imageUrl: STITCH_IMAGES.redCrownedCrane,
    isSpotlight: true,
  },
  {
    id: 'mem-pip',
    petName: 'Pip',
    species: 'Atlantic Puffin',
    stage: 'Juvenile',
    biome: 'Nordic Tundra',
    survivedDays: 9,
    totalGp: 185,
    traitName: 'Solar-Charged Trait',
    cause: 'Vitality depleted to 0% after 3 missed days during travel.',
  },
  {
    id: 'mem-yara',
    petName: 'Yara',
    species: 'Amazon Jaguar',
    stage: 'Baby Cub',
    biome: 'Amazon Rainforest',
    survivedDays: 4,
    totalGp: 95,
    traitName: 'Hardy Mutation',
    cause: 'Vitality depleted to 0% from consecutive uncompleted quests.',
  },
];
