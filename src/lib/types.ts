export type SwingSize = "quarter" | "half" | "full";

export const SWING_LABELS: Record<SwingSize, string> = {
  quarter: "Quarter",
  half: "Half",
  full: "Full",
};

export interface SwingDistances {
  carry: number;
  rollout: number;
}

export interface ClubEntry {
  id: string;
  name: string;
  loft: number;
  swings: Record<SwingSize, SwingDistances>;
}

export interface AppPreferences {
  chokedUp: boolean;
}

export interface AppData {
  version: 1;
  clubs: ClubEntry[];
  preferences: AppPreferences;
}

export interface BackupFile {
  app: "short-game-master";
  version: 1;
  exportedAt: string;
  data: AppData;
}

export type Lie =
  | "Tight / Fairway"
  | "Standard Rough"
  | "Buried / Hardpan";

export type GreenRunway = "Short-Sided" | "Medium" | "Plenty of Green";

export type Slope = "Flat / Uphill" | "Downhill";

export interface ChippingRecommendation {
  release: string;
  title: string;
  setup: string;
}
