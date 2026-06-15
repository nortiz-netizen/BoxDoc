"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-background sticky top-0 z-50 border-b border-border">
      {/* Top Banner */}
      <div className="bg-primary py-2 text-center">
        <p className="text-sm text-primary-foreground">
          Conoce la solución de salud digital más completa de América Latina
        </p>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="relative h-12 w-12">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-10 w-10 rotate-12 transform rounded-lg bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 text-white"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary">
                Box<span className="text-secondary-foreground">Doc</span>
              </span>
              <span className="text-xs text-muted-foreground">Clinic AI</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            href="/"
            className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary"
          >
            <span>🏠</span> Inicio
          </Link>
          <div className="group relative">
            <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary">
              Nuestra empresa <ChevronDown className="h-4 w-4" />
            </button>
          </div>
          <div className="group relative">
            <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary">
              Servicios <ChevronDown className="h-4 w-4" />
            </button>
          </div>
          <Link
            href="/programas"
            className="text-sm font-medium text-foreground hover:text-primary"
          >
            Programas
          </Link>
          <Link
            href="/contacto"
            className="text-sm font-medium text-foreground hover:text-primary"
          >
            Contacto
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button className="rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/90">
            Ingresar
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 rounded-full border-border"
          >
            <span className="text-lg">🇪🇸</span> ES <ChevronDown className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 rounded-full border-border"
          >
            <span className="text-lg">🇨🇱</span> CL <ChevronDown className="h-4 w-4" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            <Link href="/" className="text-sm font-medium text-foreground">
              Inicio
            </Link>
            <Link href="/empresa" className="text-sm font-medium text-foreground">
              Nuestra empresa
            </Link>
            <Link href="/servicios" className="text-sm font-medium text-foreground">
              Servicios
            </Link>
            <Link href="/programas" className="text-sm font-medium text-foreground">
              Programas
            </Link>
            <Link href="/contacto" className="text-sm font-medium text-foreground">
              Contacto
            </Link>
            <Button className="w-full rounded-full bg-accent text-accent-foreground">
              Ingresar
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
