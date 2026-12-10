import type { Metadata } from 'next'
import Link from 'next/link'
import { ChecklistClient } from '@/components/ChecklistClient'

const URL = 'https://freelance-contract-checker.vercel.app/checklist'

export const metadata: Metadata = {
  title: '業務委託契約書チェックリスト13項目｜フリーランス新法・下請法対応（無料）',
  description:
    '業務委託契約書で確認すべき13項目を、フリーランス新法・下請法の条文番号つきで並べた無料チェックリスト。危ない書き方の具体例つき。登録不要、印刷・PDF保存に対応。',
  alternates: { canonical: URL },
  openGraph: {
    type: 'article',
    url: URL,
    title: '業務委託契約書チェックリスト13項目（無料・登録不要）',
    description: 'フリーランス新法・下請法の条文番号つき。危ない書き方の具体例つきで、署名前に確認できます。',
  },
}

// 構造化データ。手順として読ませることで、検索とAI検索の両方で引かれやすくする。
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HowTo',
      name: '業務委託契約書のチェックリスト（フリーランス新法・下請法対応）',
      description: '署名する前に確認すべき13項目を、条文番号つきで確認する手順。',
      inLanguage: 'ja',
      totalTime: 'PT10M',
      step: [
        { '@type': 'HowToStep', name: '契約を結ぶ前に', text: '業務内容・報酬額・支払期日が書面やメールで示されているかを確認する（フリーランス新法 第3条）。' },
        { '@type': 'HowToStep', name: 'お金のこと', text: '支払期日が成果物の受領日から60日以内かを確認する（第4条）。報酬の一方的な減額や買いたたきの条項がないかを確認する（第5条）。' },
        { '@type': 'HowToStep', name: '納品とやり直し', text: '無償での無制限な修正や、一方的な返品の条項がないかを確認する（第5条）。' },
        { '@type': 'HowToStep', name: '終わり方', text: '中途解除に30日前の予告が必要と書かれているかを確認する（第16条）。著作権と秘密保持の範囲を確認する。' },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ワークシールド', item: 'https://freelance-contract-checker.vercel.app' },
        { '@type': 'ListItem', position: 2, name: '契約書チェックリスト', item: URL },
      ],
    },
  ],
}

export default function ChecklistPage() {
  return (
    <main className="min-h-screen bg-[#070B16] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-sm text-slate-400 transition-colors hover:text-white print:hidden"
        >
          ← トップに戻る
        </Link>

        <header className="mb-10 mt-4">
          <p className="mb-3 text-[12px] font-semibold tracking-[0.18em] text-blue-300">FREE CHECKLIST</p>
          <h1 className="text-[clamp(1.8rem,4.2vw,2.6rem)] font-bold leading-[1.35] tracking-tight">
            業務委託契約書
            <span className="block">チェックリスト13項目</span>
          </h1>
          <p className="mt-5 text-[15px] leading-[1.95] text-slate-400">
            署名する前に確認すべき項目を、フリーランス新法・下請法の条文番号つきで並べました。
            それぞれに「危ない書き方」の具体例を添えています。登録は要りません。
            チェックした状態はこの端末にだけ残ります。
          </p>
        </header>

        <ChecklistClient />

        <p className="mt-12 text-[12px] leading-relaxed text-slate-500">
          本チェックリストは一般的な注意点をまとめたものであり、法律相談ではありません。
          個別の契約については弁護士等の専門家にご相談ください。
        </p>
      </div>
    </main>
  )
}
