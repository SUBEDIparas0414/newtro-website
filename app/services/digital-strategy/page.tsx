"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, TrendingUp, Target, Map, BarChart, Lightbulb, Rocket } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Target,
    title: "Market Analysis",
    description: "Comprehensive market research and competitive analysis to identify opportunities",
  },
  {
    icon: TrendingUp,
    title: "Growth Planning",
    description: "Strategic roadmaps designed to accelerate your business growth",
  },
  {
    icon: Map,
    title: "Technology Roadmap",
    description: "Clear technology strategies aligned with your business objectives",
  },
  {
    icon: BarChart,
    title: "Performance Metrics",
    description: "KPI definition and tracking systems to measure success",
  },
  {
    icon: Lightbulb,
    title: "Innovation Strategy",
    description: "Identifying emerging technologies and innovation opportunities",
  },
  {
    icon: Rocket,
    title: "Digital Transformation",
    description: "End-to-end digital transformation planning and execution",
  },
]

export default function DigitalStrategyPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Digital Strategy Services</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Navigate the digital landscape with confidence. Our strategic consulting helps you make informed decisions
              that drive sustainable growth and competitive advantage.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Strategic Excellence</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital strategy services to position your business for long-term success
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

      {/* Strategy Framework */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Strategic Framework</h2>
            <p className="text-lg text-muted-foreground">A proven approach to digital transformation and growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Assess",
                description: "Current state analysis and opportunity identification",
                items: ["Business audit", "Technology assessment", "Market analysis"],
              },
              {
                title: "Plan",
                description: "Strategic roadmap development and resource planning",
                items: ["Strategy development", "Roadmap creation", "Resource allocation"],
              },
              {
                title: "Execute",
                description: "Implementation support and performance monitoring",
                items: ["Implementation guidance", "Progress tracking", "Optimization"],
              },
            ].map((phase, index) => (
              <Card key={phase.title} className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl mb-4">{phase.title}</CardTitle>
                  <CardDescription className="mb-6">{phase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Accelerate Your Digital Growth?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's develop a strategic roadmap that positions your business for sustainable success in the digital age.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[rgb(36,58,78)] hover:bg-[rgb(46,68,88)] text-white">
              Schedule Strategy Session
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
