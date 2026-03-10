import { initialRequests } from './requests';

const STORAGE_KEY = 'sgp_requests_v1';

export function loadRequests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialRequests;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return initialRequests;
    return parsed;
  } catch {
    return initialRequests;
  }
}

export function saveRequests(requests) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  } catch {
    // ignore quota / private mode issues
  }
}

