/**
 * Brand constants and copy rules for HustleCheck.io
 * Tone: supportive, strategic, direct. Smart, honest advisor — not guru, not doomsayer.
 */

export const BRAND = {
  name: "HustleCheck.io",
  version: "v4.0",
  tagline: "Stress-test your business model before you build it.",
  secondaryHook: "Is the hustle worth the hassle?",
  disclaimer:
    "Simulations are for planning purposes only and do not constitute financial or investment advice.",
  affiliateDisclosure:
    "We may earn a commission if you sign up through these links. This does not affect our recommendations.",
} as const;

export const CTA_LABELS = {
  startSimulation: "Start simulation",
  viewProSimulators: "View pro simulators",
  launchProSimulator: "Launch Pro Simulator",
  exploreAllSimulators: "Explore all simulators",
  seeSampleResult: "See a sample result",
  unlockPro: "Unlock Pro — $29 one-time",
  helpMeChoose: "Help me choose",
} as const;

export const CLASSIFICATION_LABELS = {
  strong: "Strong Foundation",
  caution: "Proceed with Caution",
  highRisk: "High Risk — Optimization Required",
} as const;

export const BANNED_WORDS = [
  "doomed",
  "death",
  "lying",
  "bankrupt",
  "guaranteed failure",
] as const;

export const PREFERRED_TERMS = [
  "stress-test",
  "constraint",
  "optimize",
  "break-even",
  "runway",
  "bottleneck",
  "friction point",
] as const;
