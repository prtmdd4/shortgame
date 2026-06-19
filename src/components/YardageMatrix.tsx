"use client";

import type { AppData, ClubEntry, SwingSize } from "@/lib/types";
import { SWING_LABELS } from "@/lib/types";
import {
  AVAILABLE_CLUBS,
  SWING_SIZES,
  applyGripModifier,
  createClubFromTemplate,
  totalDistance,
} from "@/lib/storage";

interface YardageMatrixProps {
  data: AppData;
  onUpdate: (updater: (current: AppData) => AppData) => void;
}

function updateClubSwing(
  clubs: ClubEntry[],
  clubId: string,
  swing: SwingSize,
  field: "carry" | "rollout",
  value: number,
): ClubEntry[] {
  return clubs.map((club) => {
    if (club.id !== clubId) {
      return club;
    }

    return {
      ...club,
      swings: {
        ...club.swings,
        [swing]: {
          ...club.swings[swing],
          [field]: value,
        },
      },
    };
  });
}

export function YardageMatrix({ data, onUpdate }: YardageMatrixProps) {
  const chokedUp = data.preferences.chokedUp;
  const selectedClubIds = new Set(data.clubs.map((club) => club.id));

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-zinc-900">My Clubs</h2>
        <p className="mt-1 text-sm text-zinc-700">
          Choose the wedges you actually carry, then enter carry and rollout for
          each swing. Changes save automatically on this device.
        </p>
      </div>

      <section className="rounded-2xl border border-zinc-300 bg-white p-4 shadow-sm">
        <h3 className="text-base font-bold text-zinc-900">Select Your Clubs</h3>
        <p className="mt-1 text-sm text-zinc-700">
          Tap a club to include or remove it from your on-course recommendations.
        </p>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {AVAILABLE_CLUBS.map((clubTemplate) => {
            const isSelected = selectedClubIds.has(clubTemplate.id);

            return (
              <button
                key={clubTemplate.id}
                type="button"
                onClick={() =>
                  onUpdate((current) => {
                    const alreadySelected = current.clubs.some(
                      (club) => club.id === clubTemplate.id,
                    );

                    if (alreadySelected) {
                      return {
                        ...current,
                        clubs: current.clubs.filter(
                          (club) => club.id !== clubTemplate.id,
                        ),
                      };
                    }

                    return {
                      ...current,
                      clubs: [
                        ...current.clubs,
                        createClubFromTemplate(clubTemplate),
                      ].sort((a, b) => a.loft - b.loft),
                    };
                  })
                }
                className={`min-h-12 rounded-xl px-2 text-sm font-bold ${
                  isSelected
                    ? "bg-emerald-700 text-white"
                    : "border border-zinc-300 bg-zinc-50 text-zinc-900"
                }`}
              >
                {clubTemplate.name}
              </button>
            );
          })}
        </div>

        {data.clubs.length === 0 ? (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900">
            Select at least one club so the Chipping tab can recommend what to
            use.
          </p>
        ) : null}
      </section>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() =>
            onUpdate((current) => ({
              ...current,
              preferences: { chokedUp: false },
            }))
          }
          className={`min-h-12 rounded-xl px-3 text-sm font-semibold ${
            !chokedUp
              ? "bg-zinc-900 text-white"
              : "border border-zinc-300 bg-white text-zinc-900"
          }`}
        >
          Standard Full
        </button>
        <button
          type="button"
          onClick={() =>
            onUpdate((current) => ({
              ...current,
              preferences: { chokedUp: true },
            }))
          }
          className={`min-h-12 rounded-xl px-3 text-sm font-semibold ${
            chokedUp
              ? "bg-zinc-900 text-white"
              : "border border-zinc-300 bg-white text-zinc-900"
          }`}
        >
          Choked Up (-4 yds)
        </button>
      </div>

      {data.clubs.map((club) => (
        <article
          key={club.id}
          className="rounded-2xl border border-zinc-300 bg-white p-4 shadow-sm"
        >
          <h3 className="text-base font-bold text-zinc-900">{club.name}</h3>

          <div className="mt-3 space-y-4">
            {SWING_SIZES.map((swing) => {
              const distances = club.swings[swing];
              const adjustedCarry = applyGripModifier(
                distances.carry,
                chokedUp,
              );
              const adjustedTotal = totalDistance(
                adjustedCarry,
                distances.rollout,
              );

              return (
                <div key={swing} className="rounded-xl bg-zinc-50 p-3">
                  <p className="text-sm font-semibold uppercase tracking-wide text-zinc-700">
                    {SWING_LABELS[swing]} Swing
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-medium text-zinc-600">
                        Carry (yds)
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={200}
                        inputMode="numeric"
                        value={distances.carry}
                        onChange={(event) =>
                          onUpdate((current) => ({
                            ...current,
                            clubs: updateClubSwing(
                              current.clubs,
                              club.id,
                              swing,
                              "carry",
                              Number(event.target.value) || 0,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-3 text-lg font-bold text-zinc-900"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-zinc-600">
                        Rollout (yds)
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={200}
                        inputMode="numeric"
                        value={distances.rollout}
                        onChange={(event) =>
                          onUpdate((current) => ({
                            ...current,
                            clubs: updateClubSwing(
                              current.clubs,
                              club.id,
                              swing,
                              "rollout",
                              Number(event.target.value) || 0,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-3 text-lg font-bold text-zinc-900"
                      />
                    </label>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-white px-2 py-2">
                      <p className="text-xs text-zinc-600">Carry</p>
                      <p className="text-2xl font-black text-zinc-900">
                        {adjustedCarry}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white px-2 py-2">
                      <p className="text-xs text-zinc-600">Roll</p>
                      <p className="text-2xl font-black text-zinc-900">
                        {distances.rollout}
                      </p>
                    </div>
                    <div className="rounded-lg bg-emerald-700 px-2 py-2 text-white">
                      <p className="text-xs text-emerald-100">Total</p>
                      <p className="text-2xl font-black">{adjustedTotal}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      ))}
    </section>
  );
}
