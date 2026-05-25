import type {
  Rocket,
  Launch,
  HistoryEvent,
  Company,
  Launchpad,
  CrewMember,
} from '../types';

const BASE_V4 = 'https://api.spacexdata.com/v4';
const BASE_V5 = 'https://api.spacexdata.com/v5';

// Simple in-memory cache
const cache = new Map<string, { data: unknown; ts: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache<T>(url: string): Promise<T> {
  const cached = cache.get(url);
  if (cached && Date.now() - cached.ts < CACHE_TTL) {
    return cached.data as T;
  }

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }
  const data: T = await res.json();
  cache.set(url, { data, ts: Date.now() });
  return data;
}

// ─── Rockets ──────────────────────────────────────────────────────────────────

export const getRockets = (): Promise<Rocket[]> =>
  fetchWithCache<Rocket[]>(`${BASE_V4}/rockets`);

export const getRocketById = (id: string): Promise<Rocket> =>
  fetchWithCache<Rocket>(`${BASE_V4}/rockets/${id}`);

// ─── Launches ─────────────────────────────────────────────────────────────────

export const getAllLaunches = (): Promise<Launch[]> =>
  fetchWithCache<Launch[]>(`${BASE_V5}/launches`);

export const getPastLaunches = (): Promise<Launch[]> =>
  fetchWithCache<Launch[]>(`${BASE_V5}/launches/past`);

export const getUpcomingLaunches = (): Promise<Launch[]> =>
  fetchWithCache<Launch[]>(`${BASE_V5}/launches/upcoming`);

export const getLatestLaunch = (): Promise<Launch> =>
  fetchWithCache<Launch>(`${BASE_V5}/launches/latest`);

export const getNextLaunch = (): Promise<Launch> =>
  fetchWithCache<Launch>(`${BASE_V5}/launches/next`);

export const getLaunchById = (id: string): Promise<Launch> =>
  fetchWithCache<Launch>(`${BASE_V5}/launches/${id}`);

// ─── History ──────────────────────────────────────────────────────────────────

export const getHistory = (): Promise<HistoryEvent[]> =>
  fetchWithCache<HistoryEvent[]>(`${BASE_V4}/history`);

// ─── Company ──────────────────────────────────────────────────────────────────

export const getCompany = (): Promise<Company> =>
  fetchWithCache<Company>(`${BASE_V4}/company`);

// ─── Launchpads ───────────────────────────────────────────────────────────────

export const getLaunchpads = (): Promise<Launchpad[]> =>
  fetchWithCache<Launchpad[]>(`${BASE_V4}/launchpads`);

export const getLaunchpadById = (id: string): Promise<Launchpad> =>
  fetchWithCache<Launchpad>(`${BASE_V4}/launchpads/${id}`);

// ─── Crew ─────────────────────────────────────────────────────────────────────

export const getCrew = (): Promise<CrewMember[]> =>
  fetchWithCache<CrewMember[]>(`${BASE_V4}/crew`);

export const getCrewById = (id: string): Promise<CrewMember> =>
  fetchWithCache<CrewMember>(`${BASE_V4}/crew/${id}`);
