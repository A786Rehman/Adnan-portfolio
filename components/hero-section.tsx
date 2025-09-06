"use client"

import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import Typewriter from "typewriter-effect"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export default function HeroSection() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
  }, [])

  // Smooth scroll function
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[url('/1.svg')] bg-cover bg-center bg-no-repeat"
    >
      {/* Dark overlay for better readability */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* TEXT with fade-left */}
          <div className="text-center lg:text-left" data-aos="fade-left">
            <h1 className="text-4xl sm:text-5xl lg:text-3xl font-bold text-balance">
              Hello, I'm <br />
              <span className="text-lime-500">Muhammad</span> Adnan
              <br />
              <span className="text-white">
                <Typewriter
                  options={{
                    strings: [
                      "Web Developer",
                      "Next JS Developer",
                      "Web Designer",
                      "Frontend Developer",
                      "User friendly <br /> Website Developer",
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 75,
                    deleteSpeed: 50,
                  }}
                />
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl text-pretty">
              Passionate full-stack developer with expertise in modern web technologies. 
              I create innovative solutions that bridge the gap between design and functionality.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* Hire Me Button */}
              <Button
                size="lg"
                className="bg-lime-500 hover:bg-lime-300 text-primary-foreground"
                onClick={scrollToContact}
              >
                Hire Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              {/* My Work Button */}
             
            </div>
          </div>

          {/* IMAGE with fade-right */}
          <div className="flex justify-center lg:justify-end" data-aos="fade-right">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-lime-500 to-secondary/20 p-2">
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                  <img
                    src="/adnan.jpg"
                    alt="Muhammad Adnan - Software Developer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-lime-600 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-2xl">👋</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
