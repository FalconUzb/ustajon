"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, Mic, ArrowLeft, X } from "lucide-react"
import type { RepairData } from "@/app/page"

interface RepairFormProps {
  onSubmit: (data: RepairData) => void
  onBack: () => void
  preSelectedCategory?: string
}

export function RepairForm({ onSubmit, onBack, preSelectedCategory }: RepairFormProps) {
  const [description, setDescription] = useState("")
  const [photos, setPhotos] = useState<File[]>([])
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([])
  const [audio, setAudio] = useState<File | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>(preSelectedCategory || "")
  const [validationError, setValidationError] = useState<string>("")

  const categories = [
    { id: "tv", name: "TV & Display", icon: "📺" },
    { id: "phone", name: "Phone", icon: "📱" },
    { id: "washing-machine", name: "Washing Machine", icon: "🧺" },
    { id: "small-appliances", name: "Small Appliances", icon: "🔌" },
  ]

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setPhotos(files)

      // Create previews
      const previews = files.map((file) => URL.createObjectURL(file))
      setPhotoPreviews(previews)
    }
  }

  const removePhoto = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index)
    const newPreviews = photoPreviews.filter((_, i) => i !== index)
    setPhotos(newPhotos)
    setPhotoPreviews(newPreviews)
  }

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAudio(e.target.files[0])
    }
  }

  const convertFilesToBase64 = (files: File[]): Promise<string[]> => {
    return Promise.all(
      files.map((file) => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(reader.result as string)
          reader.onerror = reject
          reader.readAsDataURL(file)
        })
      }),
    )
  }

  const handleSubmit = async () => {
    setValidationError("")

    if (!description.trim()) {
      setValidationError("Пожалуйста, опишите проблему")
      return
    }

    if (photos.length < 3) {
      setValidationError("Необходимо загрузить минимум 3 фотографии")
      return
    }

    if (!selectedCategory) {
      setValidationError("Пожалуйста, выберите категорию устройства")
      return
    }

    try {
      // Convert photos to base64 data URLs
      const photoDataUrls = await convertFilesToBase64(photos)

      onSubmit({
        description,
        photos: photoDataUrls, // Send base64 data URLs instead of File objects
        audio,
        category: selectedCategory,
      })
    } catch (error) {
      setValidationError("Ошибка при обработке фотографий. Попробуйте еще раз.")
    }
  }

  return (
    <div className="min-h-screen bg-background p-4">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-xl font-semibold text-foreground font-serif">Repair Assistant</h1>
          <p className="text-sm text-muted-foreground">Help us identify your device and issue</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Device Category */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 font-serif">Device Category</h3>
          <p className="text-sm text-muted-foreground mb-4">Select the type of device you need help with</p>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => (
              <Card
                key={category.id}
                className={`cursor-pointer transition-colors ${
                  selectedCategory === category.name
                    ? "ring-2 ring-primary bg-primary/10 border-primary"
                    : "bg-card border-border hover:bg-accent"
                }`}
                onClick={() => setSelectedCategory(category.name)}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <h4 className="font-medium text-card-foreground text-sm">{category.name}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Device Photos */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2 font-serif">Device Photos</h3>
          <p className="text-sm text-muted-foreground mb-4">Add 1-3 clear photos of your device and model label</p>

          <input
            type="file"
            id="photo-upload"
            multiple
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
            required
          />

          <Button
            variant="outline"
            className={`w-full h-20 flex flex-col gap-2 mb-4 ${
              photos.length < 3 ? "border-red-500 border-dashed" : "border-green-500"
            }`}
            onClick={() => document.getElementById("photo-upload")?.click()}
          >
            <Camera className="w-6 h-6" />
            <span className="text-sm font-medium">Upload Photos*</span>
            <span className="text-xs text-muted-foreground">
              {photos.length}/3 минимум ({photos.length < 3 ? "обязательно" : "готово"})
            </span>
          </Button>

          {/* Photo Previews */}
          {photoPreviews.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-4">
              {photoPreviews.map((preview, index) => (
                <div key={index} className="relative">
                  <img
                    src={preview || "/placeholder.svg"}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-20 object-cover rounded-lg border border-border"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute -top-2 -right-2 w-6 h-6"
                    onClick={() => removePhoto(index)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Problem Description */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2 font-serif">Describe the Problem</h3>
          <p className="text-sm text-muted-foreground mb-4">Tell us what's wrong in a few words (max 280 characters)</p>
          <Textarea
            placeholder={
              selectedCategory
                ? `Describe the issue with your ${selectedCategory.toLowerCase()}...`
                : "Describe what's wrong with your device..."
            }
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[120px] bg-card border-border text-card-foreground resize-none"
            maxLength={280}
          />
          <div className="text-right text-xs text-muted-foreground mt-1">{description.length}/280 characters</div>
        </div>

        {/* Optional Audio */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2 font-serif">Audio Description (Optional)</h3>
          <p className="text-sm text-muted-foreground mb-4">Record audio to describe sounds or additional details</p>

          <input type="file" id="audio-upload" accept="audio/*" onChange={handleAudioUpload} className="hidden" />

          <Button
            variant="outline"
            className="w-full h-16 flex flex-col gap-2 bg-transparent"
            onClick={() => document.getElementById("audio-upload")?.click()}
          >
            <Mic className="w-5 h-5" />
            <span className="text-sm">Record Audio</span>
            {audio && <span className="text-xs text-green-600">Audio recorded</span>}
          </Button>
        </div>

        {/* Validation Error */}
        {validationError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{validationError}</p>
          </div>
        )}

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
          disabled={!description.trim() || photos.length < 3 || !selectedCategory}
        >
          Get Repair Plan
        </Button>
      </div>
    </div>
  )
}
