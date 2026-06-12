// Database types for the Lumina schema (supabase/migrations/0001_initial_schema.sql).
// Hand-authored in Phase A because the remote build environment cannot run the
// local Supabase stack. Regenerate against a running instance with:
//   pnpm supabase gen types typescript --local > src/lib/db-types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type SubscriptionStatus =
  | "none"
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          lumina_profile: Json
          subscription_status: SubscriptionStatus
          stripe_customer_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          lumina_profile?: Json
          subscription_status?: SubscriptionStatus
          stripe_customer_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          lumina_profile?: Json
          subscription_status?: SubscriptionStatus
          stripe_customer_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      family_members: {
        Row: {
          id: string
          owner_user_id: string
          name: string
          relationship: "child" | "partner" | "other"
          birth_date: string | null
          profile: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_user_id: string
          name: string
          relationship?: "child" | "partner" | "other"
          birth_date?: string | null
          profile?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          owner_user_id?: string
          name?: string
          relationship?: "child" | "partner" | "other"
          birth_date?: string | null
          profile?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      charts: {
        Row: {
          id: string
          user_id: string
          family_member_id: string | null
          chart_type: string
          birth_data: Json
          computed: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          family_member_id?: string | null
          chart_type?: string
          birth_data?: Json
          computed?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          family_member_id?: string | null
          chart_type?: string
          birth_data?: Json
          computed?: Json | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          id: string
          user_id: string
          family_member_id: string | null
          agent:
            | "life"
            | "couples"
            | "finance"
            | "quest"
            | "builder"
            | "onboarding"
          title: string | null
          status: "active" | "archived"
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          family_member_id?: string | null
          agent?:
            | "life"
            | "couples"
            | "finance"
            | "quest"
            | "builder"
            | "onboarding"
          title?: string | null
          status?: "active" | "archived"
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          family_member_id?: string | null
          agent?:
            | "life"
            | "couples"
            | "finance"
            | "quest"
            | "builder"
            | "onboarding"
          title?: string | null
          status?: "active" | "archived"
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          user_id: string
          role: "user" | "assistant" | "system"
          content: string
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          conversation_id: string
          user_id: string
          role: "user" | "assistant" | "system"
          content: string
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          conversation_id?: string
          user_id?: string
          role?: "user" | "assistant" | "system"
          content?: string
          metadata?: Json
          created_at?: string
        }
        Relationships: []
      }
      quests: {
        Row: {
          id: string
          user_id: string
          family_member_id: string | null
          subject: "math" | "science" | "history" | "language" | "art"
          title: string
          description: string | null
          status: "draft" | "active" | "completed" | "abandoned"
          progress: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          family_member_id?: string | null
          subject: "math" | "science" | "history" | "language" | "art"
          title: string
          description?: string | null
          status?: "draft" | "active" | "completed" | "abandoned"
          progress?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          family_member_id?: string | null
          subject?: "math" | "science" | "history" | "language" | "art"
          title?: string
          description?: string | null
          status?: "draft" | "active" | "completed" | "abandoned"
          progress?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      problem_atlas: {
        Row: {
          id: string
          slug: string
          title: string
          summary: string | null
          body: string | null
          category: string | null
          published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          summary?: string | null
          body?: string | null
          category?: string | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          summary?: string | null
          body?: string | null
          category?: string | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      builder_path_runs: {
        Row: {
          id: string
          user_id: string
          title: string
          goal: string | null
          status: "active" | "shipped" | "paused" | "abandoned"
          artifacts: Json
          started_at: string
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          goal?: string | null
          status?: "active" | "shipped" | "paused" | "abandoned"
          artifacts?: Json
          started_at?: string
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          goal?: string | null
          status?: "active" | "shipped" | "paused" | "abandoned"
          artifacts?: Json
          started_at?: string
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      usage_log: {
        Row: {
          id: string
          user_id: string
          event: string
          detail: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          event: string
          detail?: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          event?: string
          detail?: Json
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
