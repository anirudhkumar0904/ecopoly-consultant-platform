export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      consultants: {
        Row: {
          id: string
          display_id: string
          appointment_id: string
          kit_number: string | null
          name: string
          email: string
          mobile: string
          profession: string | null
          status: 'Pending' | 'Accepted' | 'Suspended' | 'Terminated'
          learning_status: 'Not Started' | 'In Progress' | 'Completed'
          learning_progress_percentage: number
          digital_signature: string | null
          ip_address: string | null
          created_at: string
          updated_at: string
          deleted_at: string | null
          accepted_at: string | null
        }
        Insert: {
          id?: string
          display_id: string
          appointment_id: string
          kit_number?: string | null
          name: string
          email: string
          mobile: string
          profession?: string | null
          status?: 'Pending' | 'Accepted' | 'Suspended' | 'Terminated'
          learning_status?: 'Not Started' | 'In Progress' | 'Completed'
          learning_progress_percentage?: number
          digital_signature?: string | null
          ip_address?: string | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
          accepted_at?: string | null
        }
        Update: {
          id?: string
          display_id?: string
          appointment_id?: string
          kit_number?: string | null
          name?: string
          email?: string
          mobile?: string
          profession?: string | null
          status?: 'Pending' | 'Accepted' | 'Suspended' | 'Terminated'
          learning_status?: 'Not Started' | 'In Progress' | 'Completed'
          learning_progress_percentage?: number
          digital_signature?: string | null
          ip_address?: string | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
          accepted_at?: string | null
        }
      }
      // Future tables will be added here (wallets, tasks, projects, etc.)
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
