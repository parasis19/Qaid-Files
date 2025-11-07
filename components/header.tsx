"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              QFI
            </div>
            
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-foreground">Qaid File</h1>
              <p className="text-xs text-muted-foreground">Industries</p>
            </div>
            
          </div>
</Link>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/" className="text-sm font-medium text-foreground hover:text-primary transition">
              Home
            </a>
            <a href="/#about" className="text-sm font-medium text-foreground hover:text-primary transition">
              About Us
            </a>
            <a href="/products" className="text-sm font-medium text-foreground hover:text-primary transition">
              All Products
            </a>
            <a href="/#contact" className="text-sm font-medium text-foreground hover:text-primary transition">
              Contact
            </a>
          </nav>

          {/* Desktop Call Button */}
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+918044466667">
              <Button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">Call Now</span>
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-secondary rounded-lg transition">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-border pt-4">
            <a href="/" className="block text-sm font-medium text-foreground hover:text-primary">
              Home
            </a>
            <a href="/#about" className="block text-sm font-medium text-foreground hover:text-primary">
              About Us
            </a>
            <a href="/products" className="block text-sm font-medium text-foreground hover:text-primary">
              All Products
            </a>
            <a href="/#contact" className="block text-sm font-medium text-foreground hover:text-primary">
              Contact
            </a>
            <a href="tel:+918044466667" className="block pt-2">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </Button>
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
