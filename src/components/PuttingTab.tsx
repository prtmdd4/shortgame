"use client";

import { useState } from "react";

export function PuttingTab() {
  const [paces, setPaces] = useState(0);
  const totalFeet = paces * 2;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-zinc-300 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900">Pace to Distance</h2>
        <p className="mt-1 text-sm text-zinc-700">
          Count your paces from the ball to the hole. One pace is about 2 feet.
        </p>

        <label className="mt-5 block">
          <span className="text-sm font-semibold text-zinc-800">
            Number of Paces
          </span>
          <input
            type="range"
            min={0}
            max={40}
            step={1}
            value={paces}
            onChange={(event) => setPaces(Number(event.target.value))}
            className="mt-3 h-4 w-full accent-emerald-700"
          />
        </label>

        <div className="mt-2 flex items-center justify-between text-sm font-semibold text-zinc-700">
          <span>0</span>
          <span>{paces} paces</span>
          <span>40</span>
        </div>

        <div className="mt-8 text-center">
          <p className="text-7xl font-black leading-none text-zinc-900">
            {totalFeet}
          </p>
          <p className="mt-2 text-base font-semibold text-zinc-700">
            Total Distance (ft)
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPaces(0)}
          className="mt-8 min-h-14 w-full rounded-xl bg-zinc-900 px-4 text-base font-semibold text-white"
        >
          Reset for Next Hole
        </button>
      </section>
    </div>
  );
}
