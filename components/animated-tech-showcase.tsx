"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const techLogos = [
  { name: "React", color: "#61DAFB", symbol: "⚛️", category: "frontend" },
  { name: "JavaScript", color: "#F7DF1E", symbol: "JS", category: "language" },
  { name: "TypeScript", color: "#3178C6", symbol: "TS", category: "language" },
  { name: "Python", color: "#3776AB", symbol: "🐍", category: "language" },
  { name: "Node.js", color: "#339933", symbol: "📗", category: "backend" },
  { name: "Next.js", color: "#000000", symbol: "▲", category: "framework" },
  { name: "Flutter", color: "#02569B", symbol: "🦋", category: "mobile" },
  { name: "Swift", color: "#FA7343", symbol: "🍎", category: "mobile" },
  { name: "MongoDB", color: "#47A248", symbol: "🍃", category: "database" },
  { name: "MySQL", color: "#4479A1", symbol: "🐬", category: "database" },
  { name: "PHP", color: "#777BB4", symbol: "🐘", category: "backend" },
  { name: "Laravel", color: "#FF2D20", symbol: "L", category: "framework" },
  { name: "Vue.js", color: "#4FC08D", symbol: "V", category: "frontend" },
  { name: "Angular", color: "#DD0031", symbol: "A", category: "frontend" },
  { name: "Django", color: "#092E20", symbol: "🎸", category: "framework" },
  { name: "PostgreSQL", color: "#336791", symbol: "🐘", category: "database" },
]

export function AnimatedTechShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % techLogos.length)
    }, 800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background rounded-2xl">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05)_76%,transparent_77%,transparent),linear-gradient(rgba(255,255,255,.05)_24%,transparent_25%,transparent_26%,rgba(255,255,255,.05)_27%,rgba(255,255,255,.05)_74%,transparent_75%,transparent_76%,rgba(255,255,255,.05)_77%)] bg-[length:50px_50px] animate-pulse"></div>
      </div>

      {/* Central TrioTrick Logo */}
      <div className="absolute z-20 w-32 h-32 rounded-full flex items-center justify-center shadow-2xl animate-spin-slow border-4 border-white/20">
        <div className="w-28 h-28 rounded-full flex items-center justify-center overflow-hidden bg-white">
          <Image
            src="/triotrick-logo.png"
            alt="Triotrick Logo"
            width={80}
            height={80}
            className="object-contain"
          />
        </div>
        {/* Rotating ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin"></div>
      </div>

      {/* Orbital tech logos */}
      {[0, 1, 2].map((ringIndex) => (
        <div key={ringIndex} className={`absolute animate-orbit-ring-${ringIndex + 1}`}>
          {techLogos
            .filter((_, index) => index % 3 === ringIndex)
            .map((tech, index) => {
              const totalInRing = Math.ceil(techLogos.length / 3)
              const angle = (index * 360) / totalInRing
              const radius = 120 + ringIndex * 40
              const isActive = activeIndex % techLogos.length === techLogos.indexOf(tech)

              return (
                <div
                  key={tech.name}
                  className={`absolute transition-all duration-500 ${
                    isVisible ? "opacity-100" : "opacity-0"
                  } ${isActive ? "animate-bounce scale-125 z-10" : "hover:scale-110"}`}
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`,
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-2 border-white/30 backdrop-blur-sm transition-all duration-300 group cursor-pointer ${
                      isActive ? "shadow-2xl ring-4 ring-white/50" : ""
                    }`}
                    style={{
                      backgroundColor: tech.color,
                      boxShadow: isActive ? `0 0 30px ${tech.color}50` : undefined,
                    }}
                  >
                    <span className="text-white font-bold text-lg drop-shadow-lg">{tech.symbol}</span>
                  </div>

                  {/* Tooltip */}
                  <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                    <div className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap backdrop-blur-sm">
                      {tech.name}
                    </div>
                  </div>

                  {/* Connecting lines to center */}
                  <div
                    className={`absolute w-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent transition-opacity duration-300 ${
                      isActive ? "opacity-60" : "opacity-20"
                    }`}
                    style={{
                      height: `${radius}px`,
                      left: "50%",
                      top: "50%",
                      transform: `translate(-50%, -100%) rotate(${angle}deg)`,
                      transformOrigin: "bottom center",
                    }}
                  />
                </div>
              )
            })}
        </div>
      ))}

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float-enhanced ${
              i % 3 === 0 ? "bg-primary/20" : i % 3 === 1 ? "bg-secondary/20" : "bg-accent/20"
            }`}
            style={{
              width: `${2 + (i % 4)}px`,
              height: `${2 + (i % 4)}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${4 + Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      {/* Pulsing energy waves */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-primary/20 animate-ping"
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              animationDelay: `${i * 1}s`,
              animationDuration: "3s",
            }}
          />
        ))}
      </div>
    </div>
  )
}
