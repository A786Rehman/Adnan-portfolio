"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {/* Heading moved here */}
              <h2 className="text-2xl sm:text-3xl font-bold text-lime-600">
                About Me
              </h2>

              <p className="text-lg text-card-foreground text-pretty leading-relaxed">
                I'm a passionate software developer with over 5 years of
                experience in creating innovative web applications. My journey
                began with a curiosity about how things work, which led me to
                explore the fascinating world of programming.
              </p>
              <p className="text-lg text-card-foreground text-pretty leading-relaxed">
                I specialize in modern JavaScript frameworks, cloud
                technologies, and creating seamless user experiences. When I'm
                not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with
                the developer community.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <img
                  src="/developer-working-on-computer-setup.jpg"
                  alt="About Jensen"
                  className="rounded-lg shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-lime-600 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
