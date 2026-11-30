// Display order only; tier-specific trophies and horse-card rankings are separate.
export const sortResultsFastestFirst = <T extends {
  time_ms: number;
  horses?: { tier: number | null } | null;
}>(rows: T[]): T[] =>
  [...rows].sort((a, b) =>
    (b.horses?.tier ?? 0) - (a.horses?.tier ?? 0) || a.time_ms - b.time_ms
  );