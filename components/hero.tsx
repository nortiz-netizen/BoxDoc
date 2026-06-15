"use client"

import { ChevronLeft, ChevronRight, Download, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Image from "next/image"

export default function Hero() {
  const [showInstallBanner, setShowInstallBanner] = useState(true)

  return (
    <section className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50">
      <div className="container mx-auto px-4 py-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Content */}
          <div className="relative z-10">
            {/* Logo */}
            <div className="mb-8 flex items-center gap-3">
              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-8 w-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-xs text-white">
                  +
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold">
                  <span className="text-primary">BoxDoc</span>{" "}
                  <span className="text-sky-400">Clinic AI</span>
                </h2>
              </div>
            </div>

            {/* Main Headline */}
            <div className="mb-6">
              <h1 className="text-balance text-6xl font-black leading-tight tracking-tight text-sky-300 md:text-7xl lg:text-8xl">
                COPAGO
              </h1>
              <h1 className="text-balance text-6xl font-black leading-tight tracking-tight text-sky-200 md:text-7xl lg:text-8xl">
                CERO
              </h1>
            </div>

            {/* Subtitle */}
            <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
              al elegir el{" "}
              <span className="font-semibold text-foreground">
                Plan Red de Apoyo
              </span>
            </p>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JBF17JHlMp9iyHN1XDIJFUIBTGRRH9.png"
                alt="Pacientes con doctor usando tecnología BoxDoc"
                fill
                className="object-cover object-right"
                priority
              />
              {/* Overlay UI elements */}
              <div className="absolute left-4 top-4 rounded-xl bg-white/90 p-3 shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-medium text-foreground">BoxDoc</span>
                </div>
              </div>
              <div className="absolute right-20 top-1/3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-300 to-orange-400 shadow-lg">
                <svg
                  viewBox="0 0 24 24"
                  className="h-8 w-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground shadow-lg backdrop-blur-sm transition-all hover:bg-background">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground shadow-lg backdrop-blur-sm transition-all hover:bg-background">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Install App Banner */}
      {showInstallBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background px-4 py-3 shadow-lg">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Download className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-accent">Instala Box Clinic AI</p>
                <p className="text-sm text-muted-foreground">
                  Acceso rápido desde tu pantalla de inicio
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowInstallBanner(false)}
                className="h-8 w-8 rounded-full p-0"
              >
                <X className="h-4 w-4" />
              </Button>
              <Button className="rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/90">
                Instalar
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
