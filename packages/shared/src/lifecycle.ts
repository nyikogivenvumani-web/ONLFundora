/**
 * Placeholder for the 13-step application lifecycle (PRD §5, decision Q-03).
 * Fill in the exact step names from the PRD when the data model is drafted.
 * Steps 6 to 13 are tracked per target institution (F-03).
 */
export const LIFECYCLE_STEPS = [] as const;

export type LifecycleStep = (typeof LIFECYCLE_STEPS)[number];
