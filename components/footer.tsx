import { Github, Linkedin, Twitter, Mail } from "lucide-react"

export default function Footer() {
  const socialLinks = [
    { name: "GitHub", icon: Github, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Email", icon: Mail, href: "mailto:jensen.dev@example.com" },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-card-foreground mb-4">
            Let's Build Something <span className="text-lime-500">Amazing</span>
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Thank you for visiting my portfolio. I'm always excited to work on new projects and collaborate with
            talented individuals. Let's create something extraordinary together!
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground hover:text-lime-500 transition-colors duration-300 p-2 rounded-lg hover:bg-muted"
                  aria-label={link.name}
                >
                  <Icon className="h-6 w-6" />
                </a>
              )
            })}
          </div>

          <div className="border-t border-border pt-8">
            <p className="text-muted-foreground text-sm">
              © 2024 Jensen. All rights reserved. Built with Next.js and Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
