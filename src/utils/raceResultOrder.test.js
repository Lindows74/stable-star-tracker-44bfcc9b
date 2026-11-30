import { expect, test } from "bun:test";
import { sortResultsFastestFirst } from "./raceResultOrder";

test("Elderock's 1:05.388 and 1:05.413 beat tier 5's 1:06.966 regardless of tier", () => {
  const rows = [
    { id: 1, time_ms: 66966, horses: { tier: 5 } },
    { id: 2, time_ms: 65388, horses: { tier: 3 } },
    { id: 3, time_ms: 65413, horses: { tier: 3 } },
    { id: 4, time_ms: 65469, horses: { tier: 3 } },
  ];
  expect(sortResultsFastestFirst(rows).map(row => row.id)).toEqual([2, 3, 4, 1]);
  expect(rows.map(row => row.id)).toEqual([1, 2, 3, 4]);
});