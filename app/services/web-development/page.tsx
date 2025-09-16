"use client"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Code, Database, Globe, Smartphone, Zap, Shield } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Code,
    title: "Modern Frameworks",
    description: "React, Next.js, Vue.js, and Angular for cutting-edge web applications",
  },
  {
    icon: Database,
    title: "Full-Stack Solutions",
    description: "Complete backend integration with databases and APIs",
  },
  {
    icon: Globe,
    title: "Responsive Design",
    description: "Mobile-first approach ensuring perfect display on all devices",
  },
  {
    icon: Zap,
    title: "Performance Optimized",
    description: "Lightning-fast loading times and smooth user interactions",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "Robust security measures and best practices implementation",
  },
  {
    icon: Smartphone,
    title: "Progressive Web Apps",
    description: "Native app-like experiences delivered through the web",
  },
]

const portfolio = [
  {
    title: "E-commerce Platform",
    description: "Modern online store with advanced features",
    image: "/modern-ecommerce-interface.png",
  },
  {
    title: "SaaS Dashboard",
    description: "Analytics and management interface",
    image: "/saas-analytics-dashboard-interface.jpg",
  },
  {
    title: "Corporate Website",
    description: "Professional business presence",
    image: "/modern-corporate-website.png",
  },
]

export default function WebDevelopmentPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Web Development Services</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Transform your digital presence with custom web applications built using the latest technologies and best
              practices. We create scalable, secure, and user-friendly solutions that drive business growth.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">What We Offer</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive web development services tailored to your business needs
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

      {/* Portfolio Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Work</h2>
            <p className="text-lg text-muted-foreground">Recent web development projects showcasing our expertise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((project, index) => (
              <Card key={project.title} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss your web development needs and create something amazing together.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[rgb(36,58,78)] hover:bg-[rgb(46,68,88)] text-white">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
