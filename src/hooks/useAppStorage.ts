"use client";

import { useCallback, useState } from "react";
import type { AppData } from "@/lib/types";
import {
  createDefaultAppData,
  readStoredData,
  writeStoredData,
} from "@/lib/storage";

function readData(): AppData {
  return readStoredData() ?? createDefaultAppData();
}

export function useAppStorage() {
  const [data, setData] = useState<AppData>(readData);

  const updateData = useCallback((updater: (current: AppData) => AppData) => {
    setData((current) => {
      const next = updater(current);
      writeStoredData(next);
      return next;
    });
  }, []);

  const replaceData = useCallback((next: AppData) => {
    setData(next);
    writeStoredData(next);
  }, []);

  return {
    data,
    updateData,
    replaceData,
  };
}
