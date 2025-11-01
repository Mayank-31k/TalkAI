'use client'

import { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Video, Sparkles } from 'lucide-react'
import { VideoHistory } from '@/components/video-history'
import Link from 'next/link'

interface DashboardClientProps {
  user: User
}

export function DashboardClient({ user }: DashboardClientProps) {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back!</p>
        </div>

        {/* Generate Video CTA */}
        <Card className="mb-8 border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <CardTitle>Create AI Talking Video</CardTitle>
            </div>
            <CardDescription>
              Upload an image, write a script, and generate a realistic talking video in minutes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="w-full sm:w-auto">
                  <Video className="mr-2 h-5 w-5" />
                  Generate Video Now
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Upgrade Required</DialogTitle>
                  <DialogDescription>
                    Buy a plan in order to generate videos
                  </DialogDescription>
                </DialogHeader>
                <div className="flex justify-center pt-4">
                  <Link href="/pricing">
                    <Button onClick={() => setDialogOpen(false)}>
                      Check Pricing
                    </Button>
                  </Link>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Video History Section */}
        <VideoHistory userId={user.id} />

      </div>
    </div>
  )
}