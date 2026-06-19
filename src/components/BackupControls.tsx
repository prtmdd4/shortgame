"use client";

import { useState } from "react";
import type { AppData } from "@/lib/types";
import { BACKUP_FILENAME_PREFIX, downloadBackup, importBackupFromFile } from "@/lib/backup";

interface BackupControlsProps {
  data: AppData;
  onImport: (data: AppData) => void;
}

export function BackupControls({ data, onImport }: BackupControlsProps) {
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExport = () => {
    downloadBackup(data);
    setError(null);
    setStatus("Backup downloaded. Look for a file named like short-game-master-backup-YYYY-MM-DD.json.");
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    try {
      const imported = await importBackupFromFile(file);
      onImport(imported);
      setError(null);
      setStatus(`Imported ${file.name} successfully.`);
    } catch (importError) {
      setStatus(null);
      setError(
        importError instanceof Error
          ? importError.message
          : "Could not import that backup file.",
      );
    }
  };

  return (
    <section className="rounded-2xl border border-zinc-300 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-bold text-zinc-900">Backup & Restore</h2>
      <p className="mt-2 text-sm leading-6 text-zinc-700">
        Export your club distances to a JSON file on your phone or computer. Import
        that file later to restore your setup.
      </p>
      <p className="mt-2 text-sm font-medium text-zinc-800">
        Your backup was probably named{" "}
        <span className="font-mono">{BACKUP_FILENAME_PREFIX}-YYYY-MM-DD.json</span>.
      </p>

      <div className="mt-4 grid gap-3">
        <button
          type="button"
          onClick={handleExport}
          className="min-h-12 rounded-xl bg-emerald-700 px-4 text-base font-semibold text-white"
        >
          Export Backup
        </button>

        <label className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-zinc-400 bg-zinc-50 px-4 text-base font-semibold text-zinc-900">
          Import Backup
          <input
            type="file"
            accept="application/json,.json"
            onChange={handleImport}
            className="hidden"
          />
        </label>
      </div>

      {status ? (
        <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
          {status}
        </p>
      ) : null}

      {error ? (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}
    </section>
  );
}
