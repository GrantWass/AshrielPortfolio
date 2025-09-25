"use client"

import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"

export function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
            Ashriel Dixon
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/photography" className="text-foreground hover:text-primary transition-colors">
              Photography
            </Link>
            <Link href="/videography" className="text-foreground hover:text-primary transition-colors">
              Videography
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About Me
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="https://instagram.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </Link>
            <Link
              href="https://linkedin.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
