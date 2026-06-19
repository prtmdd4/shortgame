import type { ChippingRecommendation, GreenRunway, Lie, Slope } from "./types";

export function getChippingRecommendation(
  lie: Lie,
  green: GreenRunway,
  slope: Slope,
): ChippingRecommendation {
  if (
    lie === "Buried / Hardpan" ||
    (lie === "Standard Rough" && green === "Short-Sided")
  ) {
    return {
      release: "RELEASE 3",
      title: "The Flop",
      setup:
        "Wide open face, steep entry. Let bounce skip through turf. Calculate for CARRY only.",
    };
  }

  if (
    lie === "Standard Rough" ||
    green === "Short-Sided" ||
    slope === "Downhill"
  ) {
    return {
      release: "RELEASE 2",
      title: "Hinge & Hold",
      setup:
        "Checking spin. Crisp hinge, hold face stable. Calculate for CARRY and CHECK.",
    };
  }

  return {
    release: "RELEASE 1",
    title: "The Brush",
    setup: "Low spin, max roll. Putting grip. Calculate for 30% air, 70% roll.",
  };
}
