/**
 * Analytics event tracking. PostHog or equivalent.
 * All events must fire before affiliate links are clicked.
 */

type TrackPayload = Record<string, string | number | boolean | undefined>;

let _posthog: { capture: (event: string, props?: TrackPayload) => void } | null =
  null;

export function initAnalytics() {
  if (typeof window === "undefined") return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const posthog = require("posthog-js");
    if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://app.posthog.com",
      });
      _posthog = posthog;
    }
  } catch {
    // No PostHog in dev
  }
}

export function track(event: string, props?: TrackPayload) {
  if (typeof window === "undefined") return;
  if (!_posthog) {
    initAnalytics();
  }
  _posthog?.capture(event, props);
}
