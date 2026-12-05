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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      coach_days: {
        Row: {
          corrections: NonNullable<Json>
          created_at: string
          factors: NonNullable<Json>
          id: string
          log_date: string
          narrative: string | null
          nba_done: boolean
          next_best_action: NonNullable<Json>
          recommendations: NonNullable<Json>
          twin: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          corrections?: NonNullable<Json>
          created_at?: string
          factors?: NonNullable<Json>
          id?: string
          log_date: string
          narrative?: string | null
          nba_done?: boolean
          next_best_action?: NonNullable<Json>
          recommendations?: NonNullable<Json>
          twin?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          corrections?: NonNullable<Json>
          created_at?: string
          factors?: NonNullable<Json>
          id?: string
          log_date?: string
          narrative?: string | null
          nba_done?: boolean
          next_best_action?: NonNullable<Json>
          recommendations?: NonNullable<Json>
          twin?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      coach_state: {
        Row: {
          best_streak: number
          consistency_score: number
          created_at: string
          future_self: string | null
          identity_statement: string | null
          last_active_date: string | null
          shields_available: number
          shields_used: number
          streak_days: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_streak?: number
          consistency_score?: number
          created_at?: string
          future_self?: string | null
          identity_statement?: string | null
          last_active_date?: string | null
          shields_available?: number
          shields_used?: number
          streak_days?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          best_streak?: number
          consistency_score?: number
          created_at?: string
          future_self?: string | null
          identity_statement?: string | null
          last_active_date?: string | null
          shields_available?: number
          shields_used?: number
          streak_days?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_metrics: {
        Row: {
          created_at: string
          id: string
          log_date: string
          mood: number | null
          notes: string | null
          readiness: number | null
          sleep_hours: number | null
          soreness: number | null
          updated_at: string
          user_id: string
          water_ml: number
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          log_date: string
          mood?: number | null
          notes?: string | null
          readiness?: number | null
          sleep_hours?: number | null
          soreness?: number | null
          updated_at?: string
          user_id: string
          water_ml?: number
          weight_kg?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          log_date?: string
          mood?: number | null
          notes?: string | null
          readiness?: number | null
          sleep_hours?: number | null
          soreness?: number | null
          updated_at?: string
          user_id?: string
          water_ml?: number
          weight_kg?: number | null
        }
        Relationships: []
      }
      exercises: {
        Row: {
          alternatives: string[]
          category: string
          confidence: string
          contraindications: string[]
          created_at: string
          created_by: string | null
          data_source: string
          default_reps: string | null
          default_sets: number | null
          difficulty: string
          duration_sec: number | null
          equipment: string[]
          id: string
          instructions: string[]
          min_age: number | null
          muscle_groups: string[]
          name: string
          progressions: string[]
          regressions: string[]
          rest_sec: number | null
          safety_cues: string[]
          setting: string
          slug: string | null
          source_url: string | null
          sports: string[]
          updated_at: string
          verified: boolean
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          alternatives?: string[]
          category?: string
          confidence?: string
          contraindications?: string[]
          created_at?: string
          created_by?: string | null
          data_source?: string
          default_reps?: string | null
          default_sets?: number | null
          difficulty?: string
          duration_sec?: number | null
          equipment?: string[]
          id?: string
          instructions?: string[]
          min_age?: number | null
          muscle_groups?: string[]
          name: string
          progressions?: string[]
          regressions?: string[]
          rest_sec?: number | null
          safety_cues?: string[]
          setting?: string
          slug?: string | null
          source_url?: string | null
          sports?: string[]
          updated_at?: string
          verified?: boolean
          video_url?: string | null
        }
        Update: {
          alternatives?: string[]
          category?: string
          confidence?: string
          contraindications?: string[]
          created_at?: string
          created_by?: string | null
          data_source?: string
          default_reps?: string | null
          default_sets?: number | null
          difficulty?: string
          duration_sec?: number | null
          equipment?: string[]
          id?: string
          instructions?: string[]
          min_age?: number | null
          muscle_groups?: string[]
          name?: string
          progressions?: string[]
          regressions?: string[]
          rest_sec?: number | null
          safety_cues?: string[]
          setting?: string
          slug?: string | null
          source_url?: string | null
          sports?: string[]
          updated_at?: string
          verified?: boolean
          video_url?: string | null
        }
        Relationships: []
      }
      foods: {
        Row: {
          allergens: string[]
          barcode: string | null
          brand: string | null
          calories: number
          carbs: number
          category: string
          confidence: string
          created_at: string
          created_by: string | null
          cuisine: string | null
          data_source: string
          diet_tags: string[]
          est_cost: number | null
          fat: number
          fiber: number
          food_type: string
          id: string
          ingredients: string[]
          micros: NonNullable<Json>
          name: string
          protein: number
          recipe_steps: string[]
          region: string | null
          serving_desc: string
          serving_grams: number
          sodium_mg: number | null
          source_url: string | null
          sugar: number | null
          updated_at: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          allergens?: string[]
          barcode?: string | null
          brand?: string | null
          calories?: number
          carbs?: number
          category?: string
          confidence?: string
          created_at?: string
          created_by?: string | null
          cuisine?: string | null
          data_source?: string
          diet_tags?: string[]
          est_cost?: number | null
          fat?: number
          fiber?: number
          food_type?: string
          id?: string
          ingredients?: string[]
          micros?: NonNullable<Json>
          name: string
          protein?: number
          recipe_steps?: string[]
          region?: string | null
          serving_desc?: string
          serving_grams?: number
          sodium_mg?: number | null
          source_url?: string | null
          sugar?: number | null
          updated_at?: string
          verified?: boolean
        }
        Update: {
          allergens?: string[]
          barcode?: string | null
          brand?: string | null
          calories?: number
          carbs?: number
          category?: string
          confidence?: string
          created_at?: string
          created_by?: string | null
          cuisine?: string | null
          data_source?: string
          diet_tags?: string[]
          est_cost?: number | null
          fat?: number
          fiber?: number
          food_type?: string
          id?: string
          ingredients?: string[]
          micros?: NonNullable<Json>
          name?: string
          protein?: number
          recipe_steps?: string[]
          region?: string | null
          serving_desc?: string
          serving_grams?: number
          sodium_mg?: number | null
          source_url?: string | null
          sugar?: number | null
          updated_at?: string
          verified?: boolean
        }
        Relationships: []
      }
      grocery_items: {
        Row: {
          aisle: string
          amount: string | null
          checked: boolean
          created_at: string
          id: string
          name: string
          reason: string | null
          source: string
          substitutes: NonNullable<Json>
          unavailable: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aisle?: string
          amount?: string | null
          checked?: boolean
          created_at?: string
          id?: string
          name: string
          reason?: string | null
          source?: string
          substitutes?: NonNullable<Json>
          unavailable?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          aisle?: string
          amount?: string | null
          checked?: boolean
          created_at?: string
          id?: string
          name?: string
          reason?: string | null
          source?: string
          substitutes?: NonNullable<Json>
          unavailable?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      habit_logs: {
        Row: {
          created_at: string
          done: boolean
          habit_id: string
          id: string
          log_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          habit_id: string
          id?: string
          log_date: string
          user_id: string
        }
        Update: {
          created_at?: string
          done?: boolean
          habit_id?: string
          id?: string
          log_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      habits: {
        Row: {
          active: boolean
          created_at: string
          cue: string | null
          id: string
          identity_statement: string | null
          name: string
          reward: string | null
          routine: string | null
          target_days_per_week: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          cue?: string | null
          id?: string
          identity_statement?: string | null
          name: string
          reward?: string | null
          routine?: string | null
          target_days_per_week?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          cue?: string | null
          id?: string
          identity_statement?: string | null
          name?: string
          reward?: string | null
          routine?: string | null
          target_days_per_week?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      health_consents: {
        Row: {
          consent_version: string
          created_at: string
          granted: boolean
          granted_at: string | null
          id: string
          revoked_at: string | null
          scope: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_version?: string
          created_at?: string
          granted?: boolean
          granted_at?: string | null
          id?: string
          revoked_at?: string | null
          scope?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          consent_version?: string
          created_at?: string
          granted?: boolean
          granted_at?: string | null
          id?: string
          revoked_at?: string | null
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      health_flags: {
        Row: {
          acknowledged: boolean
          blocks_diet: boolean
          blocks_training: boolean
          category: string
          created_at: string
          evidence: NonNullable<Json>
          id: string
          level: string
          message: string
          report_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          blocks_diet?: boolean
          blocks_training?: boolean
          category?: string
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          level?: string
          message: string
          report_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          acknowledged?: boolean
          blocks_diet?: boolean
          blocks_training?: boolean
          category?: string
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          level?: string
          message?: string
          report_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "health_flags_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "health_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      health_reports: {
        Row: {
          alert_level: string
          blocks_plan: boolean
          created_at: string
          extracted: NonNullable<Json>
          file_mime: string | null
          file_path: string | null
          id: string
          missing_fields: NonNullable<Json>
          notes: string | null
          profile_mismatches: NonNullable<Json>
          reminder_enabled: boolean
          reminder_time: string
          report_date: string | null
          report_type: string
          review_date: string | null
          reviewed_by_professional: boolean
          summary: string | null
          title: string
          updated_at: string
          upload_status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_level?: string
          blocks_plan?: boolean
          created_at?: string
          extracted?: NonNullable<Json>
          file_mime?: string | null
          file_path?: string | null
          id?: string
          missing_fields?: NonNullable<Json>
          notes?: string | null
          profile_mismatches?: NonNullable<Json>
          reminder_enabled?: boolean
          reminder_time?: string
          report_date?: string | null
          report_type?: string
          review_date?: string | null
          reviewed_by_professional?: boolean
          summary?: string | null
          title?: string
          updated_at?: string
          upload_status?: string
          user_id: string
        }
        Update: {
          alert_level?: string
          blocks_plan?: boolean
          created_at?: string
          extracted?: NonNullable<Json>
          file_mime?: string | null
          file_path?: string | null
          id?: string
          missing_fields?: NonNullable<Json>
          notes?: string | null
          profile_mismatches?: NonNullable<Json>
          reminder_enabled?: boolean
          reminder_time?: string
          report_date?: string | null
          report_type?: string
          review_date?: string | null
          reviewed_by_professional?: boolean
          summary?: string | null
          title?: string
          updated_at?: string
          upload_status?: string
          user_id?: string
        }
        Relationships: []
      }
      meals: {
        Row: {
          analysis: NonNullable<Json>
          calories: number
          carbs: number
          consumed_at: string
          created_at: string
          fat: number
          fiber: number
          foods: NonNullable<Json>
          grade: string | null
          id: string
          meal_score: number | null
          meal_type: string | null
          micros: NonNullable<Json>
          name: string
          protein: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis?: NonNullable<Json>
          calories?: number
          carbs?: number
          consumed_at?: string
          created_at?: string
          fat?: number
          fiber?: number
          foods?: NonNullable<Json>
          grade?: string | null
          id?: string
          meal_score?: number | null
          meal_type?: string | null
          micros?: NonNullable<Json>
          name: string
          protein?: number
          user_id: string
        }
        Update: {
          analysis?: NonNullable<Json>
          calories?: number
          carbs?: number
          consumed_at?: string
          created_at?: string
          fat?: number
          fiber?: number
          foods?: NonNullable<Json>
          grade?: string | null
          id?: string
          meal_score?: number | null
          meal_type?: string | null
          micros?: NonNullable<Json>
          name?: string
          protein?: number
          user_id?: string
        }
        Relationships: []
      }
      micro_wins: {
        Row: {
          created_at: string
          detail: string | null
          id: string
          kind: string
          log_date: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          id?: string
          kind?: string
          log_date: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          id?: string
          kind?: string
          log_date?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      pantry_scans: {
        Row: {
          best_pick: string | null
          created_at: string
          id: string
          items: NonNullable<Json>
          meal_ideas: NonNullable<Json>
          missing_staples: NonNullable<Json>
          note: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_pick?: string | null
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          meal_ideas?: NonNullable<Json>
          missing_staples?: NonNullable<Json>
          note?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          best_pick?: string | null
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          meal_ideas?: NonNullable<Json>
          missing_staples?: NonNullable<Json>
          note?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      plan_adjustments: {
        Row: {
          adherence_pct: number | null
          applied_on: string
          created_at: string
          id: string
          new_calories: number | null
          new_protein: number | null
          old_calories: number | null
          old_protein: number | null
          reason: string
          safety_note: string | null
          trend_kg_per_week: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          adherence_pct?: number | null
          applied_on?: string
          created_at?: string
          id?: string
          new_calories?: number | null
          new_protein?: number | null
          old_calories?: number | null
          old_protein?: number | null
          reason: string
          safety_note?: string | null
          trend_kg_per_week?: number | null
          user_id: string
        }
        Update: {
          adherence_pct?: number | null
          applied_on?: string
          created_at?: string
          id?: string
          new_calories?: number | null
          new_protein?: number | null
          old_calories?: number | null
          old_protein?: number | null
          reason?: string
          safety_note?: string | null
          trend_kg_per_week?: number | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          activity_level: string | null
          age: number | null
          allergies: string[]
          calorie_target: number | null
          carbs_target: number | null
          competition_level: string | null
          conditions: string[] | null
          consent_ai: boolean
          consent_analytics: boolean
          country: string | null
          created_at: string
          daily_budget: number | null
          daily_schedule: string | null
          equipment: string[]
          exam_mode: boolean
          exam_until: string | null
          fat_target: number | null
          fiber_target: number | null
          fitness_level: string | null
          food_preference: string | null
          full_name: string | null
          gender: string | null
          goal: string | null
          goals: string[]
          growth_mode: boolean
          height_cm: number | null
          id: string
          injuries: NonNullable<Json>
          lifestyle: string[] | null
          medications: string[] | null
          onboarded: boolean
          protein_target: number | null
          reminder_times: NonNullable<Json>
          reminders_enabled: boolean
          season_phase: string | null
          sleep_time: string | null
          sport: string | null
          sport_discipline: string | null
          sport_event: string | null
          sport_position: string | null
          theme: string
          timezone: string | null
          training_days_per_week: number | null
          training_hours_per_day: number | null
          training_schedule: NonNullable<Json>
          updated_at: string
          wake_time: string | null
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          activity_level?: string | null
          age?: number | null
          allergies?: string[]
          calorie_target?: number | null
          carbs_target?: number | null
          competition_level?: string | null
          conditions?: string[] | null
          consent_ai?: boolean
          consent_analytics?: boolean
          country?: string | null
          created_at?: string
          daily_budget?: number | null
          daily_schedule?: string | null
          equipment?: string[]
          exam_mode?: boolean
          exam_until?: string | null
          fat_target?: number | null
          fiber_target?: number | null
          fitness_level?: string | null
          food_preference?: string | null
          full_name?: string | null
          gender?: string | null
          goal?: string | null
          goals?: string[]
          growth_mode?: boolean
          height_cm?: number | null
          id: string
          injuries?: NonNullable<Json>
          lifestyle?: string[] | null
          medications?: string[] | null
          onboarded?: boolean
          protein_target?: number | null
          reminder_times?: NonNullable<Json>
          reminders_enabled?: boolean
          season_phase?: string | null
          sleep_time?: string | null
          sport?: string | null
          sport_discipline?: string | null
          sport_event?: string | null
          sport_position?: string | null
          theme?: string
          timezone?: string | null
          training_days_per_week?: number | null
          training_hours_per_day?: number | null
          training_schedule?: NonNullable<Json>
          updated_at?: string
          wake_time?: string | null
          weight_kg?: number | null
        }
        Update: {
          activity_level?: string | null
          age?: number | null
          allergies?: string[]
          calorie_target?: number | null
          carbs_target?: number | null
          competition_level?: string | null
          conditions?: string[] | null
          consent_ai?: boolean
          consent_analytics?: boolean
          country?: string | null
          created_at?: string
          daily_budget?: number | null
          daily_schedule?: string | null
          equipment?: string[]
          exam_mode?: boolean
          exam_until?: string | null
          fat_target?: number | null
          fiber_target?: number | null
          fitness_level?: string | null
          food_preference?: string | null
          full_name?: string | null
          gender?: string | null
          goal?: string | null
          goals?: string[]
          growth_mode?: boolean
          height_cm?: number | null
          id?: string
          injuries?: NonNullable<Json>
          lifestyle?: string[] | null
          medications?: string[] | null
          onboarded?: boolean
          protein_target?: number | null
          reminder_times?: NonNullable<Json>
          reminders_enabled?: boolean
          season_phase?: string | null
          sleep_time?: string | null
          sport?: string | null
          sport_discipline?: string | null
          sport_event?: string | null
          sport_position?: string | null
          theme?: string
          timezone?: string | null
          training_days_per_week?: number | null
          training_hours_per_day?: number | null
          training_schedule?: NonNullable<Json>
          updated_at?: string
          wake_time?: string | null
          weight_kg?: number | null
        }
        Relationships: []
      }
      program_report_requirements: {
        Row: {
          countdown_days: number
          created_at: string
          daily_reminder: boolean
          due_date: string | null
          id: string
          program: string
          region: string
          required: boolean
          required_report_types: NonNullable<Json>
          satisfied_by: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          countdown_days?: number
          created_at?: string
          daily_reminder?: boolean
          due_date?: string | null
          id?: string
          program: string
          region?: string
          required?: boolean
          required_report_types?: NonNullable<Json>
          satisfied_by?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          countdown_days?: number
          created_at?: string
          daily_reminder?: boolean
          due_date?: string | null
          id?: string
          program?: string
          region?: string
          required?: boolean
          required_report_types?: NonNullable<Json>
          satisfied_by?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_report_requirements_satisfied_by_fkey"
            columns: ["satisfied_by"]
            isOneToOne: false
            referencedRelation: "health_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      sports: {
        Row: {
          aliases: string[]
          category: string
          confidence: string
          contact_level: string
          created_at: string
          created_by: string | null
          data_source: string
          disciplines: string[]
          energy_aerobic: number
          energy_alactic: number
          energy_glycolytic: number
          events: string[]
          id: string
          name: string
          popularity: number
          positions: string[]
          primary_qualities: string[]
          slug: string | null
          typical_season: string | null
          updated_at: string
          weight_sensitive: boolean
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          category?: string
          confidence?: string
          contact_level?: string
          created_at?: string
          created_by?: string | null
          data_source?: string
          disciplines?: string[]
          energy_aerobic?: number
          energy_alactic?: number
          energy_glycolytic?: number
          events?: string[]
          id?: string
          name: string
          popularity?: number
          positions?: string[]
          primary_qualities?: string[]
          slug?: string | null
          typical_season?: string | null
          updated_at?: string
          weight_sensitive?: boolean
        }
        Update: {
          aliases?: string[]
          category?: string
          confidence?: string
          contact_level?: string
          created_at?: string
          created_by?: string | null
          data_source?: string
          disciplines?: string[]
          energy_aerobic?: number
          energy_alactic?: number
          energy_glycolytic?: number
          events?: string[]
          id?: string
          name?: string
          popularity?: number
          positions?: string[]
          primary_qualities?: string[]
          slug?: string | null
          typical_season?: string | null
          updated_at?: string
          weight_sensitive?: boolean
        }
        Relationships: []
      }
      training_plans: {
        Row: {
          active: boolean
          adjustments: NonNullable<Json>
          age_range: string | null
          created_at: string
          days_per_week: number
          equipment: string[]
          fitness_level: string | null
          focus: string[]
          goal: string | null
          id: string
          inputs_signature: string | null
          name: string
          rationale: string | null
          safety_notes: string[]
          session_minutes: number
          sport: string | null
          updated_at: string
          user_id: string
          week: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          adjustments?: NonNullable<Json>
          age_range?: string | null
          created_at?: string
          days_per_week?: number
          equipment?: string[]
          fitness_level?: string | null
          focus?: string[]
          goal?: string | null
          id?: string
          inputs_signature?: string | null
          name?: string
          rationale?: string | null
          safety_notes?: string[]
          session_minutes?: number
          sport?: string | null
          updated_at?: string
          user_id: string
          week?: NonNullable<Json>
        }
        Update: {
          active?: boolean
          adjustments?: NonNullable<Json>
          age_range?: string | null
          created_at?: string
          days_per_week?: number
          equipment?: string[]
          fitness_level?: string | null
          focus?: string[]
          goal?: string | null
          id?: string
          inputs_signature?: string | null
          name?: string
          rationale?: string | null
          safety_notes?: string[]
          session_minutes?: number
          sport?: string | null
          updated_at?: string
          user_id?: string
          week?: NonNullable<Json>
        }
        Relationships: []
      }
      workouts: {
        Row: {
          blocks: NonNullable<Json>
          calories_burned: number | null
          completed: boolean
          created_at: string
          duration_min: number
          exercises: NonNullable<Json>
          id: string
          intensity: string
          name: string
          notes: string | null
          perceived_effort: number | null
          plan_id: string | null
          rest_day: boolean
          scheduled_for: string
          updated_at: string
          user_id: string
          workout_type: string
        }
        ComputedFields: never
        Insert: {
          blocks?: NonNullable<Json>
          calories_burned?: number | null
          completed?: boolean
          created_at?: string
          duration_min?: number
          exercises?: NonNullable<Json>
          id?: string
          intensity?: string
          name: string
          notes?: string | null
          perceived_effort?: number | null
          plan_id?: string | null
          rest_day?: boolean
          scheduled_for?: string
          updated_at?: string
          user_id: string
          workout_type?: string
        }
        Update: {
          blocks?: NonNullable<Json>
          calories_burned?: number | null
          completed?: boolean
          created_at?: string
          duration_min?: number
          exercises?: NonNullable<Json>
          id?: string
          intensity?: string
          name?: string
          notes?: string | null
          perceived_effort?: number | null
          plan_id?: string | null
          rest_day?: boolean
          scheduled_for?: string
          updated_at?: string
          user_id?: string
          workout_type?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
