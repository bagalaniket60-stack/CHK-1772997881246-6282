import { initialAnnouncements } from './announcements';

const STORAGE_KEY = 'sgp_announcements_v1';

export function loadAnnouncements() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialAnnouncements;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return initialAnnouncements;
    return parsed;
  } catch {
    return initialAnnouncements;
  }
}

export function saveAnnouncements(announcements) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(announcements));
  } catch {
    // ignore quota / private mode issues
  }
}

