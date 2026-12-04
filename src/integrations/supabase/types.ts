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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      analyses: {
        Row: {
          created_at: string
          evidence: NonNullable<Json>
          field: string
          id: string
          job_description: string | null
          overall_score: number
          result: NonNullable<Json>
          resume_file_name: string | null
          resume_hash: string
          resume_text: string
          target_role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence?: NonNullable<Json>
          field: string
          id?: string
          job_description?: string | null
          overall_score?: number
          result: NonNullable<Json>
          resume_file_name?: string | null
          resume_hash: string
          resume_text: string
          target_role: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          evidence?: NonNullable<Json>
          field?: string
          id?: string
          job_description?: string | null
          overall_score?: number
          result?: NonNullable<Json>
          resume_file_name?: string | null
          resume_hash?: string
          resume_text?: string
          target_role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      analysis_cache: {
        Row: {
          cache_key: string
          created_at: string
          result: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cache_key: string
          created_at?: string
          result: NonNullable<Json>
        }
        Update: {
          cache_key?: string
          created_at?: string
          result?: NonNullable<Json>
        }
        Relationships: []
      }
      analysis_logs: {
        Row: {
          created_at: string
          field: string | null
          id: string
          model: string | null
          overall_score: number | null
          session_id: string | null
          target_role: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          field?: string | null
          id?: string
          model?: string | null
          overall_score?: number | null
          session_id?: string | null
          target_role?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          field?: string | null
          id?: string
          model?: string | null
          overall_score?: number | null
          session_id?: string | null
          target_role?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      jobs: {
        Row: {
          company: string
          created_at: string
          deadline: string | null
          id: string
          raw_input: string
          recruiter_id: string
          rubric: NonNullable<Json>
          share_slug: string
          status: string
          structured_requirements: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string
          created_at?: string
          deadline?: string | null
          id?: string
          raw_input?: string
          recruiter_id: string
          rubric?: NonNullable<Json>
          share_slug: string
          status?: string
          structured_requirements?: NonNullable<Json>
          title: string
          updated_at?: string
        }
        Update: {
          company?: string
          created_at?: string
          deadline?: string | null
          id?: string
          raw_input?: string
          recruiter_id?: string
          rubric?: NonNullable<Json>
          share_slug?: string
          status?: string
          structured_requirements?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      submissions: {
        Row: {
          analysis_result: NonNullable<Json>
          candidate_email: string | null
          candidate_name: string | null
          id: string
          job_id: string
          links: NonNullable<Json>
          resume_file_name: string | null
          resume_text: string
          score: number
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          analysis_result: NonNullable<Json>
          candidate_email?: string | null
          candidate_name?: string | null
          id?: string
          job_id: string
          links?: NonNullable<Json>
          resume_file_name?: string | null
          resume_text: string
          score?: number
          submitted_at?: string
        }
        Update: {
          analysis_result?: NonNullable<Json>
          candidate_email?: string | null
          candidate_name?: string | null
          id?: string
          job_id?: string
          links?: NonNullable<Json>
          resume_file_name?: string | null
          resume_text?: string
          score?: number
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      job_is_open: { Args: { _job_id: string }; Returns: boolean }
      public_job_by_slug: {
        Args: { _slug: string }
        Returns: {
          company: string
          deadline: string
          id: string
          status: string
          structured_requirements: Json
          title: string
        }[]
      }
      public_job_rank: {
        Args: { _score: number; _slug: string }
        Returns: {
          rank: number
          top_name: string
          top_score: number
          total: number
        }[]
      }
      public_job_rubric: { Args: { _slug: string }; Returns: Json }
      public_job_standings: {
        Args: { _slug: string }
        Returns: {
          name: string
          rank: number
          score: number
        }[]
      }
    }
    Enums: {
      app_role: "student" | "recruiter"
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
      app_role: ["student", "recruiter"],
    },
  },
} as const
