import type { AppData, ClubEntry, SwingSize } from "./types";

export const STORAGE_KEY = "short-game-master-data";

const SWING_SIZES: SwingSize[] = ["quarter", "half", "full"];

export const AVAILABLE_CLUBS: Pick<ClubEntry, "id" | "name" | "loft">[] = [
  { id: "pitch-46", name: "Pitching Wedge", loft: 46 },
  { id: "wedge-48", name: "48° Wedge", loft: 48 },
  { id: "gap-50", name: "50° Gap", loft: 50 },
  { id: "gap-52", name: "52° Gap", loft: 52 },
  { id: "wedge-54", name: "54° Wedge", loft: 54 },
  { id: "sand-56", name: "56° Sand", loft: 56 },
  { id: "wedge-58", name: "58° Wedge", loft: 58 },
  { id: "lob-60", name: "60° Lob", loft: 60 },
  { id: "lob-62", name: "62° Lob", loft: 62 },
];

function createSwingDefaults(
  quarter: number,
  half: number,
  full: number,
): ClubEntry["swings"] {
  return {
    quarter: { carry: quarter, rollout: 0 },
    half: { carry: half, rollout: 0 },
    full: { carry: full, rollout: 0 },
  };
}

function estimateCarryDefaults(loft: number): ClubEntry["swings"] {
  const full = Math.max(20, Math.round(100 - (loft - 46) * 3.75));
  return createSwingDefaults(
    Math.round(full * 0.38),
    Math.round(full * 0.68),
    full,
  );
}

export function createClubFromTemplate(
  template: Pick<ClubEntry, "id" | "name" | "loft">,
): ClubEntry {
  return {
    ...template,
    swings: estimateCarryDefaults(template.loft),
  };
}

export function createDefaultClubs(): ClubEntry[] {
  const defaultIds = new Set(["pitch-46", "wedge-54", "wedge-58"]);
  return AVAILABLE_CLUBS.filter((club) => defaultIds.has(club.id)).map(
    createClubFromTemplate,
  );
}

export function createDefaultAppData(): AppData {
  return {
    version: 1,
    clubs: createDefaultClubs(),
    preferences: { chokedUp: false },
  };
}

function normalizeAppData(data: AppData): AppData {
  return {
    ...data,
    preferences: {
      chokedUp: data.preferences?.chokedUp ?? false,
    },
    clubs: data.clubs.map((club) => ({
      ...club,
      loft:
        club.loft ??
        AVAILABLE_CLUBS.find((availableClub) => availableClub.id === club.id)
          ?.loft ??
        56,
    })),
  };
}

export function readStoredData(): AppData | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as AppData;
    if (parsed?.version !== 1 || !Array.isArray(parsed.clubs)) {
      return null;
    }

    return normalizeAppData(parsed);
  } catch {
    return null;
  }
}

export function writeStoredData(data: AppData): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function totalDistance(carry: number, rollout: number): number {
  return carry + rollout;
}

export function applyGripModifier(
  carry: number,
  chokedUp: boolean,
  modifier = 4,
): number {
  return Math.max(0, carry - (chokedUp ? modifier : 0));
}

export { SWING_SIZES };
