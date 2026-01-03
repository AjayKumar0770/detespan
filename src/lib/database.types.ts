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
            call_sessions: {
                Row: {
                    id: string
                    created_at: string
                    duration_seconds: number | null
                    risk_level: 'safe' | 'low' | 'medium' | 'high'
                    transcript: string | null
                    threats_detected: number
                }
                Insert: {
                    id?: string
                    created_at?: string
                    duration_seconds?: number | null
                    risk_level?: 'safe' | 'low' | 'medium' | 'high'
                    transcript?: string | null
                    threats_detected?: number
                }
                Update: {
                    id?: string
                    created_at?: string
                    duration_seconds?: number | null
                    risk_level?: 'safe' | 'low' | 'medium' | 'high'
                    transcript?: string | null
                    threats_detected?: number
                }
            }
            detected_threats: {
                Row: {
                    id: string
                    session_id: string
                    created_at: string
                    threat_type: string
                    risk_level: 'low' | 'medium' | 'high'
                    matched_pattern: string
                    context: string
                    explanation: string
                }
                Insert: {
                    id?: string
                    session_id: string
                    created_at?: string
                    threat_type: string
                    risk_level: 'low' | 'medium' | 'high'
                    matched_pattern: string
                    context: string
                    explanation: string
                }
                Update: {
                    id?: string
                    session_id?: string
                    created_at?: string
                    threat_type?: string
                    risk_level?: 'low' | 'medium' | 'high'
                    matched_pattern?: string
                    context?: string
                    explanation?: string
                }
            }
            user_settings: {
                Row: {
                    id: string
                    created_at: string
                    alert_sound_enabled: boolean
                    sensitivity_level: 'low' | 'medium' | 'high'
                    auto_save_transcripts: boolean
                }
                Insert: {
                    id?: string
                    created_at?: string
                    alert_sound_enabled?: boolean
                    sensitivity_level?: 'low' | 'medium' | 'high'
                    auto_save_transcripts?: boolean
                }
                Update: {
                    id?: string
                    created_at?: string
                    alert_sound_enabled?: boolean
                    sensitivity_level?: 'low' | 'medium' | 'high'
                    auto_save_transcripts?: boolean
                }
            }
        }
    }
}
