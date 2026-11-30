// Display order only; tier-specific trophies and horse-card rankings are separate.
export const sortResultsFastestFirst = <T extends { time_ms: number }>(rows: T[]): T[] =>
  [...rows].sort((a, b) => a.time_ms - b.time_ms);