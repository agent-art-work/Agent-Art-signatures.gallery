import { createAnalytics } from './analytics.js';
import { galleryAnalytics } from './analyticsMarkup.js';

/** Guarded startup is independent of public markup or preference controls. */
export function bindAnalytics(document: Document, window: Window): void {
  let config = galleryAnalytics('');
  try { config = JSON.parse(document.getElementById('analytics-config')?.textContent ?? ''); }
  catch { /* Missing or malformed configuration stays disabled. */ }
  createAnalytics({ window, document, config });
}
