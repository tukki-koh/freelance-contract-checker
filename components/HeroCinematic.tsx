'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ShieldCheck, FileWarning, ScrollText } from 'lucide-react'

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

// ヒーロー。濃紺〜黒の一枚画面で、見出しと診断結果の実物プレビューだけを置く。
// 操作は「無料で診断する」の1つに絞る。
//
// 動きを減らす設定のときは duration を 0 にして、最終状態をそのまま出す。
// （animate を外すと本文が透明のまま残って読めなくなるため、必ず animate は出す）

const PREVIEW = [
  {
    article: 'フリーランス新法 第4条',
    name: '報酬の支払期日',
    quote: '検収完了の日から起算して90日以内に支払う',
    note: '報酬は受領日から60日以内に支払う必要があります。90日は明確な違反です。',
    level: '重大',
  },
  {
    article: 'フリーランス新法 第16条',
    name: '中途解除の予告',
    quote: '理由の如何を問わず、いつでも直ちに本契約を解除できる',
    note: '6か月以上の契約では、原則30日前までの予告が必要です。',
    level: '重大',
  },
  {
    article: 'フリーランス新法 第5条',
    name: '報酬の減額の禁止',
    quote: '甲は、自己の都合により報酬額を一方的に減額できる',
    note: '受託者に責任がないのに報酬を減らすことは禁止されています。',
    level: '要注意',
  },
]

export function HeroCinematic() {
  const reduce = useReducedMotion()
  // 動きを止めるときは initial を渡さない。
  // initial に opacity:0 を置いたままだと、アニメーションが走らない状況
  // （動きを減らす設定、タブが裏にある、JSが遅い）で本文が透明のまま残る。
  const d = (sec: number) => (reduce ? 0 : sec)
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section className="relative isolate overflow-hidden bg-[#070B16] text-white">
      {/* JSが動かない環境では入場アニメーションの初期状態（透明）のまま残るため、
          その場合は最終状態を強制する */}
      <noscript>
        <style>{`[data-hero-anim]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      {/* 背景：ゆっくり動く光。装飾なので読み上げ対象から外す */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_-10%,#15306B_0%,transparent_55%),radial-gradient(90%_70%_at_95%_10%,#0C2A5A_0%,transparent_60%)]" />
        <motion.div
          className="absolute -top-1/3 left-1/2 h-[80rem] w-[80rem] -translate-x-1/2 rounded-full opacity-[0.22] blur-3xl"
          style={{ background: 'radial-gradient(circle,#2563EB 0%,#1E3A8A 38%,transparent 68%)' }}
          animate={reduce ? { opacity: 0.22 } : { opacity: [0.16, 0.3, 0.16], scale: [1, 1.08, 1] }}
          transition={reduce ? { duration: 0 } : { duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,#070B16_100%)]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        {/* 左：見出しとCTA */}
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }} data-hero-anim
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.7), ease }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] text-slate-300 backdrop-blur"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
            フリーランス新法・下請法に対応
          </motion.p>

          {/* 日本語は語中でも折り返すため、行ごとに折り返しを止める */}
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }} data-hero-anim
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.9), delay: d(0.08), ease }}
            className="text-[clamp(2.15rem,5.2vw,3.6rem)] font-bold leading-[1.2] tracking-tight"
          >
            {/* 1行を7文字以内に抑える。長い行を nowrap にすると
                390px で右が切れ、折り返しを許すと1文字だけ next line に残る。 */}
            <span className="block whitespace-nowrap">その契約書、</span>
            <span className="block whitespace-nowrap bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              サインして
            </span>
            <span className="block whitespace-nowrap bg-gradient-to-r from-blue-100 to-blue-300 bg-clip-text text-transparent">
              大丈夫ですか。
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }} data-hero-anim
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.9), delay: d(0.18), ease }}
            className="mt-7 max-w-xl text-[15px] leading-[1.95] text-slate-300 sm:text-base"
          >
            支払いが90日後、報酬の一方的な減額、いつでも解除。
            よくある業務委託契約書には、フリーランス新法に違反する条項が紛れています。
            貼り付けるだけで、どの条項が・なぜ問題なのかを条文番号つきで指摘します。
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }} data-hero-anim
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.9), delay: d(0.28), ease }}
            className="mt-10"
          >
            <Link
              href="/try"
              onClick={() => window.gtag?.('event', 'cta_click', { location: 'hero' })}
              className="group inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-xl bg-white px-8 text-[15px] font-bold text-[#070B16] shadow-[0_10px_40px_-10px_rgba(96,165,250,0.6)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              無料で診断する
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
            </Link>

            <p className="mt-4 text-[13px] text-slate-400">
              登録不要・クレジットカード不要。内容は保存しません。
            </p>
          </motion.div>
        </div>

        {/* 右：診断結果の実物プレビュー。カードが1枚ずつ現れる */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }} data-hero-anim
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: d(1), delay: d(0.3), ease }}
          className="relative"
          aria-label="診断結果の表示例"
        >
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-6">
            <div className="mb-5 flex items-center gap-2.5 border-b border-white/10 pb-4">
              <ScrollText className="h-4 w-4 text-blue-300" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-100">診断結果</p>
              <span className="ml-auto rounded-full border border-red-400/30 bg-red-500/15 px-2.5 py-1 text-[11px] font-bold text-red-200">
                重大なリスクあり
              </span>
            </div>

            <ul className="space-y-3">
              {PREVIEW.map((item, i) => (
                <motion.li
                  key={item.article}
                  initial={reduce ? false : { opacity: 0, y: 14 }} data-hero-anim
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: d(0.7), delay: d(0.6 + i * 0.22), ease }}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <FileWarning
                      className={item.level === '重大' ? 'h-3.5 w-3.5 text-red-300' : 'h-3.5 w-3.5 text-amber-300'}
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-bold text-slate-100">{item.article}</span>
                    <span className="text-[13px] text-slate-400">{item.name}</span>
                  </div>
                  <p className="mt-2 border-l-2 border-white/15 pl-3 text-[13px] leading-relaxed text-slate-300">
                    「{item.quote}」
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{item.note}</p>
                </motion.li>
              ))}
            </ul>

            <motion.p
              initial={reduce ? false : { opacity: 0 }} data-hero-anim
              animate={{ opacity: 1 }}
              transition={{ duration: d(0.7), delay: d(1.3), ease }}
              className="mt-4 text-[12px] leading-relaxed text-slate-500"
            >
              表示例です。AIによる参考情報であり、法律相談ではありません。
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
