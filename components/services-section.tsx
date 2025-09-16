"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Palette, Rocket, Shield, Smartphone, Zap, Cpu, BarChart, Megaphone } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies and best practices.",
    features: ["React & Next.js", "Full-stack Solutions", "API Integration"],
    href: "/services/web-development",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive designs that enhance user experience and drive engagement.",
    features: ["User Research", "Prototyping", "Design Systems"],
    href: "/services/ui-ux-design",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile apps that deliver exceptional user experiences.",
    features: ["iOS & Android", "React Native", "App Store Optimization"],
    href: "/services/mobile-development",
  },
  {
    icon: Rocket,
    title: "Digital Strategy",
    description: "Comprehensive digital transformation strategies to accelerate your business growth.",
    features: ["Market Analysis", "Growth Planning", "Technology Roadmap"],
    href: "/services/digital-strategy",
  },
  {
    icon: Shield,
    title: "Security & Performance",
    description: "Robust security measures and performance optimization for your digital assets.",
    features: ["Security Audits", "Performance Testing", "Monitoring"],
    href: "/services/security-performance",
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Streamline your workflows with intelligent automation and integration solutions.",
    features: ["Process Automation", "API Development", "System Integration"],
    href: "/services/automation",
  },
  // New services
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    description: "Develop intelligent solutions with machine learning, predictive analytics, and AI-driven applications.",
    features: ["Predictive Models", "NLP & Computer Vision", "AI Integration"],
    href: "/services/ai-ml",
  },
  {
    icon: BarChart,
    title: "Data Science & Analytics",
    description: "Transform data into actionable insights for smarter business decisions.",
    features: ["Data Visualization", "Big Data Processing", "Business Intelligence"],
    href: "/services/data-science",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Grow your online presence and drive conversions with targeted digital marketing strategies.",
    features: ["SEO & SEM", "Social Media Campaigns", "Content Marketing"],
    href: "/services/digital-marketing",
  },
]

export function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleCards((prev) => [...prev, cardIndex])
          }
        })
      },
      { threshold: 0.1 },
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Solutions for Your Digital Growth</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We offer comprehensive digital services tailored to boost your business performance, user experience, and
            growth potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const isVisible = visibleCards.includes(index)

            return (
              <Card
                key={service.title}
                data-index={index}
                className={`group hover:shadow-lg transition-all duration-500 hover:-translate-y-2 border-border/50 ${
                  isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={service.href}>
                    <Button className="w-full bg-[rgb(36,58,78)] hover:bg-[rgb(46,68,88)] text-white transition-colors">
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
