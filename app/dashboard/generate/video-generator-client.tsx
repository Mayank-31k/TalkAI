"use client"

import { useState } from "react"
import { User } from "@supabase/supabase-js"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, Loader2, Video, Download, Image as ImageIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

interface VideoGeneratorClientProps {
  user: User
}

type Quality = "low" | "medium" | "high" | "ultra"

interface GenerationResult {
  video_url: string
  thumbnail_url?: string
  duration?: number
}

export function VideoGeneratorClient({ user }: VideoGeneratorClientProps) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [script, setScript] = useState("")
  const [quality, setQuality] = useState<Quality>("medium")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationStatus, setGenerationStatus] = useState<string>("")
  const [generatedVideo, setGeneratedVideo] = useState<GenerationResult | null>(null)
  const { toast } = useToast()

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid file type",
          description: "Please upload an image file (JPG, PNG, etc.)",
          variant: "destructive",
        })
        return
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload an image smaller than 10MB",
          variant: "destructive",
        })
        return
      }

      setSelectedImage(file)

      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!selectedImage) {
      toast({
        title: "No image selected",
        description: "Please upload an image first",
        variant: "destructive",
      })
      return
    }

    if (!script.trim()) {
      toast({
        title: "No script provided",
        description: "Please enter a script for your video",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)
    setGenerationStatus("Uploading image...")
    setGeneratedVideo(null)

    try {
      // Convert image to base64
      const base64Image = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result as string)
        reader.onerror = () => reject(new Error("Failed to read image file"))
        reader.readAsDataURL(selectedImage)
      })

      setGenerationStatus("Generating video...")

      // Call API route
      const response = await fetch("/api/generate-video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: base64Image,
          script: script,
          quality: quality,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to generate video")
      }

      const data = await response.json()

      setGeneratedVideo(data)
      setGenerationStatus("Video generated successfully!")

      toast({
        title: "Success!",
        description: "Your video has been generated",
      })

    } catch (error) {
      console.error("Generation error:", error)
      toast({
        title: "Generation failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      })
      setGenerationStatus("")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = async () => {
    if (!generatedVideo?.video_url) return

    try {
      const response = await fetch(generatedVideo.video_url)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `generated-video-${Date.now()}.mp4`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      toast({
        title: "Download failed",
        description: "Failed to download the video",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Generate AI Video</h1>
          <p className="text-muted-foreground">
            Upload an image, write a script, and generate a realistic talking video
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Input Section */}
          <div className="space-y-6">
            {/* Image Upload */}
            <Card>
              <CardHeader>
                <CardTitle>1. Upload Image</CardTitle>
                <CardDescription>
                  Upload a portrait image (JPG, PNG, max 10MB)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Label htmlFor="image-upload" className="cursor-pointer">
                    <div className="border-2 border-dashed rounded-lg p-8 hover:border-primary transition-colors">
                      {imagePreview ? (
                        <div className="relative aspect-square w-full max-w-sm mx-auto">
                          <Image
                            src={imagePreview}
                            alt="Preview"
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <Upload className="h-8 w-8" />
                          <span className="text-sm font-medium">
                            Click to upload image
                          </span>
                        </div>
                      )}
                    </div>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={isGenerating}
                    />
                  </Label>
                  {selectedImage && (
                    <p className="text-sm text-muted-foreground">
                      Selected: {selectedImage.name}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Script Input */}
            <Card>
              <CardHeader>
                <CardTitle>2. Write Script</CardTitle>
                <CardDescription>
                  Enter the text you want the character to say
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Hello! Welcome to my video. Today I'm going to show you..."
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                  className="min-h-[150px] resize-none"
                  disabled={isGenerating}
                />
                <p className="text-sm text-muted-foreground mt-2">
                  {script.length} characters
                </p>
              </CardContent>
            </Card>

            {/* Quality Selection */}
            <Card>
              <CardHeader>
                <CardTitle>3. Select Quality</CardTitle>
                <CardDescription>
                  Choose output video quality
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select
                  value={quality}
                  onValueChange={(value: Quality) => setQuality(value)}
                  disabled={isGenerating}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (480p) - Fast</SelectItem>
                    <SelectItem value="medium">Medium (720p) - Balanced</SelectItem>
                    <SelectItem value="high">High (1080p) - Quality</SelectItem>
                    <SelectItem value="ultra">Ultra (4K) - Best</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !selectedImage || !script.trim()}
              className="w-full"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Video className="mr-2 h-5 w-5" />
                  Generate Video
                </>
              )}
            </Button>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <Card className="lg:sticky lg:top-8">
              <CardHeader>
                <CardTitle>Generated Video</CardTitle>
                <CardDescription>
                  Your video will appear here
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Status */}
                  {isGenerating && generationStatus && (
                    <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      <span className="text-sm">{generationStatus}</span>
                    </div>
                  )}

                  {/* Video Player */}
                  {generatedVideo ? (
                    <div className="space-y-4">
                      <div className="relative aspect-video w-full bg-black rounded-lg overflow-hidden">
                        <video
                          src={generatedVideo.video_url}
                          controls
                          className="w-full h-full"
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>

                      {generatedVideo.duration && (
                        <p className="text-sm text-muted-foreground">
                          Duration: {generatedVideo.duration.toFixed(1)}s
                        </p>
                      )}

                      <Button
                        onClick={handleDownload}
                        variant="outline"
                        className="w-full"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download Video
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                      <ImageIcon className="h-12 w-12 mb-4 opacity-50" />
                      <p className="text-sm">No video generated yet</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
