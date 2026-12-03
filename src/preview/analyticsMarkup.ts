import { HOME_PILOT_BINDING, HOME_PILOT_MODE, HOME_MEASUREMENT_MODE } from './homePilotBinding.js';
import { ANALYTICS_ORIGIN, type AnalyticsConfig } from './analytics.js';
export type GalleryAnalyticsOptions = AnalyticsConfig;
declare const __GALLERY_HOME_PILOT__: boolean;
declare const __GALLERY_HOME_MEASUREMENT__: boolean;
const homePilot = typeof __GALLERY_HOME_PILOT__ !== 'undefined' && __GALLERY_HOME_PILOT__ === true;
const homeMeasurement = typeof __GALLERY_HOME_MEASUREMENT__ !== 'undefined' && __GALLERY_HOME_MEASUREMENT__ === true;
// Owner-controlled source only. No activation from URL, preferences or env flags.
export function galleryAnalytics(publicOrigin: string): GalleryAnalyticsOptions {
  const pilot = homePilot && !homeMeasurement, ongoing = homeMeasurement && !homePilot;
  return { enabled: false, production: publicOrigin === ANALYTICS_ORIGIN, beaconToken: pilot || ongoing ? HOME_PILOT_BINDING.publicBeaconToken : '',
    manualRegionalModeQualified: false, documentBoundaryQualified: false, withdrawalQualified: false,
    regionEligible: false, documentPath: '', ...(pilot ? { homePilot: HOME_PILOT_MODE } : {}),
    ...(ongoing ? { homeMeasurement: HOME_MEASUREMENT_MODE } : {}) };
}
/** Inert request-bound configuration only; no public measurement settings. */
export function analyticsMarkup(config: GalleryAnalyticsOptions): string {
  const json = JSON.stringify(config).replace(/</g, '\\u003c');
  return `<script type="application/json" id="analytics-config">${json}</script>`;
}
