"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertTriangle } from "lucide-react"

interface SafetyWarningScreenProps {
  onConfirm: () => void
}

export function SafetyWarningScreen({ onConfirm }: SafetyWarningScreenProps) {
  const [isChecked, setIsChecked] = useState(false)

  const safetyRequirements = [
    "Turn off power at the circuit breaker",
    "Unplug the device completely",
    "Ensure hands are dry",
    "Use insulated tools only",
    "Never work on live circuits",
  ]

  return (
    <div className="min-h-screen bg-background p-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold text-foreground font-serif">Safety First</h1>
          <p className="text-muted-foreground text-sm">Please read these important safety requirements</p>
        </div>

        <Card className="bg-destructive/10 border-destructive/20 mb-6">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Electrical Safety Warning
            </CardTitle>
            <p className="text-sm text-muted-foreground">Please read and confirm before proceeding</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Safety Requirements:</h4>
              <ul className="space-y-2">
                {safetyRequirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-2 flex-shrink-0" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-card rounded-lg border border-border">
            <Checkbox
              id="safety-confirm"
              checked={isChecked}
              onCheckedChange={(checked) => setIsChecked(checked as boolean)}
              className="mt-0.5"
            />
            <label htmlFor="safety-confirm" className="text-sm text-card-foreground leading-relaxed cursor-pointer">
              Power is completely disconnected and I understand the risks
            </label>
          </div>

          <Button
            onClick={onConfirm}
            disabled={!isChecked}
            className="w-full h-12 bg-chart-5 hover:bg-chart-5/90 text-white font-medium"
          >
            I Understand - Continue
          </Button>

          <div className="text-center">
            <Button variant="link" className="text-muted-foreground">
              Find Local Professionals
            </Button>
          </div>
        </div>

        <Card className="mt-6 bg-muted/50 border-border">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              <strong>Disclaimer:</strong> This repair advice is provided for informational purposes only. Work at your
              own risk. Always disconnect power/gas before starting any repair. If you're unsure about any step, consult
              a qualified professional.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
