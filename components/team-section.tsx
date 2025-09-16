"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Twitter } from "lucide-react"

const teamMembers = [
  {
    name: "Paras Subedi",
    role: "CEO & Full-Stack Developer",
    image: "/IA5.jpg",
    bio: "Driving TrioTrick’s vision with expertise in full-stack development and strategic leadership.",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
    },
  },
  {
    name: "Nilesh Karn",
    role: "Technical Director",
    image: "/IA4.jpg",
    bio: "Oversees technical strategy and architecture, ensuring scalable, high-performance solutions.",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
    },
  },
  {
    name: "Shishir Chandra Gautam",
    role: "Lead Designer",
    image: "/IA6.jpg",
    bio: "Crafts engaging user experiences with a focus on modern UI/UX design principles.",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
    },
  },
  {
    name: "Deepak Shanki",
    role: "Project Manager & Data Scientist",
    image: "/deepak.jpeg",
    bio: "Combines agile project management with data science expertise to deliver impactful solutions.",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
    },
  },
  {
    name: "Sohan Achammi",
    role: "Full-Stack Developer",
    image: "/sohan.jpg",
    bio: "Builds robust applications across frontend and backend with a passion for clean, efficient code.",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
    },
  },
]

export function TeamSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = Number(entry.target.getAttribute("data-index"))
            setVisibleCards((prev) => (prev.includes(cardIndex) ? prev : [...prev, cardIndex]))
          }
        })
      },
      { threshold: 0.15 },
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="team" ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet Our Expert Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate professionals working together to craft innovative digital solutions.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => {
            const isVisible = visibleCards.includes(index)

            return (
              <Card
                key={member.name}
                data-index={index}
                className={`group transition-all duration-700 border-border/50 overflow-hidden rounded-xl ${
                  isVisible ? "animate-fade-in-up opacity-100" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <CardContent className="p-0">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-secondary font-medium mb-3">{member.role}</p>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{member.bio}</p>

                    {/* Socials */}
                    <div className="flex space-x-4">
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          aria-label={`${member.name} on LinkedIn`}
                          className="text-muted-foreground hover:text-secondary transition-colors"
                        >
                          <Linkedin className="h-5 w-5" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a
                          href={member.social.twitter}
                          aria-label={`${member.name} on Twitter`}
                          className="text-muted-foreground hover:text-secondary transition-colors"
                        >
                          <Twitter className="h-5 w-5" />
                        </a>
                      )}
                      {member.social.github && (
                        <a
                          href={member.social.github}
                          aria-label={`${member.name} on GitHub`}
                          className="text-muted-foreground hover:text-secondary transition-colors"
                        >
                          <Github className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
