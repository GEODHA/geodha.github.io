// Ward dashboards at /dashboard/:slug — wards with a daily wet waste pickup
// map published by the app backend (geodha_public_truck_maps). The backend only
// publishes the wards in its MAP_WARDS list; until a ward is added there, its
// pickup map here stays empty.
// Slug: "b" + corporation initial + "cc-" + official ward number,
// e.g. bscc-31 = Bengaluru South City Corporation, ward 31.

import padmanabhaNagarBbmp from '../../data/bbmp-ward-182.json';
import { KASAVANAHALLI_CAMPAIGN } from './wardCampaigns';
import type { WardCampaign } from './wardCampaigns';

/**
 * Several GBA wards tracked together because they were one BBMP ward, so
 * residents may still go by the old ward's limits. The page then covers all of
 * them and leaves out the numbers. The backend must list the same wards as
 * `extraWards` of this one in MAP_WARDS, so its pickup map includes them.
 */
export interface WardArea {
  /** The other GBA wards covered, besides the dashboard's own. */
  otherWards: { wardNum: number; nameHi: string }[];
  /** Outline of the former BBMP ward. */
  bbmpWard: GeoJSON.Feature<GeoJSON.Polygon>;
}

export interface WardDashboard {
  /** Backend key, `{zone}_{wardNumber}` — matches the docs' `wardKey`. */
  wardKey: string;
  /** Site-wide GBA ward key (WARD_PROPS / ?ward= on /dashboard). */
  wardNum: number;
  /** Hindi ward name (Kannada and English come from the boundary data). */
  nameHi:  string;
  /** Campaign summary shown above the daily map (fixed figures). */
  campaign?: WardCampaign;
  /**
   * Last day whose "% collected" is shown. After it residents were asked to
   * report only missed pickups, so collected shares aren't meaningful.
   */
  pctUntil?: string;
  /**
   * Last day whose stored map can be picked; omit to offer them all. After it
   * only the newest day is shown, live from its pins; days in between aren't.
   */
  archiveUntil?: string;
  /** Set for a dashboard that covers a former BBMP ward. */
  area?: WardArea;
}

export const WARD_DASHBOARDS: Record<string, WardDashboard> = {
  'bscc-31': { wardKey: 'South_31', wardNum: 216, nameHi: 'कसवनहल्ली', campaign: KASAVANAHALLI_CAMPAIGN, pctUntil: '2026-11-10', archiveUntil: '2026-11-30' },
  // Former BBMP ward 182 (Padmanabha Nagar) is now split between South 1 (41%
  // of its area), 6 (34%) and 2 (24%); every other ward has under 0.5%.
  'bscc-1': {
    wardKey: 'South_1', wardNum: 186, nameHi: 'पद्मनाभनगर',
    area: {
      otherWards: [
        { wardNum: 187, nameHi: 'कदिरेनहल्ली' },
        { wardNum: 191, nameHi: 'गौडनपाल्या' },
      ],
      bbmpWard: padmanabhaNagarBbmp as unknown as WardArea['bbmpWard'],
    },
  },
};
