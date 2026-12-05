'use client'

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'
import { Lang } from '@/types'

/*
 * Idioma da página:
 *   1. se a pessoa já clicou em PT/EN antes, vale a escolha dela (guardada no navegador);
 *   2. senão, tenta o idioma do navegador (detectBrowserLang);
 *   3. no servidor (antes do JS carregar) é sempre 'pt'.
 * useSyncExternalStore faz a troca servidor → navegador sem erro de hidratação.
 */

const STORAGE_KEY = 'lang'
const listeners = new Set<() => void>()

/**
 * Recebe a lista de idiomas do navegador, em ordem de preferência
 * (ex.: ['en-US', 'en', 'pt-BR']), e devolve o idioma do site.
 */
export function detectBrowserLang(languages: readonly string[]): Lang {
  // TODO(human)
  return 'pt'
}

function readLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'pt' || saved === 'en') return saved
  return detectBrowserLang(navigator.languages ?? [navigator.language])
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function setLang(lang: Lang) {
  localStorage.setItem(STORAGE_KEY, lang)
  listeners.forEach(l => l())
}

const LangContext = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
}>({ lang: 'pt', setLang: () => {} })

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => 'pt' as Lang)

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
