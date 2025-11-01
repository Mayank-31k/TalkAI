import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import * as fal from "@fal-ai/client"

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get request body
    const body = await request.json()
    const { image, script, quality } = body

    // Validate inputs
    if (!image || !script) {
      return NextResponse.json(
        { error: "Missing required fields: image and script" },
        { status: 400 }
      )
    }

    // Get FAL API key
    const falApiKey = process.env.FAL_API_KEY
    if (!falApiKey) {
      console.error("FAL_API_KEY not configured")
      return NextResponse.json(
        { error: "API configuration error" },
        { status: 500 }
      )
    }

    // Configure fal.ai client
    fal.config({
      credentials: falApiKey,
    })

    // Map quality to resolution
    const qualityMap = {
      low: "480p",
      medium: "720p",
      high: "1080p",
      ultra: "4k",
    }

    const resolution = qualityMap[quality as keyof typeof qualityMap] || "720p"

    // Call fal.ai API for veed.io Fabric 1.0
    const result = await fal.subscribe("fal-ai/veed-io/fabric", {
      input: {
        image_url: image,
        prompt: script,
        audio_prompt: script,
        resolution: resolution,
        num_inference_steps: 50,
        guidance_scale: 7.5,
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS") {
          console.log("Video generation in progress...")
        }
      },
    })

    // Return the video URL
    return NextResponse.json({
      video_url: result.data?.video?.url || result.data?.video_url || result.data?.url,
      thumbnail_url: result.data?.thumbnail_url,
      duration: result.data?.duration,
    })

  } catch (error) {
    console.error("Error generating video:", error)
    return NextResponse.json(
      { error: "Internal server error", message: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}
