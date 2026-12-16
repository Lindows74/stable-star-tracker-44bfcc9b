import { expect, test } from "bun:test";
import { buildRaceNumberMap, dedupeRacesLikeLiveEvents } from "./raceTimeUtils";

test("2400 soft even appears once with the latest row and its horse matches", () => {
  const race = { distance: "2400", surface: "soft", tier_restriction: "even_grades", race_name: "2400m soft (Even Grades)", track_name: "Palm Coast" };
  const rows = [
    { ...race, id: 80, matchingHorses: [{ id: 1 }] },
    { ...race, id: 90, matchingHorses: [{ id: 2 }] },
  ];
  const displayed = dedupeRacesLikeLiveEvents(rows);
  expect(displayed.map(row => row.id)).toEqual([90]);
  expect(displayed[0].matchingHorses).toEqual([{ id: 2 }]);
  expect(buildRaceNumberMap(rows).get(80)).toBe(buildRaceNumberMap(displayed).get(90));
  expect(rows.map(row => row.id)).toEqual([80, 90]);
});

test("different tracks and grade restrictions remain separate", () => {
  const race = { distance: "1200", surface: "medium", tier_restriction: "odd_grades", race_name: "El Trueno", track_name: "El Trueno" };
  const rows = [
    { ...race, id: 1 },
    { ...race, id: 2, race_name: "Breaker Bay", track_name: "Breaker Bay" },
    { ...race, id: 3, tier_restriction: "even_grades" },
  ];
  expect(dedupeRacesLikeLiveEvents(rows)).toHaveLength(3);
});

test("new flat races use canonical order before SC XC and SJ in all menus", () => {
  const rows = [
    { id: 1, distance: "3200", surface: "firm", race_name: "Flat", tier_restriction: "even_grades" },
    { id: 2, distance: "2400", surface: "soft", race_name: "Flat", tier_restriction: "even_grades" },
    { id: 3, distance: "1200", surface: "firm", race_name: "Flat", tier_restriction: "odd_grades" },
    { id: 4, distance: "900", surface: "very_hard", race_name: "SC" },
    { id: 5, distance: "0", surface: "hard", race_name: "Cross Country" },
    { id: 6, distance: "0", surface: "none", race_name: "Show Jumping" },
  ];
  expect(dedupeRacesLikeLiveEvents(rows).map(row => row.id)).toEqual([3, 2, 1, 4, 5, 6]);
});