"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"

export default function JwtWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // No mostrar el widget demo del JWT dentro de la página del chat
  if (pathname?.startsWith("/chat")) return null

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 bg-blue-600 hover:bg-blue-700 text-white shadow-2xl rounded-full p-4 z-[9999] transition-all flex items-center justify-center hover:scale-110"
        title="Ver parámetros JWT"
      >
        <span className="text-2xl">🔑</span>
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 left-6 w-72 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 shadow-2xl rounded-2xl p-5 z-[9999] flex flex-col pointer-events-auto transition-all animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center mb-4 border-b border-gray-100 dark:border-zinc-800 pb-3">
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">
          🔑 Parámetros del JWT
        </h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl font-bold flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          title="Cerrar"
        >
          &times;
        </button>
      </div>
      <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
        <div>
          <span className="font-semibold text-gray-900 dark:text-gray-400 block">Nombre:</span>
          <p className="truncate bg-gray-50 dark:bg-zinc-800 px-2 py-1 rounded">Juan Pérez</p>
        </div>
        <div>
          <span className="font-semibold text-gray-900 dark:text-gray-400 block">Correo:</span>
          <p className="truncate bg-gray-50 dark:bg-zinc-800 px-2 py-1 rounded">juan.perez@boxdoc.com</p>
        </div>
        <div>
          <span className="font-semibold text-gray-900 dark:text-gray-400 block">Rol:</span>
          <p className="truncate bg-gray-50 dark:bg-zinc-800 px-2 py-1 rounded">Paciente Red de Apoyo</p>
        </div>
        <div>
          <span className="font-semibold text-gray-900 dark:text-gray-400 block">ID Usuario:</span>
          <p className="font-mono text-xs bg-gray-100 dark:bg-zinc-700 px-2 py-1 rounded mt-1 text-center font-bold">bx-987654</p>
        </div>
      </div>
    </div>
  )
}