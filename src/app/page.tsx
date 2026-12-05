'use client'

import { useEffect } from 'react'
import { useLang } from '@/context/LangContext'
import HomeBento from '@/components/HomeBento'
import { flashCard } from '@/lib/flashCard'

export default function Home() {
  const { lang } = useLang()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const hash = window.location.hash
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      flashCard(el)
    } else {
      window.scrollTo(0, 0)
    }
  }, [])

  return (
    <main>
      <HomeBento lang={lang} />
    </main>
  )
}
