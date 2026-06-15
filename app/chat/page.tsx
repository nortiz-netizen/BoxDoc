"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useEffect } from "react"
import ChatEmbed from "@/components/chat-embed"

export default function ChatPage() {
  // Marca el <body> con la clase 'chat-page' para que el CSS agrande
  // la ventana del chat de Salesforce SOLO en esta página.
  useEffect(() => {
    document.body.classList.add("chat-page")
    return () => document.body.classList.remove("chat-page")
  }, [])

  return (
    <main className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-white to-sky-50">
      {/* Encabezado de la página de chat */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
          >
            <ArrowLeft className="h-5 w-5" />
            Volver al inicio
          </Link>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            <span className="text-lg font-bold">
              <span className="text-primary">BoxDoc</span>{" "}
              <span className="text-sky-400">Clinic AI</span>
            </span>
          </div>

          <div className="w-[120px]" aria-hidden /> {/* espaciador para centrar el título */}
        </div>
      </header>

      {/* Zona del chat: el widget de Salesforce se renderiza grande y centrado
          (ver reglas en globals.css → body.chat-page). Mientras carga, mostramos
          un mensaje de bienvenida. */}
      <section className="relative flex flex-1 items-center justify-center px-4 py-8">
        <div className="pointer-events-none text-center text-muted-foreground">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <span className="text-3xl">💬</span>
          </div>
          <p className="text-lg font-semibold text-foreground">Abriendo tu chat con BoxDoc…</p>
          <p className="text-sm">El asistente se cargará en unos segundos.</p>
        </div>

        {/* Carga + auto-apertura del chat de Salesforce */}
        <ChatEmbed />
      </section>
    </main>
  )
}
