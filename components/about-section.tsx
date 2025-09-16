"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatedTechShowcase } from "./animated-tech-showcase"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About TrioTrick</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            We are a passionate team of software developers dedicated to delivering innovative digital solutions.
            Our mission is to help businesses grow with reliable, scalable, and modern technology.
          </p>
        </div>

        {/* Technology Stack */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Technology Stack</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We leverage the latest technologies to build high-quality software and deliver value to our clients.
            </p>
          </div>
          <AnimatedTechShowcase />
        </div>

        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${isVisible ? "animate-fade-in-left" : "opacity-0"}`}>
            <h3 className="text-2xl font-bold text-foreground">Our Story</h3>
            <p className="text-muted-foreground leading-relaxed">
              Founded to bring fresh ideas to software development, TrioTrick focuses on creating modern, efficient,
              and scalable solutions. We combine technical expertise with a passion for innovation to craft digital
              products that help businesses succeed.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team is dedicated to learning, experimenting, and implementing cutting-edge technologies to deliver
              software that meets the needs of today's fast-paced market.
            </p>
          </div>

          <div className={`${isVisible ? "animate-fade-in-right" : "opacity-0"}`}>
            <img
              src="/modern-tech-team-collaborating-in-office.jpg"
              alt="TrioTrick team collaboration"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
