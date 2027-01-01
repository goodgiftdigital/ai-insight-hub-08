const LEGACY_TRIAL_CUTOFF_MS = Date.parse("2026-12-27T05:56:00.000Z");
const LEGACY_TRIAL_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

const SUBSCRIPTION_EXEMPT_PATHS = new Set([
  "/subscription",
  "/settings",
  "/help",
  "/tax",
  "/support-inbox",
  "/wallet",
  "/social",
]);

export function getLegacyTrialEndsAt(createdAt: string | null): string | null {
  if (!createdAt) return null;

  const createdAtMs = Date.parse(createdAt);
  if (!Number.isFinite(createdAtMs) || createdAtMs >= LEGACY_TRIAL_CUTOFF_MS) return null;

  return new Date(createdAtMs + LEGACY_TRIAL_DURATION_MS).toISOString();
}

export function isLegacyTrialActive(createdAt: string | null, nowMs = Date.now()): boolean {
  const trialEndsAt = getLegacyTrialEndsAt(createdAt);
  return trialEndsAt !== null && Date.parse(trialEndsAt) > nowMs;
}

export function isSubscriptionExemptPath(pathname: string): boolean {
  return SUBSCRIPTION_EXEMPT_PATHS.has(pathname);
}