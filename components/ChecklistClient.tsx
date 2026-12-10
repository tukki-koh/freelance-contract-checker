'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, Printer, RotateCcw } from 'lucide-react'

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

// 無料の契約書チェックリスト。
// 記事を読んだだけの人と、診断を試す人の間を埋める受け皿。
// メール登録は求めない（登録を挟むとここでも離脱するため）。
// チェック状態は端末内だけに保存する。

type Item = {
  id: string
  question: string
  law: string
  danger: string
  why: string
}

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: '契約を結ぶ前に',
    items: [
      {
        id: 'terms-written',
        question: '業務内容・報酬額・支払期日が書面やメールで示されているか',
        law: 'フリーランス新法 第3条',
        danger: '口頭のみ。「詳細は追って連絡」のまま着手させられる',
        why: '取引条件を明示することは発注者の義務です。書面がないこと自体が違反にあたります。',
      },
      {
        id: 'scope',
        question: '業務の範囲が「等」「その他付随する業務」で広がっていないか',
        law: '—',
        danger: '「その他甲が指示する業務」',
        why: '法律違反ではありませんが、無制限の追加作業を断れなくなります。',
      },
    ],
  },
  {
    title: 'お金のこと',
    items: [
      {
        id: 'payment-60',
        question: '支払期日が、成果物を渡した日から60日以内になっているか',
        law: 'フリーランス新法 第4条',
        danger: '「検収完了日から90日以内」「翌々月末払い」',
        why: '報酬は受領日から60日以内に支払う必要があります。検収完了を起点にすることで実質60日を超える書き方も違反です。',
      },
      {
        id: 'no-reduction',
        question: '発注者の都合で報酬を減らせる条項がないか',
        law: 'フリーランス新法 第5条',
        danger: '「甲は自己の都合により報酬額を減額できる」',
        why: '受託者に責任がないのに報酬を減らすことは禁止されています。',
      },
      {
        id: 'no-lowball',
        question: '相場に比べて著しく低い金額になっていないか',
        law: 'フリーランス新法 第5条',
        danger: '作業量に対して明らかに不相当な金額',
        why: '買いたたきにあたる可能性があります。',
      },
      {
        id: 'expenses',
        question: '交通費・素材費などの実費の扱いが書かれているか',
        law: '—',
        danger: '記載なし（結果として自己負担になる）',
        why: '書かれていないと、後から請求しにくくなります。',
      },
    ],
  },
  {
    title: '納品とやり直し',
    items: [
      {
        id: 'revision-limit',
        question: '修正の回数や範囲に上限があるか',
        law: 'フリーランス新法 第5条',
        danger: '「満足するまで無償で何度でも修正する」',
        why: '無償でのやり直しを強いることは禁止されています。',
      },
      {
        id: 'no-return',
        question: '納品後に一方的に返品できる条項がないか',
        law: 'フリーランス新法 第5条',
        danger: '「甲はいつでも成果物を返品できる」',
        why: '受託者に責任がない返品は認められません。',
      },
      {
        id: 'acceptance',
        question: '検収の期限と、期限を過ぎた場合の扱いが書かれているか',
        law: '—',
        danger: '検収期限の定めなし（いつまでも支払われない）',
        why: '検収が終わらないことを理由に支払いが先送りされるのを防ぎます。',
      },
    ],
  },
  {
    title: '終わり方',
    items: [
      {
        id: 'termination-30',
        question: '中途解除に30日前の予告が必要と書かれているか',
        law: 'フリーランス新法 第16条',
        danger: '「理由を問わず、いつでも直ちに解除できる」',
        why: '6か月以上の継続的な契約では、原則30日前までの予告が必要です。',
      },
      {
        id: 'ip',
        question: '著作権の扱い（譲渡か利用許諾か）が明記されているか',
        law: '—',
        danger: '「一切の権利は甲に帰属する」＋実績公開も禁止',
        why: '実績として見せられなくなり、次の仕事に響きます。',
      },
      {
        id: 'nda-term',
        question: '秘密保持の期間が無期限になっていないか',
        law: '—',
        danger: '「契約終了後も永久に」',
        why: '範囲と期間が無限定だと、後々の仕事を縛られることがあります。',
      },
      {
        id: 'harassment',
        question: 'ハラスメントの相談先が示されているか',
        law: 'フリーランス新法 第14条',
        danger: '相談窓口の記載がなく、担当者個人としか連絡が取れない',
        why: '発注者には、ハラスメントに関する相談対応の体制を整える義務があります。',
      },
    ],
  },
]

