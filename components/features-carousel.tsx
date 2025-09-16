"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "AI-Powered Analytics",
    description: "Advanced machine learning algorithms to analyze user behavior and optimize performance",
    image: "/ai-analytics-dashboard.png", // Updated to use generated AI analytics image
    tags: ["AI", "Analytics", "Machine Learning"],
  },
  {
    title: "Cloud Infrastructure",
    description: "Scalable cloud solutions with automatic scaling and high availability",
    image: "/cloud-infrastructure-diagram-with-servers-and-data.jpg", // Updated to use generated cloud infrastructure image
    tags: ["Cloud", "Scalability", "Infrastructure"],
  },
  {
    title: "Mobile-First Design",
    description: "Responsive designs that work perfectly across all devices and screen sizes",
    image: "/mobile-app-interface-designs-on-various-devices.jpg", // Updated to use generated mobile design image
    tags: ["Mobile", "Responsive", "UX"],
  },
  {
    title: "Security & Compliance",
    description: "Enterprise-grade security with compliance to industry standards",
    image: "/cybersecurity-dashboard-with-security-metrics-and-.jpg", // Updated to use generated security dashboard image
    tags: ["Security", "Compliance", "Enterprise"],
  },
  {
    title: "Real-time Collaboration",
    description: "Team collaboration tools with real-time updates and seamless integration",
    image: "/team-collaboration-workspace-with-real-time-editin.jpg", // Updated to use generated collaboration image
    tags: ["Collaboration", "Real-time", "Teams"],
  },
  {
    title: "Performance Optimization",
    description: "Lightning-fast performance with advanced caching and optimization techniques",
    image: "/performance-metrics-dashboard-with-speed-optimizat.jpg", // Updated to use generated performance metrics image
    tags: ["Performance", "Speed", "Optimization"],
  },
]

export function FeaturesCarousel() {
  const [currentFeature, setCurrentFeature] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Dynamic Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cutting-edge features that power modern digital experiences and drive business success.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl" style={{ height: "500px" }}>
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out border-border/50 ${
                  index === currentFeature
                    ? "opacity-100 translate-x-0 z-10"
                    : index < currentFeature
                      ? "opacity-0 -translate-x-full z-0"
                      : "opacity-0 translate-x-full z-0"
                }`}
              >
                <CardContent className="p-0 h-full">
                  <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                    <div className="relative overflow-hidden">
                      <img
                        src={feature.image || "/placeholder.svg"}
                        alt={feature.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
                    </div>
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {feature.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">{feature.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Feature Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {features.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentFeature ? "bg-secondary scale-125" : "bg-muted-foreground/30"
                }`}
                onClick={() => setCurrentFeature(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
