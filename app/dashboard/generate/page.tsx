import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { VideoGeneratorClient } from "./video-generator-client"

export default async function GeneratePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return <VideoGeneratorClient user={user} />
}
