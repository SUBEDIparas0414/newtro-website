"use client"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Smartphone, Tablet, Watch, Zap, Shield, Users } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Smartphone,
    title: "Native iOS & Android",
    description: "Platform-specific apps with optimal performance and user experience",
  },
  {
    icon: Tablet,
    title: "Cross-Platform Development",
    description: "React Native and Flutter for efficient multi-platform solutions",
  },
  {
    icon: Watch,
    title: "Wearable Integration",
    description: "Apple Watch and Android Wear app development",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Fast, responsive apps with smooth animations and interactions",
  },
  {
    icon: Shield,
    title: "Security & Privacy",
    description: "Robust security measures and data protection compliance",
  },
  {
    icon: Users,
    title: "User-Centric Design",
    description: "Intuitive interfaces designed for mobile-first experiences",
  },
]

export default function MobileDevelopmentPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Mobile App Development</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Create powerful mobile applications that engage users and drive business growth. We develop native and
              cross-platform apps with exceptional user experiences.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Mobile Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive mobile development services for all platforms and devices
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

      {/* App Showcase */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Mobile App Portfolio</h2>
            <p className="text-lg text-muted-foreground">Successful mobile applications we've developed</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[9/16] max-h-80 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <img src="/mobile-banking-app.png" alt="Banking App" className="h-full w-auto object-contain" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Banking App</CardTitle>
                <CardDescription>Secure mobile banking with biometric authentication</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[9/16] max-h-80 overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
                <img src="/fitness-tracking-app.png" alt="Fitness App" className="h-full w-auto object-contain" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Fitness Tracker</CardTitle>
                <CardDescription>Health and wellness app with wearable integration</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[9/16] max-h-80 overflow-hidden bg-gradient-to-br from-purple-50 to-violet-100 flex items-center justify-center">
                <img
                  src="/food-delivery-app.png"
                  alt="Food Delivery App"
                  className="h-full w-auto object-contain"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Food Delivery</CardTitle>
                <CardDescription>On-demand delivery app with real-time tracking</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Build Your Mobile App?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's create a mobile experience that your users will love and your business will benefit from.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[rgb(36,58,78)] hover:bg-[rgb(46,68,88)] text-white">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
