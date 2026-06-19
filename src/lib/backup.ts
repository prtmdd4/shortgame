import type { AppData, BackupFile } from "./types";
import { AVAILABLE_CLUBS, createDefaultAppData } from "./storage";

export const BACKUP_FILENAME_PREFIX = "short-game-master-backup";

export function formatBackupFilename(date = new Date()): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${BACKUP_FILENAME_PREFIX}-${yyyy}-${mm}-${dd}.json`;
}

export function createBackupPayload(data: AppData): BackupFile {
  return {
    app: "short-game-master",
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function downloadBackup(data: AppData): void {
  const payload = createBackupPayload(data);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = formatBackupFilename();
  anchor.click();
  URL.revokeObjectURL(url);
}

function isValidAppData(value: unknown): value is AppData {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as AppData;
  if (candidate.version !== 1 || !Array.isArray(candidate.clubs)) {
    return false;
  }

  return candidate.clubs.every(
    (club) =>
      typeof club.id === "string" &&
      typeof club.name === "string" &&
      (typeof club.loft === "number" || club.loft === undefined) &&
      club.swings &&
      typeof club.swings.quarter?.carry === "number" &&
      typeof club.swings.quarter?.rollout === "number" &&
      typeof club.swings.half?.carry === "number" &&
      typeof club.swings.half?.rollout === "number" &&
      typeof club.swings.full?.carry === "number" &&
      typeof club.swings.full?.rollout === "number",
  );
}

export function parseBackupFile(raw: string): AppData {
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("That file is not valid JSON.");
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("That file is not a Short Game Master backup.");
  }

  const backup = parsed as Partial<BackupFile>;

  if (backup.app !== "short-game-master" || backup.version !== 1) {
    throw new Error("That file is not a Short Game Master backup.");
  }

  if (!isValidAppData(backup.data)) {
    throw new Error("The backup file is missing required club distance data.");
  }

  return {
    ...backup.data,
    clubs: backup.data.clubs.map((club) => ({
      ...club,
      loft:
        club.loft ??
        AVAILABLE_CLUBS.find((availableClub) => availableClub.id === club.id)
          ?.loft ??
        56,
    })),
  };
}

export async function importBackupFromFile(file: File): Promise<AppData> {
  const text = await file.text();
  return parseBackupFile(text);
}

export function getDefaultDataForFirstRun(): AppData {
  return createDefaultAppData();
}
