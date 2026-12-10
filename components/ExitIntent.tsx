'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

// 離脱しようとした人にだけ、無料チェックリストを出す。
// 診断を試すほどではない人の受け皿。メール登録は求めない。
//
// 出す条件は厳しくする（邪魔なポップアップは信頼を落とすため）:
// - PCは画面上端へ出ていくカーソル、スマホは戻る操作の気配ではなく十分に読んだとき
// - 1回閉じたら30日出さない
// - /try と /checklist では出さない

const KEY = 'ws-exit-dismissed-at'
const QUIET_DAYS = 30

export function ExitIntent() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  const dismiss = useCallback((how: string) => {
    setOpen(false)
    try { localStorage.setItem(KEY, String(Date.now())) } catch { /* 無視 */ }
    window.gtag?.('event', 'exit_popup_dismiss', { how })
  }, [])

  useEffect(() => {
    const path = window.location.pathname
    if (path.startsWith('/try') || path.startsWith('/checklist')) return

    try {
      const last = Number(localStorage.getItem(KEY) || 0)
      if (last && Date.now() - last < QUIET_DAYS * 86400000) return
    } catch { /* 保存できない環境でも動かす */ }

    let fired = false
    const show = (trigger: string) => {
      if (fired) return
      fired = true
      setOpen(true)
      window.gtag?.('event', 'exit_popup_view', { trigger })
    }

    // PC: 画面の上へカーソルが抜けたとき
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0) show('mouse_out') }
    // スマホ: 最後まで読んだのに何も押していないとき
    const onScroll = () => {
      const p = (window.scrollY + window.innerHeight) / document.body.scrollHeight
      if (p > 0.92) show('scroll_end')
    }

    document.addEventListener('mouseout', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('mouseout', onLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') dismiss('esc') }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, dismiss])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          onClick={() => dismiss('backdrop')}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-title"
        >
          <motion.div
            className="relative w-full max-w-md rounded-2xl border border-white/12 bg-[#0B1120] p-7 shadow-2xl"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => dismiss('close')}
              aria-label="閉じる"
              className="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-400 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="text-[12px] font-semibold tracking-[0.16em] text-blue-300">FREE CHECKLIST</p>
            <h2 id="exit-title" className="mt-3 text-xl font-bold leading-snug text-white">
              今は診断しないなら、<br />チェックリストだけでも。
            </h2>
            <p className="mt-4 text-[14px] leading-[1.9] text-slate-400">
              業務委託契約書で確認すべき13項目を、条文番号と「危ない書き方」の例つきで並べています。
              登録は要りません。印刷もできます。
            </p>

            <Link
              href="/checklist"
              onClick={() => {
                window.gtag?.('event', 'exit_popup_click')
                try { localStorage.setItem(KEY, String(Date.now())) } catch { /* 無視 */ }
              }}
              className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-bold text-[#070B16] transition-colors hover:bg-slate-200"
            >
              無料のチェックリストを見る
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => dismiss('no_thanks')}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center text-[13px] text-slate-500 transition-colors hover:text-slate-300"
            >
              今はいい
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
