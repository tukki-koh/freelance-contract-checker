'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight, Check, ClipboardPaste, FileWarning, ScanLine, ScrollText, ShieldCheck,
} from 'lucide-react'
import { HeroDiagnose } from './HeroDiagnose'

// ヒーローに続く各セクション。濃紺〜黒のまま最後まで通す。
// 動きを減らす設定のときは initial を渡さず、最終状態をそのまま描画する。

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  // whileInView だけだと、アンカー移動や素早いスクロールで要素を一気に通り過ぎたとき
  // 交差が一度も観測されず、透明のまま残ることがある（実測で再現した）。
  // 「画面に入った」ではなく「画面の下端より上に来たか」で判定する。
  useEffect(() => {
    if (shown) return
    const check = () => {
      const el = ref.current
      if (!el) return
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) setShown(true)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [shown])

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      animate={shown || reduce ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      data-anim
    >
      {children}
    </motion.div>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-[12px] font-semibold tracking-[0.18em] text-blue-300">{children}</p>
  )
}

const CLAUSES = [
  { clause: '検収完了の日から起算して90日以内に支払う', law: 'フリーランス新法 第4条', name: '報酬の支払期日', why: '報酬は受領日から60日以内に支払う必要があります。90日は明確な違反です。' },
  { clause: '理由の如何を問わず、いつでも直ちに本契約を解除できる', law: 'フリーランス新法 第16条', name: '中途解除の予告', why: '6か月以上の契約では、原則30日前までの予告が必要です。' },
  { clause: '自己の都合により報酬額を一方的に減額できる', law: 'フリーランス新法 第5条', name: '報酬の減額の禁止', why: '受託者に責任がないのに報酬を減らすことは禁止されています。' },
  { clause: '無償で何度でも修正に応じるものとする', law: 'フリーランス新法 第5条', name: '不当なやり直し', why: 'やり直しを無償で強いることは禁止されています。' },
  { clause: '納品後いつでも成果物を返品できる', law: 'フリーランス新法 第5条', name: '返品の禁止', why: '受託者に責任がない返品は認められません。' },
  { clause: '取引条件を明示した書面・メールがない', law: 'フリーランス新法 第3条', name: '取引条件の明示', why: '業務内容・報酬額・支払期日などの明示は発注者の義務です。' },
]

const STEPS = [
  { icon: ClipboardPaste, title: '契約書を貼る', body: '本文をそのまま貼り付けるか、PDF・画像をアップロードします。登録もカードも要りません。' },
  { icon: ScanLine, title: 'AIが条文と照合する', body: 'フリーランス新法と下請法の全条項に照らして、問題のある条項を探します。' },
  { icon: ScrollText, title: '条文番号つきで受け取る', body: 'どの条項が・なぜ問題なのかを、根拠となる条文番号と一緒に受け取れます。' },
]

