"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Zap, Cog, Link2, BarChart3, Clock, Workflow } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Workflow,
    title: "Process Automation",
    description: "Streamline repetitive tasks and workflows to increase efficiency",
  },
  {
    icon: Link2,
    title: "API Development",
    description: "Custom APIs to connect and integrate your systems seamlessly",
  },
  {
    icon: Cog,
    title: "System Integration",
    description: "Connect disparate systems for unified data flow and operations",
  },
  {
    icon: BarChart3,
    title: "Data Automation",
    description: "Automated data collection, processing, and reporting solutions",
  },
  {
    icon: Clock,
    title: "Scheduled Tasks",
    description: "Automated scheduling and execution of routine business processes",
  },
  {
    icon: Zap,
    title: "Real-time Processing",
    description: "Instant data processing and automated responses to events",
  },
]

export default function AutomationPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-[rgb(36,58,78)] text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Automation Services</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Transform your business operations with intelligent automation solutions. Reduce manual work, eliminate
              errors, and focus on what matters most - growing your business.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Intelligent Automation</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive automation solutions to streamline your workflows and boost productivity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Automation Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Automate?</h2>
            <p className="text-lg text-muted-foreground">The measurable benefits of business process automation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "75%", label: "Time Savings", description: "Reduce manual work" },
              { value: "90%", label: "Error Reduction", description: "Eliminate human errors" },
              { value: "50%", label: "Cost Savings", description: "Lower operational costs" },
              { value: "24/7", label: "Availability", description: "Round-the-clock operations" },
            ].map((benefit, index) => (
              <Card key={benefit.label} className="text-center p-6">
                <CardContent className="p-0">
                  <div className="text-3xl font-bold text-primary mb-2">{benefit.value}</div>
                  <div className="font-medium text-foreground mb-1">{benefit.label}</div>
                  <div className="text-sm text-muted-foreground">{benefit.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Automate Your Business?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's identify automation opportunities in your business and create solutions that save time and money.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[rgb(36,58,78)] hover:bg-[rgb(46,68,88)] text-white">
              Start Automation Journey
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
