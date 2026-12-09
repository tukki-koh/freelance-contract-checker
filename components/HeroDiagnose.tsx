'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { AlertTriangle, ArrowRight, Loader2, Lock, Scale, ShieldCheck, Sparkles } from 'lucide-react'
import type { TrialResult } from '@/types'

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

// 契約書を貼り付けてその場で診断する。
// これまでは「/try へ移動 → 貼り付け → 診断」で、最初のクリックで大半が離脱していた。
// ファーストビューで結果まで見せきる。

const SAMPLE = `第2条（報酬）報酬は月額20万円とし、甲は乙に対し、検収完了の日から起算して90日以内に支払う。
第3条（やり直し）甲が成果物に満足しない場合、乙は無償で何度でも修正に応じるものとする。
第4条（契約解除）甲は、理由の如何を問わず、いつでも直ちに本契約を解除できる。
第5条（報酬の減額）甲は、自己の都合により報酬額を一方的に減額することができる。`

const LAW_LABEL: Record<string, string> = {
  freelance_act: 'フリーランス新法',
  subcontract_act: '下請法',
  both: '両法',
}

const RISK_STYLE: Record<string, { label: string; cls: string }> = {
  critical: { label: '重大なリスクあり', cls: 'bg-red-500/15 text-red-200 border-red-400/30' },
  high: { label: 'リスクが高い', cls: 'bg-orange-500/15 text-orange-200 border-orange-400/30' },
  medium: { label: '注意が必要', cls: 'bg-amber-400/15 text-amber-200 border-amber-300/30' },
  low: { label: '軽微な指摘', cls: 'bg-sky-500/15 text-sky-200 border-sky-400/30' },
  none: { label: '問題は見つかりません', cls: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30' },
}

export function HeroDiagnose() {
  const [text, setText] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [result, setResult] = useState<TrialResult | null>(null)
  const [message, setMessage] = useState('')
  const reduce = useReducedMotion()

  async function run() {
    if (text.trim().length < 30) {
      setState('error')
      setMessage('契約書の条文を30文字以上貼り付けてください。')
      return
    }
    setState('loading')
    setMessage('')
    // 診断→登録→購入の各段をGA4で数える。どこで落ちているかを数字で見るため。
    window.gtag?.('event', 'trial_start', { location: 'lp_inline' })
    try {
      const fd = new FormData()
      fd.append('text', text)
      const res = await fetch('/api/try', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error ?? '診断に失敗しました')
      const trial = data.trial as TrialResult
      setResult(trial)
      setState('done')
      window.gtag?.('event', 'trial_complete', {
        location: 'lp_inline',
        risk: trial.risk_level,
        locked: trial.locked_violations.length + trial.locked_missing.length,
      })
    } catch (e) {
      window.gtag?.('event', 'trial_error', { location: 'lp_inline' })
      setState('error')
      setMessage(e instanceof Error ? e.message : '診断に失敗しました。時間をおいて試してください。')
    }
  }

  const rise = reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3">
        <Scale className="h-4 w-4 text-blue-300" aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-100">契約書をここに貼って、いま確かめる</p>
        <span className="ml-auto text-xs text-slate-400">登録不要・無料</span>
      </div>

      <div className="p-5">
        <label htmlFor="hero-contract" className="sr-only">契約書の条文</label>
        <textarea
          id="hero-contract"
          value={text}
          onChange={e => { setText(e.target.value); if (state === 'error') setState('idle') }}
          rows={6}
          placeholder="例）第4条（契約解除）甲は、理由の如何を問わず、いつでも直ちに本契約を解除できる。"
          className="w-full resize-y rounded-xl border border-white/15 bg-[#060910] px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-400/20"
        />

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <button
            type="button"
            onClick={() => { setText(SAMPLE); setState('idle') }}
            className="min-h-[44px] text-xs font-medium text-blue-300 underline underline-offset-2 hover:text-blue-200"
          >
            手元に契約書がない方はこちら（例文を入れる）
          </button>
          <span className="text-xs text-slate-400">内容は保存しません</span>
        </div>

        <motion.button
          type="button"
          onClick={run}
          disabled={state === 'loading'}
          whileHover={reduce ? undefined : { y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-base font-bold text-[#070B16] shadow-[0_10px_40px_-10px_rgba(96,165,250,0.6)] transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state === 'loading'
            ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />AIが条文を確認しています…</>)
            : (<><Sparkles className="h-4 w-4" aria-hidden="true" />無料で違反リスクを調べる</>)}
        </motion.button>

        <p className="mt-2 text-center text-xs text-slate-400">
          結果は約30秒で表示されます。クレジットカードは不要です。
        </p>

        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {state === 'error' && (
              <motion.p
                key="err" {...rise} exit={reduce ? {} : { opacity: 0 }}
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{message}
              </motion.p>
            )}

            {state === 'done' && result && (
              <motion.div
                key="res"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs font-bold ${(RISK_STYLE[result.risk_level] ?? RISK_STYLE.medium).cls}`}>
                    {(RISK_STYLE[result.risk_level] ?? RISK_STYLE.medium).label}
                  </span>
                  {result.applicable_laws?.map(l => (
                    <span key={l} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
                      {LAW_LABEL[l] ?? l}
                    </span>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-slate-300">{result.summary}</p>

                {result.first_violation && (
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs font-semibold text-slate-400">指摘された条項</p>
                    <p className="mt-1 text-sm font-bold text-slate-100">
                      {result.first_violation.article}　{result.first_violation.article_name}
                    </p>
                    {result.first_violation.excerpt && (
                      <p className="mt-2 border-l-2 border-white/20 pl-3 text-sm italic leading-relaxed text-slate-400">
                        「{result.first_violation.excerpt}」
                      </p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {result.first_violation.description}
                    </p>
                  </div>
                )}

                {(result.locked_violations.length + result.locked_missing.length) > 0 && (
                  <div className="rounded-xl border border-amber-300/25 bg-amber-400/10 p-4">
                    <p className="flex items-center gap-2 text-sm font-bold text-amber-200">
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      あと{result.locked_violations.length + result.locked_missing.length}件の指摘があります
                    </p>
                    <p className="mt-1 text-sm text-amber-100/80">
                      残りの指摘と、そのまま使える修正案の文例は本診断（300円）でご覧いただけます。
                    </p>
                    <Link
                      href="/signup?next=/pricing&plan=single"
                      onClick={() => window.gtag?.('event', 'trial_unlock_click', {
                        location: 'lp_inline',
                        locked: result.locked_violations.length + result.locked_missing.length,
                      })}
                      className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-500 px-5 text-sm font-bold text-[#070B16] hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/30"
                    >
                      残りの指摘と修正案を見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}

                <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {result.disclaimer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
