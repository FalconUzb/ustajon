"use client"

import { Loader2 } from "lucide-react"
import { useState, useEffect } from "react"

export function LoadingScreen() {
  const [messageIndex, setMessageIndex] = useState(0)

  const messages = [
    { title: "Analyzing your issue...", subtitle: "Processing your problem description" },
    { title: "Consulting AI expert...", subtitle: "Getting diagnosis from ChatGPT" },
    { title: "Generating repair plan...", subtitle: "Creating step-by-step solution" },
    { title: "Almost ready...", subtitle: "Preparing your custom guide" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length)
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6 mx-auto">
          <Loader2 className="w-8 h-8 text-primary-foreground animate-spin" />
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2 font-serif">{messages[messageIndex].title}</h2>
        <p className="text-muted-foreground">{messages[messageIndex].subtitle}</p>
      </div>
    </div>
  )
}
