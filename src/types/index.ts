// ─── Rocket ──────────────────────────────────────────────────────────────────

export interface Thrust {
  kN: number;
  lbf: number;
}

export interface Dimensions {
  meters: number | null;
  feet: number | null;
}

export interface PayloadWeight {
  id: string;
  name: string;
  kg: number;
  lb: number;
}

export interface RocketFirstStage {
  reusable: boolean;
  engines: number;
  fuel_amount_tons: number;
  burn_time_sec: number | null;
  thrust_sea_level: Thrust;
  thrust_vacuum: Thrust;
}

export interface RocketSecondStage {
  reusable: boolean;
  engines: number;
  fuel_amount_tons: number;
  burn_time_sec: number | null;
  thrust: Thrust;
  payloads: {
    option_1: string;
    composite_fairing: {
      height: Dimensions;
      diameter: Dimensions;
    };
  };
}

export interface RocketEngines {
  number: number;
  type: string;
  version: string;
  layout: string | null;
  isp: { sea_level: number; vacuum: number };
  engine_loss_max: number | null;
  propellant_1: string;
  propellant_2: string;
  thrust_sea_level: Thrust;
  thrust_vacuum: Thrust;
  thrust_to_weight: number;
}

export interface Rocket {
  id: string;
  name: string;
  type: string;
  active: boolean;
  stages: number;
  boosters: number;
  cost_per_launch: number;
  success_rate_pct: number;
  first_flight: string;
  country: string;
  company: string;
  height: Dimensions;
  diameter: Dimensions;
  mass: { kg: number; lb: number };
  payload_weights: PayloadWeight[];
  first_stage: RocketFirstStage;
  second_stage: RocketSecondStage;
  engines: RocketEngines;
  landing_legs: { number: number; material: string | null };
  flickr_images: string[];
  wikipedia: string;
  description: string;
}

// ─── Launch ───────────────────────────────────────────────────────────────────

export interface LaunchLinks {
  patch: { small: string | null; large: string | null };
  reddit: {
    campaign: string | null;
    launch: string | null;
    media: string | null;
    recovery: string | null;
  };
  flickr: { small: string[]; original: string[] };
  presskit: string | null;
  webcast: string | null;
  youtube_id: string | null;
  article: string | null;
  wikipedia: string | null;
}

export interface LaunchCore {
  core: string | null;
  flight: number | null;
  gridfins: boolean | null;
  legs: boolean | null;
  reused: boolean | null;
  landing_attempt: boolean | null;
  landing_success: boolean | null;
  landing_type: string | null;
  landpad: string | null;
}

export interface LaunchFailure {
  time: number;
  altitude: number | null;
  reason: string;
}

export interface Launch {
  id: string;
  flight_number: number;
  name: string;
  date_utc: string;
  date_unix: number;
  date_local: string;
  date_precision: 'half' | 'quarter' | 'year' | 'month' | 'day' | 'hour';
  static_fire_date_utc: string | null;
  static_fire_date_unix: number | null;
  tdb: boolean;
  net: boolean;
  window: number | null;
  rocket: string | null;
  success: boolean | null;
  failures: LaunchFailure[];
  upcoming: boolean;
  details: string | null;
  fairings: {
    reused: boolean | null;
    recovery_attempt: boolean | null;
    recovered: boolean | null;
    ships: string[];
  } | null;
  crew: Array<{ crew: string; role: string }>;
  ships: string[];
  capsules: string[];
  payloads: string[];
  launchpad: string | null;
  cores: LaunchCore[];
  links: LaunchLinks;
  auto_update: boolean;
}

// ─── History ──────────────────────────────────────────────────────────────────

export interface HistoryEvent {
  id: string;
  title: string;
  event_date_utc: string;
  event_date_unix: number;
  details: string;
  links: { article: string | null };
}

// ─── Company ──────────────────────────────────────────────────────────────────

export interface Company {
  name: string;
  founder: string;
  founded: number;
  employees: number;
  vehicles: number;
  launch_sites: number;
  test_sites: number;
  ceo: string;
  cto: string;
  coo: string;
  cto_propulsion: string;
  valuation: number;
  headquarters: { address: string; city: string; state: string };
  links: {
    website: string;
    flickr: string;
    twitter: string;
    elon_twitter: string;
  };
  summary: string;
}

// ─── Launchpad ────────────────────────────────────────────────────────────────

export interface Launchpad {
  id: string;
  name: string;
  full_name: string;
  status: string;
  locality: string;
  region: string;
  timezone: string;
  latitude: number;
  longitude: number;
  launch_attempts: number;
  launch_successes: number;
  rockets: string[];
  launches: string[];
}

// ─── Crew ─────────────────────────────────────────────────────────────────────

export interface CrewMember {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'retired' | 'unknown';
  agency: string;
  image: string;
  wikipedia: string;
  launches: string[];
}

// ─── API State ────────────────────────────────────────────────────────────────

export interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
