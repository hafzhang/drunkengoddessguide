/**
 * Single source of truth for facts about the game.
 *
 * Everything a page renders comes from here, so a re-check only has to be done
 * once. `status: 'pending'` keeps a claim from being presented as confirmed.
 *
 * Fill these in after in-game / store-page verification:
 *  - price.regional / launch discount
 *  - endingCount.value
 *  - achievements list
 */

export type Status = 'verified' | 'pending';

export const game = {
  title: 'Drunken Goddess Reflux',
  aliases: ['PUKEY GODDESS SHOT TRICK', 'WHO YOU'],
  developer: 'Alliance Arts',
  releaseDate: {
    value: 'December 8, 2026',
    status: 'verified' as Status,
    source: 'Steam store page',
  },
  price: {
    value: 'HK$27.00',
    status: 'pending' as Status,
    source: 'Steam list price at time of writing',
    note: 'Regional prices and launch discount still to be re-checked.',
  },
  platforms: {
    value: 'PC (Steam)',
    status: 'verified' as Status,
    source: 'Steam store page',
  },
  endings: {
    // No single number is confirmed yet: sources currently claim 7, 10 and 11.
    value: null,
    status: 'pending' as Status,
    source: 'In-game verification',
  },
};

/** Four-digit year is enough for the homepage cards; full labels live in the guide. */
export const infoCards = [
  {
    label: 'Release date',
    value: game.releaseDate.value,
    note: 'PC via Steam',
    href: null,
    status: game.releaseDate.status,
  },
  {
    label: 'Price',
    value: game.price.value,
    note: 'Steam list price — regional pricing may differ',
    href: null,
    status: game.price.status,
  },
  {
    label: 'Platforms',
    value: game.platforms.value,
    note: 'Store page listing',
    href: null,
    status: game.platforms.status,
  },
  {
    label: 'Endings',
    value: 'Multiple — see the guide',
    note: 'Guide sources disagree; we are counting in-game',
    href: '/endings/all-endings-guide/',
    status: 'pending' as Status,
  },
];

/**
 * The claims the /endings/ page reconciles. Wording is quoted as each source
 * presents it; `counts` is our reading of what the number appears to include.
 */
export const endingClaims = [
  {
    claim: '7 endings',
    source: 'drunkengoddessreflux.quest',
    counts: 'Main endings only',
    status: 'pending' as Status,
  },
  {
    claim: 'All seven endings / 7 routes',
    source: 'drunkengoddessreflux-guide.wiki',
    counts: 'Endings and routes mixed in one number',
    status: 'pending' as Status,
  },
  {
    claim: '11 endings',
    source: 'drunkengoddessrefluxgame.wiki',
    counts: 'Likely includes ruin variants',
    status: 'pending' as Status,
  },
  {
    claim: 'All 10 endings',
    source: 'A Steam community achievement guide',
    counts: 'Tied to achievements rather than cutscenes',
    status: 'pending' as Status,
  },
];

export interface EndingEntry {
  order: number;
  name: string;
  trigger: string;
  missable: boolean;
}

/**
 * Populate only from a verified playthrough. An empty list renders a
 * verification notice instead of an invented table.
 */
export const endings: EndingEntry[] = [];

export interface AchievementEntry {
  order: number;
  name: string;
  condition: string;
  missable: boolean;
}

/**
 * The list is widely quoted as 35 entries. Count and confirm each one in-game
 * before adding it here — if the total is not 35, the URL and target keyword
 * have to change too.
 */
export const achievements: AchievementEntry[] = [];
export const achievementsClaimedTotal = 35;

export interface FaqItem {
  q: string;
  a: string;
}
