"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, Wrench, Play, Lock, MoreVertical } from "lucide-react"
import type { RepairData } from "@/app/page"
import { useState } from "react"

interface RepairGuideScreenProps {
  data: RepairData
  onProblemSolved: () => void
  onStillNotWorking: () => void
  onUnlockPlan: () => void
  onBack: () => void
}

export function RepairGuideScreen({
  data,
  onProblemSolved,
  onStillNotWorking,
  onUnlockPlan,
  onBack,
}: RepairGuideScreenProps) {
  const [showStepMedia, setShowStepMedia] = useState<number | null>(null)

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "bg-chart-5"
    if (confidence >= 60) return "bg-chart-3"
    return "bg-chart-4"
  }

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 80) return "High Confidence"
    if (confidence >= 60) return "Medium Confidence"
    return "Low Confidence"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b border-border p-4 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-semibold text-foreground text-sm">{data.deviceName}</h1>
              <div className="flex items-center gap-2">
                <Badge className={`${getConfidenceColor(data.confidence || 0)} text-white text-xs`}>
                  {getConfidenceLabel(data.confidence || 0)}: {data.confidence}%
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Diagnosis Summary */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg font-serif">Diagnosis Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-card-foreground text-sm leading-relaxed mb-4">{data.diagnosis}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>30-45 minutes</span>
              </div>
              <div className="flex items-center gap-1">
                <Wrench className="w-4 h-4" />
                <span>Beginner</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Repair Steps */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 font-serif">Repair Steps</h2>
          <div className="space-y-3">
            {data.steps?.map((step, index) => (
              <Card key={step.id} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-medium">
                          {step.id}
                        </div>
                        <h3 className="font-medium text-card-foreground text-sm">{step.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed ml-8">{step.description}</p>
                      {!step.locked && (
                        <Button
                          variant="link"
                          className="ml-8 p-0 h-auto text-primary text-sm"
                          onClick={() => setShowStepMedia(step.id || index + 1)}
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Show step media (1)
                        </Button>
                      )}
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Locked Steps */}
            {data.steps?.some((step) => step.locked) && (
              <>
                <Card className="bg-muted/50 border-border">
                  <CardContent className="p-4 text-center">
                    <Lock className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <h3 className="font-medium text-foreground mb-1">Continue Reading</h3>
                    <p className="text-sm text-muted-foreground mb-3">Unlock this repair plan to see all steps</p>
                    <Button onClick={onUnlockPlan} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Unlock Plan
                    </Button>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>

        {/* Tools & Parts */}
        <div className="grid gap-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-serif">Required Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.tools?.map((tool, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-card-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {tool}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-serif">Replacement Parts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.parts?.map((part, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{part.name}</p>
                      <p className="text-xs text-muted-foreground">PN: {part.partNumber}</p>
                    </div>
                    <span className="text-sm font-medium text-chart-5">{part.price}</span>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-3 bg-card border-border hover:bg-accent">
                  Find Part Online
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <Button
            onClick={onProblemSolved}
            className="w-full h-12 bg-chart-5 hover:bg-chart-5/90 text-white font-medium"
          >
            Problem Solved
          </Button>
          <Button
            onClick={onStillNotWorking}
            variant="outline"
            className="w-full h-12 bg-card border-border hover:bg-accent text-card-foreground"
          >
            Still Not Working
          </Button>
        </div>
      </div>

      {/* Step Media Modal */}
      {showStepMedia && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-lg p-6 max-w-sm w-full">
            <h3 className="font-semibold text-foreground mb-4">Step {showStepMedia} Media</h3>
            <div className="bg-muted rounded-lg h-48 flex items-center justify-center mb-4">
              <Play className="w-12 h-12 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Видео-инструкция для этого шага будет доступна в полной версии.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowStepMedia(null)} className="flex-1">
                Закрыть
              </Button>
              <Button onClick={onUnlockPlan} className="flex-1 bg-primary hover:bg-primary/90">
                Разблокировать
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