export function LandingSections() {
  const reduce = useReducedMotion()

  return (
    <div className="bg-[#070B16] text-white">
      {/* ── 危険条項の例 ───────────────────────────────── */}
      <section id="checks" className="border-t border-white/[0.06] px-5 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>WHAT WE CHECK</Eyebrow>
            <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.4] tracking-tight">
              実際に見つけている、危ない条項
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.9] text-slate-400">
              フリーランス新法・下請法の条文に照らして、次のような条項を根拠つきで指摘します。
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLAUSES.map((c, i) => (
              <Reveal key={c.clause} delay={i * 0.06}>
                <li className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-[15px] font-semibold leading-relaxed text-slate-100">
                    「{c.clause}」
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <FileWarning className="h-3.5 w-3.5 text-red-300" aria-hidden="true" />
                    <span className="text-[12px] font-bold text-red-200">{c.law}</span>
                    <span className="text-[12px] text-slate-500">{c.name}</span>
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.9] text-slate-400">{c.why}</p>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-10 text-[12px] text-slate-500">
              AIによる参考情報の提供であり、法律相談ではありません。最終的な判断は弁護士等にご相談ください。
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── その場で試す ───────────────────────────────── */}
      {/* ヒーローは操作を1つに絞る指示のため、貼り付け欄はここに置く。
          危険条項を読んで「自分のはどうだろう」と思った直後が、いちばん試される。 */}
      <section id="instant" className="border-t border-white/[0.06] px-5 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <div className="text-center">
              <Eyebrow>TRY IT NOW</Eyebrow>
              <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.4] tracking-tight">
                自分の契約書で、いま試す
              </h2>
              <p className="mt-4 text-[15px] leading-[1.9] text-slate-400">
                条文を貼り付けるだけ。このページを離れずに結果が出ます。
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <HeroDiagnose />
          </Reveal>
        </div>
      </section>

      {/* ── 使い方3ステップ ────────────────────────────── */}
      <section id="how" className="border-t border-white/[0.06] px-5 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>HOW IT WORKS</Eyebrow>
            <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.4] tracking-tight">
              やることは3つだけ
            </h2>
          </Reveal>

          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.12}>
                <li className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10">
                      <Icon className="h-4.5 w-4.5 text-blue-300" aria-hidden="true" />
                    </span>
                    <span className="text-[13px] font-bold tracking-[0.14em] text-slate-500">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="text-lg font-bold text-slate-100">{title}</p>
                  <p className="mt-3 text-[14px] leading-[1.95] text-slate-400">{body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 料金 ───────────────────────────────────────── */}
      <section id="pricing" className="border-t border-white/[0.06] px-5 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <Eyebrow>PRICING</Eyebrow>
            <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.4] tracking-tight">
              まず無料で試してから決められます
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <p className="text-[13px] font-semibold tracking-wide text-slate-400">単発診断</p>
                <p className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tracking-tight">¥300</span>
                  <span className="text-[13px] text-slate-500">／ 1回（税込）</span>
                </p>
                <p className="mt-4 text-[14px] leading-[1.9] text-slate-400">
                  契約書1通を隅々まで。全指摘の条文番号と、そのまま使える修正案の文例つき。
                </p>
                <ul className="mt-6 space-y-2.5">
                  {['全指摘の条文番号', 'そのまま使える修正案', '不足している条項の指摘', '診断結果の保存・再閲覧'].map(t => (
                    <li key={t} className="flex items-start gap-2.5 text-[14px] text-slate-300">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative flex h-full flex-col rounded-2xl border border-blue-400/30 bg-gradient-to-b from-blue-500/[0.12] to-white/[0.02] p-8">
                <p className="text-[13px] font-semibold tracking-wide text-blue-200">定額使い放題</p>
                <p className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tracking-tight">¥2,980</span>
                  <span className="text-[13px] text-slate-400">／ 月（税込）</span>
                </p>
                <p className="mt-4 text-[14px] leading-[1.9] text-slate-300">
                  契約のたびに確認する方へ。診断の回数に上限はありません。
                </p>
                <ul className="mt-6 space-y-2.5">
                  {['単発診断のすべての機能', '月間の診断回数は無制限', '発注側のコンプライアンス確認にも', 'いつでも解約できます'].map(t => (
                    <li key={t} className="flex items-start gap-2.5 text-[14px] text-slate-200">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <p className="mt-8 text-center text-[13px] text-slate-400">
              どちらも、まずは登録不要の無料診断で精度を確かめてからで大丈夫です。
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── よくある質問（申込前の不安をここで潰す）────────── */}
      {/* layout.tsx の FAQ 構造化データと内容を一致させること。
          ページから消すと、検索結果に出る内容とページが食い違う。 */}
      <section id="faq" className="border-t border-white/[0.06] px-5 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.4] tracking-tight">
              使う前に、よくいただく質問
            </h2>
          </Reveal>

          <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {[
              {
                q: 'AIの判断を信用していいのですか？',
                a: '法律相談ではなく、一次チェックのためのツールです。指摘には必ず根拠の条文番号を添えるので、ご自身で条文を確認できます。重要な契約の最終判断は弁護士等にご相談ください。',
              },
              {
                q: '契約書をアップロードして大丈夫ですか？',
                a: '無料診断では契約書の本文を保存しません（診断件数などの統計のみ記録します）。通信はSSLで暗号化されています。',
              },
              {
                q: 'ChatGPTなどの汎用AIではだめですか？',
                a: '汎用AIは条文番号を誤ることがあり、根拠が示されないため交渉材料になりません。本サービスはフリーランス新法・下請法の条文に照らして判定し、該当箇所と条文番号を示します。',
              },
              {
                q: 'PDFの契約書も診断できますか？',
                a: 'はい。PDF・画像（JPG/PNG）・テキスト貼り付けに対応しています。画質が極端に低い場合は精度が下がることがあります。',
              },
              {
                q: '発注する側でも使えますか？',
                a: 'はい。フリーランスに業務委託している企業が、自社の契約書がフリーランス新法・下請法に準拠しているかを確認する用途にも使えます。',
              },
              {
                q: '弁護士に相談するのとどう違いますか？',
                a: '弁護士への相談は正確ですが、費用と時間がかかります。本サービスは「どの条項が・なぜ問題か」を条文番号つきで素早く把握するための一次チェックです。',
              },
            ].map(({ q, a }) => (
              <div key={q} className="py-6">
                <dt className="text-[15px] font-bold text-slate-100">{q}</dt>
                <dd className="mt-2.5 text-[14px] leading-[1.95] text-slate-400">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 最後のCTA ──────────────────────────────────── */}
      <section className="relative isolate overflow-hidden border-t border-white/[0.06] px-5 py-24 sm:px-6 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <motion.div
            className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle,#2563EB 0%,#1E3A8A 40%,transparent 70%)' }}
            animate={reduce ? { opacity: 0.25 } : { opacity: [0.18, 0.32, 0.18] }}
            transition={reduce ? { duration: 0 } : { duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <Reveal className="relative mx-auto max-w-2xl text-center">
          <ShieldCheck className="mx-auto mb-7 h-9 w-9 text-blue-300" aria-hidden="true" />
          <h2 className="text-[clamp(1.7rem,3.8vw,2.6rem)] font-bold leading-[1.4] tracking-tight">
            署名する前に、1分だけ。
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.95] text-slate-400">
            気づかないまま結んだ契約は、あとから覆すのに何倍もの時間がかかります。
            先に確かめておくほうが、ずっと早く終わります。
          </p>
          <Link
            href="/try"
            onClick={() => window.gtag?.('event', 'cta_click', { location: 'final' })}
            className="group mt-10 inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-xl bg-white px-8 text-[15px] font-bold text-[#070B16] shadow-[0_10px_40px_-10px_rgba(96,165,250,0.6)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            無料で診断する
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
          </Link>
          <p className="mt-4 text-[13px] text-slate-500">
            登録不要・クレジットカード不要。内容は保存しません。
          </p>
        </Reveal>
      </section>
    </div>
  )
}
