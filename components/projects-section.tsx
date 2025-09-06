"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import AOS from "aos"
import "aos/dist/aos.css"

interface Project {
  id: number
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl: string
  codeUrl: string
}

const projects: Project[] = [
  { id: 1, title: "Resturant Website", description: "A modern restaurant website with full-stack features.", image: "/R.jpg", technologies: [], liveUrl: "https://hackathon-webite-sanity.vercel.app/", codeUrl: "https://github.com/madnan-github/hackathon-sanity" },
  { id: 2, title: "Web Automation", description: "Automate tasks and workflows efficiently online.", image: "A.jpg", technologies: [], liveUrl: "https://websservices.vercel.app/", codeUrl: "https://github.com/madnan-github/web-services" },
  { id: 3, title: "Portfolio", description: "Personal portfolio showcasing projects and skills.", image: "P.jpg", technologies: [], liveUrl: "https://portfolio-darktheme.vercel.app/", codeUrl: "https://github.com/madnan-github/portfolio_darktheme" },
  { id: 4, title: "Blog Website", description: "Clean and modern blog platform for articles.", image: "B.jpg", technologies: [], liveUrl: "https://blogwebsite-techupdate.vercel.app/", codeUrl: "https://github.com/madnan-github/blog-website" },
  { id: 5, title: "Digital Services", description: "Website offering multiple digital solutions.", image: "/D.jpg", technologies: [], liveUrl: "https://webdigitalservices.vercel.app/", codeUrl: "https://github.com/madnan-github/web-services-02" },
  { id: 6, title: "Ecommerce Website", description: "Online store for products with payment integration.", image: "/E.jpg", technologies: [], liveUrl: "https://ecommerce-web01.vercel.app/", codeUrl: "https://github.com/madnan-github/ecommerce-web01" },
  { id: 7, title: "Perfume Store", description: "E-commerce platform selling perfumes online.", image: "/PE.jpg", technologies: [], liveUrl: "https://e-commerce-perfume.vercel.app/", codeUrl: "https://github.com/madnan-github/e-commerce-perfume" },
  { id: 8, title: "Resume Builder", description: "Create professional resumes online quickly.", image: "/RE.jpg", technologies: [], liveUrl: "https://resumelink.vercel.app/", codeUrl: "https://github.com/madnan-github/hackathon_milestone4" },
  { id: 9, title: "ATM Program", description: "Simple ATM simulation program for practice.", image: "ATM.jpg", technologies: [], liveUrl: "https://github.com/madnan-github/NP_ATM", codeUrl: "https://github.com/madnan-github" },
  { id: 10, title: "Currency Converter", description: "Quickly convert currencies in real-time.", image: "CU.jpg", technologies: [], liveUrl: "https://github.com/madnan-github/NP_currencyconverter", codeUrl: "https://github.com/madnan-github" },
  { id: 11, title: "Number Guessing Game", description: "Fun interactive game to guess numbers.", image: "NU.jpg", technologies: [], liveUrl: "https://github.com/madnan-github/NP_NumberGuessingGame", codeUrl: "https://github.com/madnan-github" },
  { id: 12, title: "Simple Calculator", description: "Basic calculator for quick calculations.", image: "CA.jpg", technologies: [], liveUrl: "https://github.com/madnan-github/NP_SimpleCalculator", codeUrl: "https://github.com/madnan-github" },
  { id: 13, title: "TODO App", description: "Manage your tasks efficiently with this app.", image: "/TODO.webp", technologies: [], liveUrl: "https://github.com/madnan-github/NP_todo", codeUrl: "https://github.com/madnan-github" },
]


export default function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    })
  }, [])

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            My <span className="text-lime-500">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A showcase of my recent work and creative solutions across various technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group bg-background border-border hover:border-lime-500 transition-all duration-300 overflow-hidden"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-background/80 to-transparent transition-opacity duration-300 ${
                    hoveredProject === project.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    <Button asChild size="sm" className="bg-lime-500 hover:bg-lime-300">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Project
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="outline" className="border-border bg-transparent">
                      <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        View Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-foreground">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
