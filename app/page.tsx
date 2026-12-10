import Link from 'next/link'
import { Shield } from 'lucide-react'
import { StickyCtaBar } from '@/components/StickyCtaBar'
import { ExitIntent } from '@/components/ExitIntent'
import { HeroCinematic } from '@/components/HeroCinematic'
import { LandingSections } from '@/components/LandingSections'

// ================================================================
// フリーランス契約書チェッカー ランディングページ
// 世界水準のSaaS（Stripe / Linear / Notion 系）を参照した信頼設計
// ================================================================

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070B16]">

      {/* ================================================================
          告知バー（施行済みの事実で緊急性と信頼を提示）
      ================================================================ */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 h-9 flex items-center justify-center gap-2 text-xs">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-slate-300">
            2024年11月<span className="text-white font-medium">「フリーランス新法」施行済み</span>
            <span className="hidden sm:inline text-slate-400"> ― あなたの契約書、今の条項のままで本当に大丈夫ですか？</span>
          </span>
        </div>
      </div>

      {/* ================================================================
          ヘッダー
      ================================================================ */}
      {/* ヒーローが濃紺のため、ヘッダーも暗くして1枚の画面として見せる */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070B16]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-sm shadow-blue-600/30">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div className="leading-none">
              <span className="text-sm font-bold text-white">契約書チェッカー</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">by ワークシールド</span>
            </div>
          </div>
          <nav className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
            <a href="#how" className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white">使い方</a>
            <a href="#checks" className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white">何を見てくれる？</a>
            <a href="#pricing" className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white">料金</a>
            <a href="#faq" className="inline-flex min-h-[44px] items-center px-1 transition-colors hover:text-white">よくある質問</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="inline-flex min-h-[44px] items-center text-sm text-slate-300 transition-colors hover:text-white">
              ログイン
            </Link>
            <Link
              href="/try"
              className="inline-flex h-11 items-center rounded-lg bg-white px-4 text-sm font-bold text-[#070B16] transition-colors hover:bg-slate-200"
            >
              無料で試す
            </Link>
          </div>
        </div>
      </header>

      <main>

        {/* ================================================================
            ファーストビュー（左：訴求 / 右：診断結果モックアップ）
        ================================================================ */}
        <HeroCinematic />
        <LandingSections />
      </main>

      <StickyCtaBar />
      <ExitIntent />

      {/* ================================================================
          フッター
      ================================================================ */}
      <footer className="border-t border-white/10 bg-[#070B16] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600">
              <Shield className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-300">ワークシールド｜契約書チェッカー</span>
          </div>
          <div className="text-center sm:text-right max-w-md">
            <p className="text-xs text-slate-500">
              AIによる一次チェックツールです。重要な契約の最終判断は弁護士にご相談ください。
            </p>
            <Link href="/checklist" className="mt-2 mr-4 inline-flex min-h-[44px] items-center text-xs text-slate-400 underline hover:text-white">
              無料の契約書チェックリスト
            </Link>
            <Link href="/legal" className="mt-2 inline-flex min-h-[44px] items-center text-xs text-slate-400 underline hover:text-white">
              特定商取引法に基づく表記
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
