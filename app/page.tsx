"use client"

import { useState } from "react"
import { HomeScreen } from "@/components/home-screen"
import { RepairForm } from "@/components/repair-form"
import { LoadingScreen } from "@/components/loading-screen"
// import { SafetyWarningScreen } from "@/components/safety-warning-screen"
import { RepairGuideScreen } from "@/components/repair-guide-screen"
import { PricingScreen } from "@/components/pricing-screen"
import { RepairHistoryScreen } from "@/components/repair-history-screen"
import { FeedbackModal } from "@/components/feedback-modal"
import { AlternativeStepsModal } from "@/components/alternative-steps-modal"

export type Screen = "home" | "repair-form" | "loading" | "safety" | "repair-guide" | "pricing" | "history"

export interface RepairData {
  description: string
  photos: string[]
  audio: File | null
  category?: string
  deviceName?: string
  diagnosis?: string
  confidence?: number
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
  solution?: string
  status?: "completed" | "in-progress" | "failed"
  createdAt?: string
  id?: string
}

interface RepairHistoryItem extends RepairData {
  id: string
  createdAt: string
  status: "completed" | "in-progress" | "failed"
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [repairData, setRepairData] = useState<RepairData>({
    description: "",
    photos: [],
    audio: null,
  })
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [showAlternativeModal, setShowAlternativeModal] = useState(false)
  const [repairHistory, setRepairHistory] = useState<RepairHistoryItem[]>([])
  const [preSelectedCategory, setPreSelectedCategory] = useState<string>()

  const handleStartRepair = (category?: string) => {
    setPreSelectedCategory(category)
    setCurrentScreen("repair-form")
  }

