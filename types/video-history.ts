export interface VideoHistory {
  id: string
  user_id: string
  video_url: string | null
  thumbnail_url: string | null
  script: string | null
  image_url: string | null
  status: 'processing' | 'completed' | 'failed'
  duration: number | null
  created_at: string
  updated_at: string
  metadata: Record<string, any>
}

export interface CreateVideoHistoryInput {
  script: string
  image_url: string
  metadata?: Record<string, any>
}

export interface UpdateVideoHistoryInput {
  video_url?: string
  thumbnail_url?: string
  status?: 'processing' | 'completed' | 'failed'
  duration?: number
  metadata?: Record<string, any>
}
