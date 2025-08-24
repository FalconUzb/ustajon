"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Check } from "lucide-react"

interface PricingScreenProps {
  onBack: () => void
  onSubscribe?: (planName: string) => void
}

export function PricingScreen({ onBack, onSubscribe }: PricingScreenProps) {
  const handleSelectPlan = (planName: string) => {
    console.log("[v0] Selected plan:", planName)
    if (onSubscribe) {
      onSubscribe(planName)
    } else {
      // Default behavior - could redirect to payment or show success message
      alert(`Selected plan: ${planName}. Payment integration would go here.`)
    }
  }

  const plans = [
    {
      name: "One-time Unlock",
      price: "$4.99",
      description: "Unlock this repair guide",
      features: ["Complete repair steps", "HD photos & videos", "Parts identification", "30-day access"],
      popular: false,
    },
    {
      name: "Monthly Access",
      price: "$9.99",
      period: "/month",
      description: "Unlimited repairs",
      features: [
        "Unlimited repair guides",
        "HD photos & videos",
        "Parts identification & links",
        "Priority support",
        "New guides added weekly",
      ],
      popular: true,
    },
    {
      name: "Annual Plan",
      price: "$69.99",
      period: "/year",
      description: "Best value - Save 30%",
      features: [
        "Everything in Monthly",
        "Advanced diagnostics",
        "Video call support",
        "Exclusive content",
        "Cancel anytime",
      ],
      popular: false,
      badge: "Save 30%",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b border-border p-4 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground font-serif">Choose Your Plan</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground mb-2 font-serif">Unlock Full Repair Guide</h2>
          <p className="text-muted-foreground">Get complete step-by-step instructions with photos and videos</p>
        </div>

        <div className="space-y-4">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`bg-card border-border relative ${plan.popular ? "border-primary shadow-lg" : ""}`}
            >
              {plan.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              {plan.badge && !plan.popular && (
                <Badge className="absolute -top-2 right-4 bg-chart-5 text-white">{plan.badge}</Badge>
              )}

              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg font-serif">{plan.name}</CardTitle>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-card-foreground">
                      <Check className="w-4 h-4 text-chart-5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full h-12 font-medium ${
                    plan.popular
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                      : "bg-card border border-border hover:bg-accent text-card-foreground"
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => handleSelectPlan(plan.name)}
                >
                  {plan.popular ? "Start Subscription" : "Select Plan"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center space-y-2">
          <p className="text-xs text-muted-foreground">All plans include 7-day money-back guarantee</p>
          <p className="text-xs text-muted-foreground">Cancel anytime • Secure payment • No hidden fees</p>
        </div>
      </div>
    </div>
  )
}
