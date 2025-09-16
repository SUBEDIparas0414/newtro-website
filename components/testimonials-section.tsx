"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Users, Target, Rocket } from "lucide-react"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We craft creative solutions tailored to your needs using modern technologies.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our clients, ensuring transparency and shared vision.",
  },
  {
    icon: Target,
    title: "Focus",
    description: "Every project is built with a clear strategy to deliver impactful results.",
  },
  {
    icon: Rocket,
    title: "Growth",
    description: "Our mission is to help your brand scale and succeed in the digital world.",
  },
]

export function TestimonialsSection() {
  return (
    <section id="values" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose TrioTrick?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            As a new and passionate team, we focus on delivering meaningful digital solutions that set a strong
            foundation for your business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card
                key={value.title}
                className="p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