  const handleSubmitProblem = async (data: RepairData) => {
    console.log("[v0] Starting problem submission with data:", data)
    setRepairData(data)
    setCurrentScreen("loading")

    try {
      console.log("[v0] Making API call to /api/diagnose")
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: data.description,
          category: data.category,
          photos: data.photos,
        }),
      })

      console.log("[v0] API response status:", response.status)
      const result = await response.json()
      console.log("[v0] API response data:", result)

      if (result.success) {
        console.log("[v0] API success, updating repair data")
        const updatedData = {
          ...data,
          deviceName: result.deviceName,
          diagnosis: result.diagnosis,
          confidence: result.confidence,
          steps: result.steps.map((step: any, index: number) => ({
            id: index + 1,
            title: step.title,
            description: step.description,
            locked: index >= 2,
          })),
          tools: result.tools,
          parts: result.parts,
          solution: result.diagnosis,
        }

        console.log("[v0] Updated repair data:", updatedData)
        setRepairData(updatedData)

        const historyItem: RepairHistoryItem = {
          ...updatedData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          status: "in-progress",
        }
        setRepairHistory((prev) => [historyItem, ...prev])

        setRepairData((prev) => ({ ...prev, id: historyItem.id }))

        setTimeout(() => {
          setCurrentScreen("safety")
        }, 2000)
      } else {
        console.error("[v0] API returned failure:", result.error)
        alert(`Ошибка: ${result.error || "Не удалось получить решение от ChatGPT"}`)
        setCurrentScreen("repair-form")
      }
    } catch (error) {
      console.error("[v0] API call failed:", error)
      alert("Ошибка сети. Проверьте подключение к интернету и попробуйте снова.")
      setCurrentScreen("repair-form")
    }
  }

  const handleSafetyConfirm = () => {
    setCurrentScreen("repair-guide")
  }

  const handleProblemSolved = () => {
    if (repairData.id) {
      setRepairHistory((prev) =>
        prev.map((item) => (item.id === repairData.id ? { ...item, status: "completed" as const } : item)),
      )
    }
    setShowFeedbackModal(true)
  }

  const handleStillNotWorking = () => {
    if (repairData.id) {
      setRepairHistory((prev) =>
        prev.map((item) => (item.id === repairData.id ? { ...item, status: "failed" as const } : item)),
      )
    }
    setShowAlternativeModal(true)
  }

  const handleShowAlternativeSteps = async () => {
    console.log("[v0] Starting alternative steps request")
    setShowAlternativeModal(false)
    setCurrentScreen("loading")

    try {
      console.log("[v0] Making API call for alternative solution")
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: repairData.description,
          category: repairData.category,
          photos: repairData.photos,
          isAlternative: true, // Flag to indicate we want alternative solution
        }),
      })

      console.log("[v0] Alternative API response status:", response.status)
      const result = await response.json()
      console.log("[v0] Alternative API response data:", result)

      if (result.success) {
        console.log("[v0] Alternative API success, updating repair data")
        const updatedData = {
          ...repairData,
          deviceName: result.deviceName,
          diagnosis: result.diagnosis,
          confidence: result.confidence,
          steps: result.steps.map((step: any, index: number) => ({
            id: index + 1,
            title: step.title,
            description: step.description,
            locked: index >= 2,
          })),
          tools: result.tools,
          parts: result.parts,
          solution: result.diagnosis,
        }

        console.log("[v0] Updated alternative repair data:", updatedData)
        setRepairData(updatedData)

        // Update repair history with alternative solution
        if (repairData.id) {
          setRepairHistory((prev) =>
            prev.map((item) =>
              item.id === repairData.id ? { ...item, ...updatedData, status: "in-progress" as const } : item,
            ),
          )
        }

        setCurrentScreen("repair-guide")
      } else {
        console.error("[v0] Alternative API returned failure:", result.error)
        alert(
          `Ошибка получения альтернативного решения: ${result.error || "Не удалось получить альтернативное решение от ChatGPT"}`,
        )
        setCurrentScreen("repair-guide")
      }
    } catch (error) {
      console.error("[v0] Alternative API call failed:", error)
      alert("Ошибка сети при получении альтернативного решения. Попробуйте снова.")
      setCurrentScreen("repair-guide")
    }
  }

  const handleSubscribe = (planName: string) => {
    console.log("[v0] User selected subscription plan:", planName)

    // Unlock all repair steps
    setRepairData((prev) => ({
      ...prev,
      steps: prev.steps?.map((step) => ({ ...step, locked: false })) || [],
    }))

    // Show success message and return to repair guide
    alert(`Спасибо за подписку на план "${planName}"! Все шаги ремонта теперь разблокированы.`)
    setCurrentScreen("repair-guide")
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen onStartRepair={handleStartRepair} onShowHistory={() => setCurrentScreen("history")} />
      case "repair-form":
        return (
          <RepairForm
            onSubmit={handleSubmitProblem}
            onBack={() => setCurrentScreen("home")}
            preSelectedCategory={preSelectedCategory}
          />
        )
      case "loading":
        return <LoadingScreen />
      // case "safety":
      //   return <SafetyWarningScreen onConfirm={handleSafetyConfirm} />
      case "repair-guide":
        return (
          <RepairGuideScreen
            data={repairData}
            onProblemSolved={handleProblemSolved}
            onStillNotWorking={handleStillNotWorking}
            onUnlockPlan={() => setCurrentScreen("pricing")}
            onBack={() => setCurrentScreen("home")}
          />
        )
      case "pricing":
        return <PricingScreen onBack={() => setCurrentScreen("repair-guide")} onSubscribe={handleSubscribe} />
      case "history":
        return <RepairHistoryScreen onBack={() => setCurrentScreen("home")} repairHistory={repairHistory} />
      default:
        return <HomeScreen onStartRepair={handleStartRepair} onShowHistory={() => setCurrentScreen("history")} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}

      {showFeedbackModal && (
        <FeedbackModal
          onClose={() => setShowFeedbackModal(false)}
          onSubmit={() => {
            setShowFeedbackModal(false)
            setCurrentScreen("home")
          }}
        />
      )}

      {showAlternativeModal && (
        <AlternativeStepsModal
          onClose={() => setShowAlternativeModal(false)}
          onShowAlternative={handleShowAlternativeSteps}
        />
      )}
    </div>
  )
}
