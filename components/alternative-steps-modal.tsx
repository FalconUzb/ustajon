"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface AlternativeStepsModalProps {
  onClose: () => void
  onShowAlternative: () => void
}

export function AlternativeStepsModal({ onClose, onShowAlternative }: AlternativeStepsModalProps) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg font-serif">Didn't work? Let's try another path</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>

        <CardContent className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground mb-4">
              Sometimes the first approach doesn't work. Let's try alternative solutions for your device.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                Washing Machine
              </Badge>
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                Samsung
              </Badge>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={onShowAlternative}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Show Alternative Steps
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="w-full bg-card border-border hover:bg-accent text-card-foreground"
            >
              Try Again Later
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
