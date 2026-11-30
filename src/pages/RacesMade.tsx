import { useMemo, useState } from "react";
import Layout from "@/components/layout/Layout";
import { HorsePicker } from "@/components/breeding/HorsePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowUp, ChevronDown, ChevronUp, Save, Timer, Trash2, Trophy, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useRaceResults, type RaceResultRow } from "@/hooks/useRaceResults";
import { useLiveRacesList } from "@/hooks/useLiveRaceMatches";
import { RaceResultNote } from "@/components/races/RaceResultNote";
import { RaceResultDate } from "@/components/races/RaceResultDate";
import { sortResultsFastestFirst } from "@/utils/raceResultOrder";
import { buildRaceNumberMap, dedupeRacesLikeLiveEvents, formatRaceLabel, getRaceKind, formatRaceTime, parseRaceTime } from "@/utils/raceTimeUtils";

const RacesMade = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [horse, setHorse] = useState<any | null>(null);
  const [raceId, setRaceId] = useState<string>("");
  const [timeInput, setTimeInput] = useState("");
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  const { data: races } = useLiveRacesList();

  const { data: results } = useRaceResults();

  // Race numbers derived from the full race list, so new races always get a number
  const raceNumbers = useMemo(() => buildRaceNumberMap(races || []), [races]);
  // Only the races that actually exist in Live Events are selectable here
  const sortedRaces = useMemo(() => dedupeRacesLikeLiveEvents(races || []), [races]);
  const racesById = useMemo(() => {
    const map = new Map<number, any>();
    (races || []).forEach((race: any) => map.set(race.id, race));
    return map;
  }, [races]);


  const saveMutation = useMutation({
    mutationFn: async () => {
      const ms = parseRaceTime(timeInput);
      if (!horse) throw new Error("Choose a horse first");
      if (!raceId) throw new Error("Choose a race first");
      if (ms == null) throw new Error("Enter the time as m:ss.mmm, for example 1:23.456");

      const { error } = await supabase.from("race_results").insert({
        horse_id: horse.id,
        race_id: Number(raceId),
        time_ms: ms,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["race_results"] });
      setTimeInput("");
      toast({ title: "Saved", description: "Race result added." });
    },
    onError: (error: any) => {
      toast({
        title: "Could not save",
        description: error?.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const noteMutation = useMutation({
    mutationFn: async ({ id, note }: { id: number; note: string }) => {
      const { error } = await supabase.from("race_results").update({ note } as any).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["race_results"] });
      toast({ title: "Saved", description: "Note updated." });
    },
    onError: (error: any) => {
      toast({
        title: "Could not save note",
        description: error?.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from("race_results").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["race_results"] });
      toast({ title: "Removed", description: "Race result deleted." });
    },
  });

  const dateMutation = useMutation({
    mutationFn: async ({ id, raced_at }: { id: number; raced_at: string }) => {
      const { error } = await supabase.from("race_results").update({ raced_at } as any).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["race_results"] });
      toast({ title: "Saved", description: "Date updated." });
    },
    onError: (error: any) => {
      toast({
        title: "Could not save date",
        description: error?.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  // Group results by race, best time first, and track best time per tier
  const grouped = useMemo(() => {
    const byRace = new Map<number, RaceResultRow[]>();
    (results || []).forEach((row) => {
      if (!byRace.has(row.race_id)) byRace.set(row.race_id, []);
      byRace.get(row.race_id)?.push(row);
    });
    return Array.from(byRace.entries())
      .map(([id, rows]) => {
        const sorted = sortResultsFastestFirst(rows);
        const bestByTier = new Map<number, number>();
        sorted.forEach((row) => {
          const tier = row.horses?.tier ?? 0;
          const current = bestByTier.get(tier);
          if (current == null || row.time_ms < current) bestByTier.set(tier, row.time_ms);
        });
        return {
          raceId: id,
          race: racesById.get(id) || rows[0].live_races,
          rows: sorted,
          bestByTier,
          number: raceNumbers.get(id) ?? null,
        };
      })
      .sort((a, b) => (a.number ?? 999) - (b.number ?? 999));
  }, [results, raceNumbers, racesById]);

  return (
    <Layout>
      <div className="container mx-auto px-3 md:px-4 py-4 md:py-6 space-y-4 md:space-y-6 pb-24">
        <div>
          <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <Timer className="h-5 w-5" />
            Races Made
          </h1>
          <p className="text-sm text-muted-foreground">
            Log which horse ran which live race and the finishing time.
          </p>
        </div>

        <Card>
          <CardHeader className="p-3 md:p-6 pb-2 md:pb-3">
            <CardTitle className="text-base md:text-lg">Add a race result</CardTitle>
          </CardHeader>
          <CardContent className="p-3 md:p-6 pt-0 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium">Horse</label>
                {horse ? (
                  <div className="flex items-center justify-between gap-2 rounded-md border p-2">
                    <span className="text-sm font-medium truncate">
                      {horse.name}
                      {horse.tier != null && (
                        <Badge variant="secondary" className="ml-2 text-[10px]">
                          Tier {horse.tier}
                        </Badge>
                      )}
                    </span>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setHorse(null)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <HorsePicker gender="any" label="Horse" onSelect={setHorse} />
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium">Race</label>
                <Select value={raceId} onValueChange={setRaceId}>
                  <SelectTrigger className="h-auto py-2 [&>span]:whitespace-normal [&>span]:text-left">
                    <SelectValue placeholder="Choose race..." />
                  </SelectTrigger>
                  <SelectContent>
                    {sortedRaces.map((race: any) => (
                      <SelectItem key={race.id} value={String(race.id)}>
                        {formatRaceLabel(race, raceNumbers.get(race.id) ?? null)}
                        {race.tier_restriction && getRaceKind(race) !== "sj"
                          ? ` ${race.tier_restriction === "odd_grades" ? "Odd" : "Even"}`
                          : ""}
                        {race.track_name || race.race_name ? ` — ${race.track_name || race.race_name}` : ""}
                        {race.track_name && race.race_name && race.track_name !== race.race_name ? ` — ${race.race_name}` : ""}
                        {race.is_active === false ? " (deactivated race)" : ""}

                      </SelectItem>
                    ))}

                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium">Time (m:ss.mmm)</label>
                <Input
                  placeholder="1:23.456"
                  inputMode="decimal"
                  value={timeInput}
                  onChange={(e) => setTimeInput(e.target.value)}
                />
              </div>
            </div>

            <Button
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending}
              className="w-full md:w-auto"
            >
              <Save className="h-4 w-4 mr-2" />
              Save result
            </Button>
          </CardContent>
        </Card>

        {grouped.length === 0 ? (
          <p className="text-sm text-muted-foreground">No race results yet.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
            {grouped.map((group) => {
              const isOpen = expanded.has(group.raceId);
              return (
                <Card key={group.raceId}>
                  <CardHeader className="p-0">
                    <button
                      type="button"
                      onClick={() => {
                        const next = new Set(expanded);
                        if (next.has(group.raceId)) next.delete(group.raceId);
                        else next.add(group.raceId);
                        setExpanded(next);
                      }}
                      className="w-full flex items-center justify-between gap-2 p-3 md:p-4 text-left"
                    >
                      <div className="min-w-0">
                        <CardTitle className="text-sm md:text-base">
                          {formatRaceLabel(group.race, group.number)}
                          {racesById.get(group.raceId)?.is_active === false && (
                            <span className="ml-2 text-xs font-normal text-destructive">(deactivated race)</span>
                          )}
                        </CardTitle>
                        {(group.race.race_name || group.race.track_name) && (
                          <p className="text-xs text-muted-foreground break-words">
                            {group.race.race_name}
                            {group.race.track_name && group.race.track_name !== group.race.race_name ? ` — ${group.race.track_name}` : ""}
                          </p>
                        )}
                      </div>

                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      )}
                    </button>
                  </CardHeader>
                  {isOpen && (
                    <CardContent className="p-3 md:p-4 pt-0 space-y-1.5">
                      {group.rows.map((row, idx) => (
                        <div
                          key={row.id}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 rounded-md border p-2 text-xs md:text-sm"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {group.bestByTier.get(row.horses?.tier ?? 0) === row.time_ms && (
                              <Trophy className="h-4 w-4 text-amber-500 flex-shrink-0" />
                            )}
                            <span className="font-medium break-words">{row.horses?.name || "Unknown horse"}</span>
                            {row.horses?.tier != null && (
                              <Badge variant="secondary" className="text-[10px] whitespace-nowrap shrink-0">Tier {row.horses.tier}</Badge>
                            )}
                          </div>
                          <div className="flex items-center justify-between sm:justify-end gap-2 sm:flex-shrink-0">
                            <span className="font-mono">{formatRaceTime(row.time_ms)}</span>
                            <RaceResultDate
                              horseName={row.horses?.name || "Horse"}
                              racedAt={row.raced_at}
                              onSave={async (iso) => {
                                await dateMutation.mutateAsync({ id: row.id, raced_at: iso });
                              }}
                            />
                            <RaceResultNote
                              horseName={row.horses?.name || "Horse"}
                              note={row.note || ""}
                              onSave={async (note) => {
                                await noteMutation.mutateAsync({ id: row.id, note });
                              }}
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => deleteMutation.mutate(row.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <Button
        variant="secondary"
        size="icon"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-32 right-4 z-[110] rounded-full shadow-lg h-10 w-10"
        aria-label="Back to top"
      >
        <ArrowUp className="h-4 w-4" />
      </Button>
    </Layout>
  );
};

export default RacesMade;
