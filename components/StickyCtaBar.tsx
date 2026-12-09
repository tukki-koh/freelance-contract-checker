'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

// スマホでスクロールしたときだけ出る追従CTA。
// 濃紺のページに合わせて暗色にする。行き先はヒーローと同じ /try の1つだけ。
export function StickyCtaBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#070B16]/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-slate-100">まず1回、無料で確かめる</p>
          <p className="text-[11px] text-slate-400">登録不要・カード不要</p>
        </div>
        <Link
          href="/try"
          onClick={() => window.gtag?.('event', 'cta_click', { location: 'sticky' })}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-white px-5 text-[13px] font-bold text-[#070B16] transition-colors active:bg-slate-200"
        >
          無料で診断
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
