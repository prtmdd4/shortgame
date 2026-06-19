"use client";

import { useState } from "react";
import { BackupControls } from "@/components/BackupControls";
import { ChippingTab } from "@/components/ChippingTab";
import { PuttingTab } from "@/components/PuttingTab";
import { YardageMatrix } from "@/components/YardageMatrix";
import { useAppStorage } from "@/hooks/useAppStorage";

type TabId = "chipping" | "putting" | "yardages" | "backup";

const TABS: { id: TabId; label: string }[] = [
  { id: "chipping", label: "Chipping" },
  { id: "putting", label: "Putting" },
  { id: "yardages", label: "My Clubs" },
  { id: "backup", label: "Backup" },
];

export default function ShortGameApp() {
  const [activeTab, setActiveTab] = useState<TabId>("chipping");
  const { data, updateData, replaceData } = useAppStorage();

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900">
      <header className="sticky top-0 z-10 border-b border-zinc-300 bg-white px-4 py-4 shadow-sm">
        <h1 className="text-2xl font-black tracking-tight">Short Game Master</h1>
        <p className="mt-1 text-sm text-zinc-700">
          Fast on-course decisions. Your club data stays on this device.
        </p>
      </header>

      <nav className="sticky top-[88px] z-10 border-b border-zinc-300 bg-white px-2 py-2">
        <div className="grid grid-cols-4 gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-11 rounded-lg px-2 text-sm font-semibold ${
                activeTab === tab.id
                  ? "bg-emerald-700 text-white"
                  : "bg-zinc-100 text-zinc-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-lg px-4 py-5 pb-10">
        {activeTab === "chipping" ? <ChippingTab data={data} /> : null}
        {activeTab === "putting" ? <PuttingTab /> : null}
        {activeTab === "yardages" ? (
          <YardageMatrix data={data} onUpdate={updateData} />
        ) : null}
        {activeTab === "backup" ? (
          <BackupControls data={data} onImport={replaceData} />
        ) : null}
      </main>
    </div>
  );
}
