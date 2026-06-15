"use client"

import Script from "next/script"
import { useEffect, useRef } from "react"

declare global {
  interface Window {
    embeddedservice_bootstrap: {
      settings: {
        language: string
        hideChatButtonOnLoad: boolean
      }
      init: (
        orgId: string,
        deploymentName: string,
        siteUrl: string,
        config: { scrt2URL: string }
      ) => void
      userVerificationAPI: {
        setIdentityToken: (config: { identityTokenType: string; identityToken: string }) => void
        clearSession: () => void
      }
      utilAPI: {
        launchChat: () => Promise<void>
        hideChatButton: () => void
        showChatButton: () => void
      }
    }
  }
}

// El JWT se lee de una variable de entorno y NO se sube al repositorio.
// Local: define NEXT_PUBLIC_SF_JWT en tu archivo .env.local (ver .env.example).
// OJO seguridad: por ser componente de cliente, en build el valor queda en el
// bundle del navegador; para producción real conviene generar el JWT en el
// servidor por cada usuario (p. ej. una API route) en lugar de exponerlo.
const JWT_TOKEN = process.env.NEXT_PUBLIC_SF_JWT ?? ""

/**
 * Chat embebido de Salesforce (MIAW) pensado para la PÁGINA /chat:
 * carga el bootstrap, inicializa y AUTO-ABRE el chat (launchChat) en grande.
 * El tamaño grande se controla por CSS en globals.css (body.chat-page ...).
 */
export default function ChatEmbed() {
  const isReadyRef = useRef(false)
  const launchedRef = useRef(false)

  useEffect(() => {
    // Asigna el JWT cuando Salesforce avisa que está listo
    const handleTokenRequest = () => {
      try {
        if (
          typeof window !== "undefined" &&
          window.embeddedservice_bootstrap?.userVerificationAPI &&
          JWT_TOKEN
        ) {
          window.embeddedservice_bootstrap.userVerificationAPI.setIdentityToken({
            identityTokenType: "JWT",
            identityToken: JWT_TOKEN,
          })
        }
      } catch (error) {
        console.error("Error al asignar el JWT a Salesforce:", error)
      }
    }

    // Oculta el botón por defecto de Salesforce (acá auto-abrimos, no se necesita)
    const hideSalesforceButton = () => {
      const btn = document.getElementById("embeddedMessagingConversationButton")
      if (btn) btn.style.display = "none"
      document
        .querySelectorAll<HTMLElement>(
          "#embedded-messaging button, [class*='embeddedMessagingConversationButton'], [class*='conversationButton']"
        )
        .forEach((el) => {
          el.style.display = "none"
        })
    }

    // Cuando el API está listo → abrimos el chat automáticamente (una sola vez)
    const handleButtonCreated = () => {
      isReadyRef.current = true
      hideSalesforceButton()
      autoLaunch()
    }

    const observer = new MutationObserver(hideSalesforceButton)
    observer.observe(document.body, { childList: true, subtree: true })

    window.addEventListener("onEmbeddedMessagingReady", handleTokenRequest)
    window.addEventListener("onEmbeddedMessagingIdentityTokenExpired", handleTokenRequest)
    window.addEventListener("onEmbeddedMessagingButtonCreated", handleButtonCreated)

    return () => {
      observer.disconnect()
      window.removeEventListener("onEmbeddedMessagingReady", handleTokenRequest)
      window.removeEventListener("onEmbeddedMessagingIdentityTokenExpired", handleTokenRequest)
      window.removeEventListener("onEmbeddedMessagingButtonCreated", handleButtonCreated)
    }
  }, [])

  const autoLaunch = () => {
    if (launchedRef.current) return
    if (!isReadyRef.current || !window.embeddedservice_bootstrap?.utilAPI) return
    launchedRef.current = true
    window.embeddedservice_bootstrap.utilAPI
      .launchChat()
      .then(() => console.log("Chat abierto correctamente"))
      .catch((err) => console.error("Error al abrir el chat:", err))
  }

  const initEmbeddedMessaging = () => {
    try {
      if (typeof window !== "undefined" && window.embeddedservice_bootstrap) {
        window.embeddedservice_bootstrap.settings.language = "es_MX"
        window.embeddedservice_bootstrap.settings.hideChatButtonOnLoad = true

        window.embeddedservice_bootstrap.init(
          "00Dam00001a0w1y",
          "Agentforce",
          "https://boxdocumentsas2025.my.site.com/ESWAgentforce1775490269603",
          {
            scrt2URL: "https://boxdocumentsas2025.my.salesforce-scrt.com",
          }
        )
      }
    } catch (err) {
      console.error("Error loading Embedded Messaging: ", err)
    }
  }

  return (
    <Script
      id="init-agentforce-messaging"
      src="https://boxdocumentsas2025.my.site.com/ESWAgentforce1775490269603/assets/js/bootstrap.min.js"
      strategy="afterInteractive"
      onLoad={initEmbeddedMessaging}
    />
  )
}
