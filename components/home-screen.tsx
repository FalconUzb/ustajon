"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, Wrench, Shield, BookOpen, History, ArrowRight, Crown } from "lucide-react"

interface HomeScreenProps {
  onStartRepair: (preSelectedCategory?: string) => void
  onShowHistory: () => void
}

export function HomeScreen({ onStartRepair, onShowHistory }: HomeScreenProps) {
  const popularRepairs = [
    { name: "TV & Display", issues: "Common issues", icon: "📺" },
    { name: "Phone", issues: "Common issues", icon: "📱" },
    { name: "Washing Machine", issues: "Common issues", icon: "🧺" },
    { name: "Small Appliances", issues: "Common issues", icon: "🔌" },
  ]

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="text-center mb-8">
        <div className="flex justify-end mb-4">
          <Button variant="ghost" size="icon" onClick={onShowHistory}>
            <History className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <Wrench className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground font-serif">RepairMaster</h1>
            <p className="text-muted-foreground mt-2">
              Fix household electronics and appliances with AI-powered step-by-step guidance
            </p>
          </div>

          <Button
            onClick={() => onStartRepair()}
            className="w-full max-w-sm h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full flex items-center justify-center gap-2"
          >
            Start Repair
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center font-serif">How It Works</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Camera className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">1. Capture Issue</h4>
                <p className="text-sm text-muted-foreground">Take photos and describe the problem with your device</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">2. Safety First</h4>
                <p className="text-sm text-muted-foreground">Review safety requirements before starting any repair</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">3. Follow Guide</h4>
                <p className="text-sm text-muted-foreground">Step-by-step instructions with photos and videos</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center font-serif">Popular Repairs</h3>
          <div className="grid grid-cols-2 gap-4">
            {popularRepairs.map((repair, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:bg-accent cursor-pointer transition-colors"
                onClick={() => onStartRepair(repair.name)} // Navigate to repair form with pre-selected category
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">{repair.icon}</div>
                  <h4 className="font-medium text-card-foreground">{repair.name}</h4>
                  <p className="text-sm text-muted-foreground">{repair.issues}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground font-serif">Premium Features</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground mb-4">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                Unlimited repair plans
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                HD photos & video guides
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                Parts identification & links
              </li>
            </ul>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
          </CardContent>
        </Card>

        <div className="text-center py-6">
          <p className="text-sm text-muted-foreground mb-2">Trusted by thousands of DIY enthusiasts</p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <span className="hover:text-foreground cursor-pointer">About</span>
            <span className="hover:text-foreground cursor-pointer">Safety</span>
            <span className="hover:text-foreground cursor-pointer">Support</span>
          </div>
        </div>
      </div>
    </div>
  )
}
