export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      breeding_note_foals: {
        Row: {
          breeding_note_id: number
          created_at: string
          foal_id: number
          id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          breeding_note_id: number
          created_at?: string
          foal_id: number
          id?: number
          updated_at?: string
        }
        Update: {
          breeding_note_id?: number
          created_at?: string
          foal_id?: number
          id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "breeding_note_foals_breeding_note_id_fkey"
            columns: ["breeding_note_id"]
            isOneToOne: false
            referencedRelation: "breeding_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breeding_note_foals_foal_id_fkey"
            columns: ["foal_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      breeding_notes: {
        Row: {
          created_at: string
          foal_id: number | null
          id: number
          mare_id: number | null
          note: string
          outcome: string
          project_id: number | null
          stallion_id: number | null
          target_tier: number | null
          title: string
          tries: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          foal_id?: number | null
          id?: number
          mare_id?: number | null
          note?: string
          outcome?: string
          project_id?: number | null
          stallion_id?: number | null
          target_tier?: number | null
          title?: string
          tries?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          foal_id?: number | null
          id?: number
          mare_id?: number | null
          note?: string
          outcome?: string
          project_id?: number | null
          stallion_id?: number | null
          target_tier?: number | null
          title?: string
          tries?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "breeding_notes_foal_id_fkey"
            columns: ["foal_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breeding_notes_mare_id_fkey"
            columns: ["mare_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breeding_notes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breeding_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breeding_notes_stallion_id_fkey"
            columns: ["stallion_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      breeding_projects: {
        Row: {
          created_at: string
          id: number
          is_archived: boolean
          notes: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          is_archived?: boolean
          notes?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: number
          is_archived?: boolean
          notes?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      breeds: {
        Row: {
          created_at: string
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          name: string
        }
        Update: {
          created_at?: string
          id?: number
          name?: string
        }
        Relationships: []
      }
      horse_breeding: {
        Row: {
          breed_id: number
          created_at: string
          horse_id: number
          id: number
          percentage: number
        }
        ComputedFields: never
        Insert: {
          breed_id: number
          created_at?: string
          horse_id: number
          id?: number
          percentage: number
        }
        Update: {
          breed_id?: number
          created_at?: string
          horse_id?: number
          id?: number
          percentage?: number
        }
        Relationships: [
          {
            foreignKeyName: "horse_breeding_breed_id_fkey"
            columns: ["breed_id"]
            isOneToOne: false
            referencedRelation: "breeds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horse_breeding_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      horse_categories: {
        Row: {
          category: string
          created_at: string
          horse_id: number
          id: number
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          horse_id: number
          id?: number
        }
        Update: {
          category?: string
          created_at?: string
          horse_id?: number
          id?: number
        }
        Relationships: [
          {
            foreignKeyName: "horse_categories_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      horse_distances: {
        Row: {
          created_at: string
          distance: Database["public"]["Enums"]["distance_type"]
          horse_id: number
          id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distance: Database["public"]["Enums"]["distance_type"]
          horse_id: number
          id?: number
        }
        Update: {
          created_at?: string
          distance?: Database["public"]["Enums"]["distance_type"]
          horse_id?: number
          id?: number
        }
        Relationships: [
          {
            foreignKeyName: "horse_distances_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      horse_positions: {
        Row: {
          created_at: string
          horse_id: number
          id: number
          position: Database["public"]["Enums"]["position_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horse_id: number
          id?: number
          position: Database["public"]["Enums"]["position_type"]
        }
        Update: {
          created_at?: string
          horse_id?: number
          id?: number
          position?: Database["public"]["Enums"]["position_type"]
        }
        Relationships: [
          {
            foreignKeyName: "horse_positions_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      horse_surfaces: {
        Row: {
          created_at: string
          horse_id: number
          id: number
          surface: Database["public"]["Enums"]["surface_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horse_id: number
          id?: number
          surface: Database["public"]["Enums"]["surface_type"]
        }
        Update: {
          created_at?: string
          horse_id?: number
          id?: number
          surface?: Database["public"]["Enums"]["surface_type"]
        }
        Relationships: [
          {
            foreignKeyName: "horse_surfaces_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      horse_traits: {
        Row: {
          created_at: string
          horse_id: number
          id: number
          trait_category: Database["public"]["Enums"]["trait_category_type"]
          trait_name: string
          trait_value: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horse_id: number
          id?: number
          trait_category: Database["public"]["Enums"]["trait_category_type"]
          trait_name: string
          trait_value?: string | null
        }
        Update: {
          created_at?: string
          horse_id?: number
          id?: number
          trait_category?: Database["public"]["Enums"]["trait_category_type"]
          trait_name?: string
          trait_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "horse_traits_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      horses: {
        Row: {
          acceleration: number | null
          agility: number | null
          category: string | null
          created_at: string
          dam_id: number | null
          diet_acceleration: number | null
          diet_agility: number | null
          diet_jump: number | null
          diet_speed: number | null
          diet_sprint_energy: number | null
          gender: string | null
          id: number
          is_sold: boolean
          jump: number | null
          max_acceleration: boolean | null
          max_agility: boolean | null
          max_jump: boolean | null
          max_speed: boolean | null
          max_sprint_energy: boolean | null
          name: string
          notes: string | null
          sire_id: number | null
          sold_at: string | null
          speed: number | null
          sprint_energy: number | null
          tier: number | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acceleration?: number | null
          agility?: number | null
          category?: string | null
          created_at?: string
          dam_id?: number | null
          diet_acceleration?: number | null
          diet_agility?: number | null
          diet_jump?: number | null
          diet_speed?: number | null
          diet_sprint_energy?: number | null
          gender?: string | null
          id?: number
          is_sold?: boolean
          jump?: number | null
          max_acceleration?: boolean | null
          max_agility?: boolean | null
          max_jump?: boolean | null
          max_speed?: boolean | null
          max_sprint_energy?: boolean | null
          name: string
          notes?: string | null
          sire_id?: number | null
          sold_at?: string | null
          speed?: number | null
          sprint_energy?: number | null
          tier?: number | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          acceleration?: number | null
          agility?: number | null
          category?: string | null
          created_at?: string
          dam_id?: number | null
          diet_acceleration?: number | null
          diet_agility?: number | null
          diet_jump?: number | null
          diet_speed?: number | null
          diet_sprint_energy?: number | null
          gender?: string | null
          id?: number
          is_sold?: boolean
          jump?: number | null
          max_acceleration?: boolean | null
          max_agility?: boolean | null
          max_jump?: boolean | null
          max_speed?: boolean | null
          max_sprint_energy?: boolean | null
          name?: string
          notes?: string | null
          sire_id?: number | null
          sold_at?: string | null
          speed?: number | null
          sprint_energy?: number | null
          tier?: number | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "horses_dam_id_fkey"
            columns: ["dam_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horses_sire_id_fkey"
            columns: ["sire_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      live_races: {
        Row: {
          created_at: string
          distance: string
          end_time: string | null
          id: number
          is_active: boolean | null
          prize_money: number | null
          race_name: string
          start_time: string
          surface: string
          tier_courses: NonNullable<Json>
          tier_restriction: string | null
          track_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distance: string
          end_time?: string | null
          id?: number
          is_active?: boolean | null
          prize_money?: number | null
          race_name: string
          start_time: string
          surface: string
          tier_courses?: NonNullable<Json>
          tier_restriction?: string | null
          track_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          distance?: string
          end_time?: string | null
          id?: number
          is_active?: boolean | null
          prize_money?: number | null
          race_name?: string
          start_time?: string
          surface?: string
          tier_courses?: NonNullable<Json>
          tier_restriction?: string | null
          track_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      race_results: {
        Row: {
          created_at: string
          horse_id: number
          id: number
          note: string
          race_id: number
          raced_at: string
          time_ms: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horse_id: number
          id?: number
          note?: string
          race_id: number
          raced_at?: string
          time_ms: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          horse_id?: number
          id?: number
          note?: string
          race_id?: number
          raced_at?: string
          time_ms?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "race_results_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "race_results_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "live_races"
            referencedColumns: ["id"]
          },
        ]
      }
      race_tier_notes: {
        Row: {
          created_at: string
          id: number
          note: string
          race_id: number
          tier: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          note?: string
          race_id: number
          tier: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: number
          note?: string
          race_id?: number
          tier?: number
          updated_at?: string
        }
        Relationships: []
      }
      training_focus: {
        Row: {
          created_at: string
          horse_id: number
          id: number
          note: string
          race_id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          horse_id: number
          id?: number
          note?: string
          race_id: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          horse_id?: number
          id?: number
          note?: string
          race_id?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_focus_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_focus_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "live_races"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      distance_type:
        | "800"
        | "900"
        | "1000"
        | "1200"
        | "1400"
        | "1600"
        | "1800"
        | "2000"
        | "2200"
        | "2400"
        | "2600"
        | "2800"
        | "3000"
        | "3200"
        | "1100"
      position_type: "front" | "middle" | "back"
      surface_type:
        | "very_hard"
        | "hard"
        | "firm"
        | "medium"
        | "soft"
        | "very_soft"
      trait_category_type:
        | "multi_modes"
        | "flat_racing"
        | "steeplechase"
        | "cross_country"
        | "misc"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      distance_type: [
        "800",
        "900",
        "1000",
        "1200",
        "1400",
        "1600",
        "1800",
        "2000",
        "2200",
        "2400",
        "2600",
        "2800",
        "3000",
        "3200",
        "1100",
      ],
      position_type: ["front", "middle", "back"],
      surface_type: [
        "very_hard",
        "hard",
        "firm",
        "medium",
        "soft",
        "very_soft",
      ],
      trait_category_type: [
        "multi_modes",
        "flat_racing",
        "steeplechase",
        "cross_country",
        "misc",
      ],
    },
  },
} as const
