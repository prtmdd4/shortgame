"use client";

import { useMemo, useState } from "react";
import type {
  AppData,
  ClubEntry,
  GreenRunway,
  Lie,
  Slope,
  SwingSize,
} from "@/lib/types";
import { SWING_LABELS } from "@/lib/types";
import { getChippingRecommendation } from "@/lib/chipping-logic";
import { SWING_SIZES, applyGripModifier, totalDistance } from "@/lib/storage";

interface ChippingTabProps {
  data: AppData;
}

type WizardStep = "lie" | "green" | "slope" | "target" | "result";

interface ShotMatch {
  club: ClubEntry;
  swing: SwingSize;
  carry: number;
  rollout: number;
  total: number;
  scoringDistance: number;
  gap: number;
}

const LIE_OPTIONS: Lie[] = [
  "Tight / Fairway",
  "Standard Rough",
  "Buried / Hardpan",
];

const GREEN_OPTIONS: GreenRunway[] = [
  "Short-Sided",
  "Medium",
  "Plenty of Green",
];

const SLOPE_OPTIONS: Slope[] = ["Flat / Uphill", "Downhill"];

function getNextStep(step: WizardStep): WizardStep {
  if (step === "lie") {
    return "green";
  }
  if (step === "green") {
    return "slope";
  }
  if (step === "slope") {
    return "target";
  }
  return "result";
}

function findBestShot(
  data: AppData,
  targetDistance: number,
  release: string,
): ShotMatch | null {
  const matches = data.clubs.flatMap((club) =>
    SWING_SIZES.map((swing) => {
      const swingData = club.swings[swing];
      const carry = applyGripModifier(
        swingData.carry,
        data.preferences.chokedUp,
      );
      const total = totalDistance(carry, swingData.rollout);
      const scoringDistance = release === "RELEASE 3" ? carry : total;

      return {
        club,
        swing,
        carry,
        rollout: swingData.rollout,
        total,
        scoringDistance,
        gap: Math.abs(scoringDistance - targetDistance),
      };
    }),
  );

  return (
    matches.sort((a, b) => {
      if (a.gap !== b.gap) {
        return a.gap - b.gap;
      }
      return b.club.loft - a.club.loft;
    })[0] ?? null
  );
}

function ChoiceButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-16 rounded-xl px-4 text-left text-base font-bold ${
        active
          ? "bg-emerald-700 text-white"
          : "border border-zinc-300 bg-white text-zinc-900"
      }`}
    >
      {children}
    </button>
  );
}

export function ChippingTab({ data }: ChippingTabProps) {
  const [step, setStep] = useState<WizardStep>("lie");
  const [lie, setLie] = useState<Lie>("Tight / Fairway");
  const [green, setGreen] = useState<GreenRunway>("Medium");
  const [slope, setSlope] = useState<Slope>("Flat / Uphill");
  const [targetDistance, setTargetDistance] = useState(20);

  const recommendation = useMemo(
    () => getChippingRecommendation(lie, green, slope),
    [lie, green, slope],
  );

  const bestShot = useMemo(
    () => findBestShot(data, targetDistance, recommendation.release),
    [data, targetDistance, recommendation.release],
  );

  const selectAndAdvance = <T,>(setter: (value: T) => void, value: T) => {
    setter(value);
    setStep((current) => getNextStep(current));
  };

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-zinc-300 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900">Situation Analyzer</h2>
        <p className="mt-1 text-sm text-zinc-700">
          Answer one tap at a time. Your saved clubs drive the final club and
          swing recommendation.
        </p>

        <div className="mt-4 rounded-2xl bg-zinc-50 p-3">
          {step === "lie" ? (
            <div className="space-y-3">
              <p className="text-xl font-black text-zinc-900">
                What lie are you in?
              </p>
              <div className="grid gap-2">
                {LIE_OPTIONS.map((option) => (
                  <ChoiceButton
                    key={option}
                    active={lie === option}
                    onClick={() => selectAndAdvance(setLie, option)}
                  >
                    {option}
                  </ChoiceButton>
                ))}
              </div>
            </div>
          ) : null}

          {step === "green" ? (
            <div className="space-y-3">
              <p className="text-xl font-black text-zinc-900">
                How much green do you have?
              </p>
              <div className="grid gap-2">
                {GREEN_OPTIONS.map((option) => (
                  <ChoiceButton
                    key={option}
                    active={green === option}
                    onClick={() => selectAndAdvance(setGreen, option)}
                  >
                    {option}
                  </ChoiceButton>
                ))}
              </div>
            </div>
          ) : null}

          {step === "slope" ? (
            <div className="space-y-3">
              <p className="text-xl font-black text-zinc-900">
                What is the slope doing?
              </p>
              <div className="grid gap-2">
                {SLOPE_OPTIONS.map((option) => (
                  <ChoiceButton
                    key={option}
                    active={slope === option}
                    onClick={() => selectAndAdvance(setSlope, option)}
                  >
                    {option}
                  </ChoiceButton>
                ))}
              </div>
            </div>
          ) : null}

          {step === "target" ? (
            <div className="space-y-4">
              <p className="text-xl font-black text-zinc-900">
                How far does it need to finish?
              </p>
              <div className="text-center">
                <p className="text-6xl font-black text-zinc-900">
                  {targetDistance}
                </p>
                <p className="text-sm font-semibold text-zinc-700">
                  yards to the hole
                </p>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                step={1}
                value={targetDistance}
                onChange={(event) =>
                  setTargetDistance(Number(event.target.value))
                }
                className="h-4 w-full accent-emerald-700"
              />
              <div className="grid grid-cols-4 gap-2">
                {[-5, -1, 1, 5].map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() =>
                      setTargetDistance((current) =>
                        Math.min(100, Math.max(1, current + amount)),
                      )
                    }
                    className="min-h-12 rounded-xl bg-white text-base font-bold text-zinc-900"
                  >
                    {amount > 0 ? `+${amount}` : amount}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep("result")}
                className="min-h-14 w-full rounded-xl bg-emerald-700 px-4 text-base font-bold text-white"
              >
                Show Me the Shot
              </button>
            </div>
          ) : null}

          {step === "result" ? (
            <div className="space-y-3">
              <p className="text-xl font-black text-zinc-900">
                Shot recommendation ready.
              </p>
              <button
                type="button"
                onClick={() => setStep("lie")}
                className="min-h-12 w-full rounded-xl bg-white px-4 text-base font-bold text-zinc-900"
              >
                Start New Chipping Decision
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
          Action
        </p>
        <p className="mt-1 text-2xl font-black text-emerald-950">
          {recommendation.release}
        </p>
        <p className="text-lg font-bold text-emerald-900">
          {recommendation.title}
        </p>
        <p className="mt-2 text-sm leading-6 text-emerald-900">
          {recommendation.setup}
        </p>
      </section>

      {bestShot ? (
        <section className="rounded-2xl border border-zinc-300 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-600">
            Use This
          </p>
          <h2 className="mt-1 text-3xl font-black text-zinc-900">
            {bestShot.club.name}
          </h2>
          <p className="text-2xl font-black text-emerald-700">
            {SWING_LABELS[bestShot.swing]} swing
          </p>
          <p className="mt-2 text-sm leading-6 text-zinc-700">
            Closest saved number is {bestShot.scoringDistance} yards
            {bestShot.gap > 0 ? ` (${bestShot.gap} yd gap)` : ""}.{" "}
            {recommendation.release === "RELEASE 3"
              ? "This release is judged by carry because it should land soft."
              : "This match uses carry plus your saved rollout."}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-zinc-50 px-2 py-3">
              <p className="text-xs font-medium text-zinc-600">Carry</p>
              <p className="text-3xl font-black text-zinc-900">
                {bestShot.carry}
              </p>
            </div>
            <div className="rounded-xl bg-zinc-50 px-2 py-3">
              <p className="text-xs font-medium text-zinc-600">Roll</p>
              <p className="text-3xl font-black text-zinc-900">
                {bestShot.rollout}
              </p>
            </div>
            <div className="rounded-xl bg-zinc-900 px-2 py-3 text-white">
              <p className="text-xs font-medium text-zinc-300">Total</p>
              <p className="text-3xl font-black">{bestShot.total}</p>
            </div>
          </div>

          {data.preferences.chokedUp ? (
            <p className="mt-3 text-sm font-medium text-zinc-700">
              Choked-up grip is active (-4 yds carry).
            </p>
          ) : null}
        </section>
      ) : (
        <section className="rounded-2xl border border-amber-300 bg-amber-50 p-4">
          <h2 className="text-lg font-bold text-amber-950">
            Set up your clubs first
          </h2>
          <p className="mt-2 text-sm leading-6 text-amber-900">
            Go to My Clubs, select the clubs you carry, and enter your yardages.
            Then this screen can recommend the closest club and swing.
          </p>
        </section>
      )}

      <section className="rounded-2xl border border-zinc-300 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900">Quick Adjust</h2>
        <p className="mt-1 text-sm text-zinc-700">
          Need to tweak one answer without restarting? Change it here.
        </p>

        <div className="mt-3 grid gap-3">
          <label className="block">
            <span className="text-sm font-semibold text-zinc-800">Lie</span>
            <select
              value={lie}
              onChange={(event) => setLie(event.target.value as Lie)}
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-3 text-base font-medium text-zinc-900"
            >
              {LIE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-zinc-800">
              Green Runway
            </span>
            <select
              value={green}
              onChange={(event) => setGreen(event.target.value as GreenRunway)}
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-3 text-base font-medium text-zinc-900"
            >
              {GREEN_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-zinc-800">Slope</span>
            <select
              value={slope}
              onChange={(event) => setSlope(event.target.value as Slope)}
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-3 text-base font-medium text-zinc-900"
            >
              {SLOPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-zinc-800">
              Target Distance: {targetDistance} yds
            </span>
            <input
              type="range"
              min={1}
              max={100}
              step={1}
              value={targetDistance}
              onChange={(event) => setTargetDistance(Number(event.target.value))}
              className="mt-3 h-4 w-full accent-emerald-700"
            />
          </label>
        </div>
      </section>
    </div>
  );
}
