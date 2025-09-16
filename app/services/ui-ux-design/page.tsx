"use client"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Palette, Users, Eye, Zap, Target, Layers } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Users,
    title: "User Research",
    description: "In-depth user interviews and behavior analysis to inform design decisions",
  },
  {
    icon: Eye,
    title: "Visual Design",
    description: "Beautiful, modern interfaces that align with your brand identity",
  },
  {
    icon: Layers,
    title: "Design Systems",
    description: "Scalable design systems for consistent user experiences",
  },
  {
    icon: Zap,
    title: "Prototyping",
    description: "Interactive prototypes to validate concepts before development",
  },
  {
    icon: Target,
    title: "Usability Testing",
    description: "Comprehensive testing to ensure optimal user experience",
  },
  {
    icon: Palette,
    title: "Brand Integration",
    description: "Seamless integration of your brand elements into digital experiences",
  },
]

export default function UIUXDesignPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">UI/UX Design Services</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Create exceptional user experiences with our comprehensive design services. We combine user research,
              visual design, and usability testing to deliver interfaces that users love.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Design Excellence</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive approach to UI/UX design ensures every touchpoint delights your users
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

      {/* Design Process */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Design Process</h2>
            <p className="text-lg text-muted-foreground">A proven methodology that delivers exceptional results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Research", description: "Understanding users and business goals" },
              { step: "02", title: "Ideate", description: "Brainstorming and concept development" },
              { step: "03", title: "Design", description: "Creating beautiful, functional interfaces" },
              { step: "04", title: "Test", description: "Validating designs with real users" },
            ].map((phase, index) => (
              <Card key={phase.step} className="text-center">
                <CardHeader>
                  <div className="text-3xl font-bold text-primary mb-4">{phase.step}</div>
                  <CardTitle className="text-lg">{phase.title}</CardTitle>
                  <CardDescription>{phase.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Transform Your User Experience?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's create designs that not only look amazing but also drive real business results.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[rgb(36,58,78)] hover:bg-[rgb(46,68,88)] text-white">
              Start Your Design Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
