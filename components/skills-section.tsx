"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import AOS from "aos"
import "aos/dist/aos.css"

// Import icons from react-icons
import { FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaReact, FaPython } from "react-icons/fa"
import { SiTailwindcss, SiNextdotjs } from "react-icons/si"

interface Skill {
  name: string
  percentage: number
  icon: JSX.Element
}

const skills: Skill[] = [
  { name: "HTML", percentage: 95, icon: <FaHtml5 className="text-orange-600 w-10 h-10" /> },
  { name: "CSS", percentage: 90, icon: <FaCss3Alt className="text-blue-600 w-10 h-10" /> },
  { name: "Tailwind CSS", percentage: 88, icon: <SiTailwindcss className="text-cyan-400 w-10 h-10" /> },
  { name: "JavaScript", percentage: 85, icon: <FaJs className="text-yellow-400 w-10 h-10" /> },
  { name: "Node JS", percentage: 82, icon: <FaNodeJs className="text-green-600 w-10 h-10" /> },
  { name: "Next JS", percentage: 80, icon: <SiNextdotjs className="text-white w-10 h-10" /> },
  { name: "React JS", percentage: 78, icon: <FaReact className="text-blue-400 w-10 h-10" /> },
  { name: "Python", percentage: 85, icon: <FaPython className="text-yellow-500 w-10 h-10" /> },
]

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const startCount = 0

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.floor(startCount + (target - startCount) * easeOutQuart)

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, target, duration])

  return (
    <div ref={counterRef} className="text-3xl font-bold text-lime-500">
      {count}%
    </div>
  )
}

export default function SkillsSection() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true, // Run animation only once
      easing: "ease-out-cubic",
    })
  }, [])

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            My <span className="text-lime-500">Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Expertise across modern technologies and frameworks to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={skill.name}
              data-aos="fade-up"
              data-aos-delay={index * 100} // delay for staggered effect
              className="p-6 bg-card border-border hover:border-lime-500 transition-all duration-300 group"
            >
              <div className="text-center">
                <div className="mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3 text-card-foreground">{skill.name}</h3>
                <AnimatedCounter target={skill.percentage} duration={2000 + index * 200} />
                <div className="mt-3 bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-lime-500 to-secondary transition-all duration-1000 ease-out"
                    style={{
                      width: `${skill.percentage}%`,
                      transitionDelay: `${index * 100}ms`,
                    }}
                  ></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
