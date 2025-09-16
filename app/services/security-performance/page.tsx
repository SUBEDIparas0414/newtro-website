"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Shield, Zap, Monitor, Lock, AlertTriangle, CheckCircle } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Shield,
    title: "Security Audits",
    description: "Comprehensive security assessments to identify vulnerabilities and risks",
  },
  {
    icon: Zap,
    title: "Performance Testing",
    description: "Load testing and optimization to ensure peak performance under pressure",
  },
  {
    icon: Monitor,
    title: "24/7 Monitoring",
    description: "Continuous monitoring and alerting for security threats and performance issues",
  },
  {
    icon: Lock,
    title: "Data Protection",
    description: "Advanced encryption and data protection measures for sensitive information",
  },
  {
    icon: AlertTriangle,
    title: "Threat Detection",
    description: "Real-time threat detection and automated response systems",
  },
  {
    icon: CheckCircle,
    title: "Compliance",
    description: "Ensuring compliance with industry standards and regulations",
  },
]

export default function SecurityPerformancePage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Security & Performance</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Protect your digital assets and ensure optimal performance with our comprehensive security and performance
              optimization services. Stay secure, stay fast, stay ahead.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Comprehensive Protection</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced security measures and performance optimization to keep your systems running smoothly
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

      {/* Security Stats */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Security by the Numbers</h2>
            <p className="text-lg text-muted-foreground">Our track record in protecting digital assets</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "99.9%", label: "Uptime Guarantee" },
              { value: "24/7", label: "Security Monitoring" },
              { value: "0", label: "Data Breaches" },
              { value: "< 2s", label: "Average Load Time" },
            ].map((stat, index) => (
              <Card key={stat.label} className="text-center p-6">
                <CardContent className="p-0">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Secure Your Digital Future</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Don't leave your security and performance to chance. Let us protect and optimize your digital
            infrastructure.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[rgb(36,58,78)] hover:bg-[rgb(46,68,88)] text-white">
              Get Security Assessment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