const ALL = GROUPS.flatMap(g => g.items)
const STORAGE_KEY = 'ws-checklist-v1'

export function ChecklistClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [ready, setReady] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setChecked(JSON.parse(raw))
    } catch { /* 保存できない環境でも使えるようにする */ }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(checked)) } catch { /* 無視 */ }
  }, [checked, ready])

  const done = ALL.filter(i => checked[i.id]).length
  const pct = Math.round((done / ALL.length) * 100)

  return (
    <div>
      {/* 進捗 */}
      <div className="sticky top-0 z-30 -mx-5 mb-10 border-b border-white/10 bg-[#070B16]/90 px-5 py-4 backdrop-blur sm:-mx-6 sm:px-6 print:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-4">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-blue-400"
              animate={{ width: `${pct}%` }}
              transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <p className="shrink-0 text-[13px] tabular-nums text-slate-300">
            {done} / {ALL.length} 項目
          </p>
          <button
            type="button"
            onClick={() => setChecked({})}
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[13px] text-slate-400 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">やり直す</span>
          </button>
        </div>
      </div>

      <div className="space-y-12">
        {GROUPS.map(group => (
          <section key={group.title}>
            <h2 className="mb-5 text-[13px] font-bold tracking-[0.16em] text-blue-300">
              {group.title}
            </h2>
            <ul className="space-y-3">
              {group.items.map(item => {
                const on = !!checked[item.id]
                return (
                  <li key={item.id}>
                    <label
                      className={`flex cursor-pointer gap-4 rounded-2xl border p-5 transition-colors ${
                        on ? 'border-blue-400/40 bg-blue-500/[0.08]' : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={e => setChecked(c => ({ ...c, [item.id]: e.target.checked }))}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          on ? 'border-blue-400 bg-blue-400 text-[#070B16]' : 'border-white/25'
                        }`}
                      >
                        {on && <Check className="h-4 w-4" strokeWidth={3} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold leading-relaxed text-slate-100">
                          {item.question}
                        </span>
                        <span className="mt-2 block text-[13px] leading-relaxed text-slate-400">
                          <span className="font-semibold text-red-200">危ない書き方: </span>
                          {item.danger}
                        </span>
                        <span className="mt-1.5 block text-[13px] leading-relaxed text-slate-400">
                          {item.why}
                        </span>
                        {item.law !== '—' && (
                          <span className="mt-3 inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300">
                            {item.law}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* 終わりのCTA */}
      <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-7 text-center print:hidden">
        <p className="text-lg font-bold text-slate-100">
          {done === ALL.length ? '全部確認できました。' : '自分の契約書で確かめる'}
        </p>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-[1.9] text-slate-400">
          実際の契約書を貼り付ければ、どの条項が・なぜ問題なのかをAIが条文番号つきで指摘します。登録は要りません。
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/try"
            onClick={() => window.gtag?.('event', 'cta_click', { location: 'checklist', checked: done })}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-7 text-[15px] font-bold text-[#070B16] transition-colors hover:bg-slate-200"
          >
            無料で診断する
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => { window.gtag?.('event', 'checklist_print'); window.print() }}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/15 px-7 text-[15px] font-medium text-slate-200 transition-colors hover:bg-white/5"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            印刷・PDFで保存
          </button>
        </div>
      </div>
    </div>
  )
}
