"use client"

import Image from "next/image"
import { useRouter, usePathname } from "next/navigation"

/**
 * Botón flotante "Iniciar chat".
 * Ya NO abre el popup anclado de Salesforce: ahora NAVEGA a la página /chat,
 * donde el chat se abre en grande. Se oculta dentro de /chat.
 */
export default function Agentforce() {
  const router = useRouter()
  const pathname = usePathname()

  // No mostrar el botón flotante cuando ya estamos en la página del chat
  if (pathname?.startsWith("/chat")) return null

  return (
    <button
      onClick={() => router.push("/chat")}
      className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3 rounded-full bg-white/90 pr-5 shadow-2xl backdrop-blur transition-transform duration-200 ease-in-out hover:scale-105 focus:outline-none"
      aria-label="Iniciar chat con el asistente"
    >
      <span className="overflow-hidden rounded-full">
        <Image
          src="/descarga.jpg"
          alt="Chat de Asistencia"
          width={64}
          height={64}
          className="object-cover"
        />
      </span>
      <span className="text-sm font-semibold text-foreground">Iniciar chat</span>
    </button>
  )
}
