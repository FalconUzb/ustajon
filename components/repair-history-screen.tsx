"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, Clock, CheckCircle, AlertCircle, Loader, Wrench, Package } from "lucide-react"
import { useState } from "react"

interface RepairHistoryItem {
  id: string
  description: string
  category?: string
  deviceName?: string
  diagnosis?: string
  solution?: string
  confidence?: number
  status: "completed" | "in-progress" | "failed"
  createdAt: string
  steps?: Array<{
    id?: number
    title: string
    description: string
    locked?: boolean
  }>
  tools?: string[]
  parts?: Array<{
    name: string
    partNumber: string
    price: string
  }>
}

interface RepairHistoryScreenProps {
  onBack: () => void
  repairHistory: RepairHistoryItem[]
}

export function RepairHistoryScreen({ onBack, repairHistory }: RepairHistoryScreenProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRepair, setSelectedRepair] = useState<RepairHistoryItem | null>(null)

  const filteredRepairs = repairHistory.filter(
    (repair) =>
      repair.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repair.deviceName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repair.category?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-chart-5 text-white"
      case "in-progress":
        return "bg-chart-3 text-background"
      case "failed":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-3 h-3" />
      case "in-progress":
        return <Loader className="w-3 h-3" />
      case "failed":
        return <AlertCircle className="w-3 h-3" />
      default:
        return <Clock className="w-3 h-3" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (selectedRepair) {
    return (
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 bg-background border-b border-border p-4 z-10">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setSelectedRepair(null)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold text-foreground font-serif">Repair Details</h1>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-card-foreground mb-2">{selectedRepair.deviceName || "Device"}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className={`${getStatusColor(selectedRepair.status)} text-xs flex items-center gap-1`}>
                      {getStatusIcon(selectedRepair.status)}
                      {selectedRepair.status === "completed"
                        ? "Completed"
                        : selectedRepair.status === "in-progress"
                          ? "In Progress"
                          : "Failed"}
                    </Badge>
                    {selectedRepair.confidence && (
                      <Badge variant="outline" className="text-xs">
                        {selectedRepair.confidence}% confidence
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2 text-foreground">Problem Description:</h4>
                  <p className="text-sm text-muted-foreground">{selectedRepair.description}</p>
                </div>

                {selectedRepair.diagnosis && (
                  <div>
                    <h4 className="font-medium text-sm mb-2 text-foreground">Diagnosis:</h4>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-sm text-card-foreground leading-relaxed">{selectedRepair.diagnosis}</p>
                    </div>
                  </div>
                )}

                {selectedRepair.steps && selectedRepair.steps.length > 0 && (
                  <div>
                    <h4 className="font-medium text-sm mb-3 text-foreground">Repair Steps:</h4>
                    <div className="space-y-3">
                      {selectedRepair.steps.map((step, index) => (
                        <Card key={step.id || index} className="bg-muted/30 border-border">
                          <CardContent className="p-3">
                            <div className="flex items-start gap-3">
                              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <h5 className="font-medium text-sm text-card-foreground mb-1">{step.title}</h5>
                                <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {selectedRepair.tools && selectedRepair.tools.length > 0 && (
                  <div>
                    <h4 className="font-medium text-sm mb-2 text-foreground flex items-center gap-2">
                      <Wrench className="w-4 h-4" />
                      Required Tools:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedRepair.tools.map((tool, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedRepair.parts && selectedRepair.parts.length > 0 && (
                  <div>
                    <h4 className="font-medium text-sm mb-2 text-foreground flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      Replacement Parts:
                    </h4>
                    <div className="space-y-2">
                      {selectedRepair.parts.map((part, index) => (
                        <div key={index} className="bg-muted/30 rounded-lg p-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-medium text-card-foreground">{part.name}</p>
                              {part.partNumber && (
                                <p className="text-xs text-muted-foreground">Part #: {part.partNumber}</p>
                              )}
                            </div>
                            {part.price && (
                              <Badge variant="outline" className="text-xs">
                                {part.price}
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{formatDate(selectedRepair.createdAt)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b border-border p-4 z-10">
        <div className="flex items-center gap-3 mb-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground font-serif">Repair History</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search repairs..."
            className="pl-10 bg-card border-border text-card-foreground"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {filteredRepairs.map((repair) => (
          <Card key={repair.id} className="bg-card border-border hover:bg-accent cursor-pointer transition-colors">
            <CardContent className="p-4" onClick={() => setSelectedRepair(repair)}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-card-foreground text-sm mb-1">
                    {repair.deviceName || repair.category || "Device"}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{repair.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{formatDate(repair.createdAt)}</span>
                    {repair.confidence && (
                      <>
                        <span>•</span>
                        <span>{repair.confidence}% confidence</span>
                      </>
                    )}
                  </div>
                </div>
                <Badge className={`${getStatusColor(repair.status)} text-xs flex items-center gap-1`}>
                  {getStatusIcon(repair.status)}
                  {repair.status === "completed"
                    ? "Completed"
                    : repair.status === "in-progress"
                      ? "In Progress"
                      : "Failed"}
                </Badge>
              </div>

              <Button variant="link" className="p-0 h-auto text-primary text-sm">
                View Solution
              </Button>
            </CardContent>
          </Card>
        ))}

        {filteredRepairs.length === 0 && repairHistory.length > 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2 font-serif">Nothing found</h3>
            <p className="text-muted-foreground text-sm">Try changing your search query</p>
          </div>
        )}

        {repairHistory.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2 font-serif">No repairs yet</h3>
            <p className="text-muted-foreground text-sm">Your repair history will appear here</p>
          </div>
        )}
      </div>
    </div>
  )
}
