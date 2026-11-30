import Link from 'next/link'
import Image from 'next/image'
import {
  Shield, CheckCircle, AlertTriangle, ArrowRight,
  Building2, User, Clock, ChevronDown, FileSearch
} from 'lucide-react'
import { StickyCtaBar } from '@/components/StickyCtaBar'
import { HeroDiagnose } from '@/components/HeroDiagnose'
import { Reveal } from '@/components/Reveal'

// ================================================================
// フリーランス契約書チェッカー ランディングページ
// 世界水準のSaaS（Stripe / Linear / Notion 系）を参照した信頼設計
// ================================================================

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F7F4' }}>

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
      <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-sm shadow-blue-600/30">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div className="leading-none">
              <span className="text-sm font-bold text-slate-900">契約書チェッカー</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">by ワークシールド</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-500">
            <a href="#how" className="hover:text-slate-900 transition-colors">使い方</a>
            <a href="#checks" className="hover:text-slate-900 transition-colors">何を見てくれる？</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">料金</a>
            <a href="#faq" className="hover:text-slate-900 transition-colors">よくある質問</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
              ログイン
            </Link>
            <Link
              href="/try"
              className="text-sm bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-sm"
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
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 aurora pointer-events-none" />
          <div className="absolute inset-0 hero-grid opacity-60 pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-2 gap-14 items-center">

            {/* 左：コピー */}
            <div className="animate-float-up">
              {/* 対応法令バッジ */}
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 backdrop-blur px-3 py-1.5 mb-6 shadow-sm">
                <Shield className="h-3.5 w-3.5 text-blue-600" />
                <span className="text-xs font-medium text-slate-700">フリーランス新法・下請法に対応</span>
                <span className="text-xs text-slate-400">/ 条文番号つきで指摘</span>
              </div>

              {/* 日本語は語の途中でも折り返すため、行ごとに nowrap を付けて
                  「ん。」だけが次行に残るのを防ぐ。字の大きさは幅に追従させる。 */}
              <h1 className="font-extrabold text-slate-900 leading-[1.22] tracking-tight mb-6 text-[clamp(2rem,4.6vw,3rem)]">
                <span className="block whitespace-nowrap">その契約書、</span>
                <span className="block whitespace-nowrap text-blue-800">違法かもしれません。</span>
              </h1>

              {/* モバイルでは診断フォームが下に来るため「右に」とは書かない。
                  フォームまでの距離が長いと離脱するので、文章も短く保つ。 */}
              <p className="text-lg text-slate-600 leading-relaxed mb-7 max-w-lg">
                支払いが90日後、報酬の一方的な減額、いつでも解除——
                よくある業務委託契約書には、<span className="font-semibold text-slate-900">フリーランス新法に違反する条項</span>が紛れています。
                貼り付けるだけで、どの条項が・なぜ問題なのかを条文番号つきで指摘します。
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />クレジットカード不要
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />登録不要
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />SSL暗号化・内容は保存しません
                </span>
              </div>
            </div>

            {/* 右：その場で診断できるフォーム（移動せずに結果まで見せる） */}
            <div className="lg:pl-4">
              <HeroDiagnose />
            </div>
          </div>
        </section>

        {/* ================================================================
            信頼バー（数値で裏付け）
        ================================================================ */}
        <section className="border-y border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { v: '30秒', l: '平均診断時間' },
              { v: '¥2,980', l: '使い放題（月額）' },
              { v: '¥300〜', l: '1回だけのお試し' },
              { v: '2つの法律', l: 'フリーランス新法・下請法' },
            ].map(({ v, l }) => (
              <div key={l} className="text-center">
                <p className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">{v}</p>
                <p className="text-xs text-slate-500 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            共感セクション
        ================================================================ */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-12">
            <div className="rounded-2xl overflow-hidden shadow-lg shadow-slate-300/40 border border-slate-200 order-2 lg:order-1">
              <Image
                src="/images/lp-contract.webp"
                alt="机の上で業務委託契約書に目を通しているところ"
                width={1000}
                height={545}
                loading="lazy"
                className="w-full h-auto object-cover"
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">Problem</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
                こんな条項、見落としていませんか？
              </h2>
              <p className="text-slate-500 mt-3 leading-relaxed">
                法律の条文を全部読んで契約書と照合するのは、現実的ではありません。だから、気づかないうちに不利な条項にサインしてしまう。
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                q: '支払いは納品後90日以内という条項があったけど、これって普通なの？',
                note: 'フリーランス新法では60日以内が上限です',
              },
              {
                q: '修正回数は無制限、品質に満足できなければ報酬なしという契約書を渡された',
                note: '買い叩きとして違反になる可能性があります',
              },
              {
                q: 'いつでも即日解約できるという条項があった。これで大丈夫？',
                note: '30日前予告が義務です（第16条）',
              },
            ].map(({ q, note }) => (
              <div key={q} className="group rounded-2xl bg-white p-6 border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <p className="text-sm text-slate-700 leading-relaxed mb-4">「{q}」</p>
                <div className="flex items-start gap-2 pt-3 border-t border-slate-100">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-red-600 font-medium leading-relaxed">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            使い方
        ================================================================ */}
        <section id="how" className="border-y border-slate-200 bg-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">How it works</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">3ステップ、難しい操作はありません</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { num: '01', title: '契約書をコピーする', desc: 'PDF・画像・テキスト貼り付けのいずれでもOK。スキャンしたPDFもそのまま読み取ります。' },
                { num: '02', title: '貼り付けて送信する', desc: '入力欄に貼り付けてボタンを押すだけ。フォームは1画面で完結します。' },
                { num: '03', title: '結果を確認する', desc: '約30秒で「第○条違反の可能性」と条文番号付きで指摘。修正案もそのまま交渉に使えます。' },
              ].map(({ num, title, desc }) => (
                <div key={num} className="relative rounded-2xl border border-slate-200 bg-slate-50/60 p-7">
                  <span className="text-4xl font-extrabold bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent">{num}</span>
                  <h3 className="font-bold text-slate-900 mt-3 mb-2">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400">
              <Clock className="h-4 w-4" />
              診断にかかる時間は平均30秒ほどです
            </div>
          </div>
        </section>

        {/* ================================================================
            チェック内容
        ================================================================ */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">Coverage</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2 mb-4">
                フリーランス新法と下請法の<br className="hidden md:block" />主要条項をすべてカバー
              </h2>
              <p className="text-slate-500 leading-relaxed mb-6">
                最新のClaude AIが、感覚ではなく条文を根拠に判定します。だから「なぜ問題なのか」が明確にわかり、そのまま交渉材料に使えます。
              </p>
              <Link href="/try" className="inline-flex items-center gap-2 text-blue-600 font-medium text-sm hover:gap-3 transition-all">
                無料で診断してみる <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                '取引条件の書面明示（第3条）',
                '報酬の支払期日・60日以内（第4条）',
                '受領拒否・返品・買い叩きの禁止（第5条）',
                'ハラスメント対策の整備義務（第14条）',
                '中途解除の30日前予告（第16条）',
                '下請法の禁止行為（減額・不当返品など）',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
        {/* ================================================================
            何を見てくれるのか（指摘できる条項を具体的に示す）
            実績がないうちに体験談を載せると景品表示法に触れるため、
            「実際に検出できる条項」を代わりに示して信頼を得る。
        ================================================================ */}
        <Reveal>
        <section id="checks" className="border-y border-slate-200 bg-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold text-blue-700 tracking-wide uppercase">What we check</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">実際に見つけている、危ない条項</h2>
              <p className="text-slate-600 mt-3">
                フリーランス新法・下請法の条文に照らして、次のような条項を根拠つきで指摘します。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  clause: '「検収完了日から90日以内に支払う」',
                  law: 'フリーランス新法 第4条',
                  why: '報酬は受領日から60日以内に支払う必要があります。90日は明確な違反です。',
                },
                {
                  clause: '「甲はいつでも直ちに本契約を解除できる」',
                  law: 'フリーランス新法 第16条',
                  why: '6か月以上の契約では、原則30日前までの予告が必要です。',
                },
                {
                  clause: '「甲は自己の都合により報酬を減額できる」',
                  law: 'フリーランス新法 第5条',
                  why: '受託者の責任がないのに報酬を減らすことは禁止されています。',
                },
                {
                  clause: '「無償で何度でも修正に応じるものとする」',
                  law: 'フリーランス新法 第5条',
                  why: '不当なやり直しの強制にあたる可能性があります。',
                },
                {
                  clause: '「納品後いつでも成果物を返品できる」',
                  law: 'フリーランス新法 第5条',
                  why: '受託者に責任がない返品は禁止されています。',
                },
                {
                  clause: '取引条件を明示した書面・メールがない',
                  law: 'フリーランス新法 第3条',
                  why: '業務内容・報酬額・支払期日などの明示は発注者の義務です。',
                },
              ].map(({ clause, law, why }) => (
                <div key={clause} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                  <p className="text-sm font-bold text-slate-900 leading-relaxed">{clause}</p>
                  <span className="mt-3 inline-flex w-fit items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                    {law}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{why}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs text-slate-500">
              AIによる参考情報の提供であり、法律相談ではありません。最終的な判断は弁護士等にご相談ください。
            </p>
          </div>
        </section>
        </Reveal>

        {/* ================================================================
            比較（弁護士 / 汎用AI / 本サービス）
        ================================================================ */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">Comparison</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
              汎用AIでも調べられるのに、なぜ？
            </h2>
            <p className="text-slate-500 mt-3">
              ChatGPTなどの汎用AIは万能ですが、最新の法改正や条文番号は曖昧になりがち。専門特化だから、より安く・より正確に。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {/* 弁護士 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <p className="text-sm font-semibold text-slate-400 mb-1">弁護士に相談</p>
              <p className="text-2xl font-extrabold text-slate-900 mb-4">1〜3万円<span className="text-xs font-medium text-slate-400"> / 時</span></p>
              <ul className="space-y-3 text-sm text-slate-600">
                {['最も正確だが高コスト', '予約から回答まで数日', '1条項だけ確認するには重い'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-300 shrink-0" />{t}
                  </li>
                ))}
              </ul>
            </div>

            {/* 汎用AI */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <p className="text-sm font-semibold text-slate-400 mb-1">汎用AIツール</p>
              <p className="text-2xl font-extrabold text-slate-900 mb-4">約3,000円<span className="text-xs font-medium text-slate-400"> / 月</span></p>
              <ul className="space-y-3 text-sm text-slate-600">
                {['何でもできるが法律は不得意', '最新の法改正を外すことがある', '条文番号や上限日数が曖昧'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-300 shrink-0" />{t}
                  </li>
                ))}
              </ul>
            </div>

            {/* 本サービス（推し） */}
            <div className="rounded-2xl border-2 border-blue-500 bg-gradient-to-br from-blue-50/70 to-indigo-50/40 p-7 relative shadow-lg shadow-blue-600/10">
              <span className="absolute -top-3 left-7 bg-blue-600 text-white text-xs font-bold px-3 py-0.5 rounded-full">いちばん賢い選択</span>
              <p className="text-sm font-semibold text-blue-600 mb-1">契約書チェッカー</p>
              <p className="text-2xl font-extrabold text-slate-900 mb-4">300円〜<span className="text-xs font-medium text-slate-400"> / 月2,980円で無制限</span></p>
              <ul className="space-y-3 text-sm text-slate-700">
                {['フリーランス新法・下請法に特化', '条文番号を根拠に指摘＋修正案', '汎用AIの約1/3の価格で使い放題'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-5">※ 重要な契約の最終判断は、必ず弁護士にご相談ください。本サービスは一次チェックを目的としています。</p>
        </section>

        {/* ================================================================
            料金
        ================================================================ */}
        <section id="pricing" className="border-y border-slate-200 bg-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">Pricing</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">シンプルな料金</h2>
              <p className="text-slate-500 mt-3">まずは無料で1回、試してみてください。</p>
            </div>

            <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {/* 無料 */}
              <div className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <User className="h-4 w-4 text-slate-400" />
                  <span className="text-xs font-medium text-slate-500">無料プラン</span>
                </div>
                <div className="mb-5"><span className="text-4xl font-extrabold text-slate-900">¥0</span></div>
                <ul className="space-y-2.5 mb-7 flex-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />登録不要</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />1回だけ診断できます</li>
                </ul>
                <Link href="/try" className="block text-center bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-medium transition-colors text-sm">
                  無料で始める
                </Link>
              </div>

              {/* 単発 */}
              <div className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <FileSearch className="h-4 w-4 text-slate-400" />
                  <span className="text-xs font-medium text-slate-500">単発診断</span>
                </div>
                <div className="mb-1">
                  <span className="text-4xl font-extrabold text-slate-900">¥300</span>
                  <span className="text-slate-400 text-xs ml-1">/ 1回</span>
                </div>
                <p className="text-xs text-slate-400 mb-5">コーヒー1杯より安く、まず1回だけ</p>
                <ul className="space-y-2.5 mb-7 flex-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />全条項チェック</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />条文番号付きで指摘</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />修正案の提示</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />結果は永久保存</li>
                </ul>
                <Link href="/signup?next=/pricing" className="block text-center bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-medium transition-colors text-sm">
                  300円で診断する
                </Link>
              </div>

              {/* 月額使い放題（推し） */}
              <div className="rounded-2xl border-2 border-blue-500 bg-white p-7 flex flex-col relative shadow-xl shadow-blue-600/10 md:-translate-y-3">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-3 py-0.5 rounded-full whitespace-nowrap">人気AIの約1/3で使い放題</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="h-4 w-4 text-blue-500" />
                  <span className="text-xs font-medium text-blue-600">定額 使い放題</span>
                </div>
                <div className="mb-1">
                  <span className="text-4xl font-extrabold text-slate-900">¥2,980</span>
                  <span className="text-slate-400 text-xs ml-1">/ 月</span>
                </div>
                <p className="text-xs text-slate-400 mb-5">ChatGPTなど汎用AI（月約3,000円）の約1/3</p>
                <ul className="space-y-2.5 mb-7 flex-1 text-sm text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />診断数は無制限</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />発注側のチェックも対応</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />優先サポート</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />いつでも解約できます</li>
                </ul>
                <Link href="/signup?next=/pricing" className="block text-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-xl font-bold transition-all text-sm shadow-lg shadow-blue-600/25">
                  月2,980円で使い放題にする
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            セキュリティ・信頼
        ================================================================ */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="rounded-3xl bg-slate-900 text-white p-10 md:p-14 relative overflow-hidden">
            {/* 背景写真（暗く敷いて可読性を確保） */}
            <Image
              src="/images/lp-security.webp"
              alt=""
              aria-hidden="true"
              width={1400}
              height={764}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60 pointer-events-none" />
            <div className="absolute inset-0 aurora opacity-40 pointer-events-none" />
            <div className="relative max-w-2xl">
              <span className="text-xs font-semibold text-blue-300 tracking-wide uppercase">Security & Trust</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-4">大切な契約書だからこそ、安全に。</h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                入力された契約書の内容は診断処理にのみ使用し、第三者への提供や公開は一切行いません。通信はすべてSSLで暗号化されています。
              </p>
              <div className="grid sm:grid-cols-3 gap-5">
                {[
                  { icon: Shield, t: 'SSL暗号化通信', d: '全通信を暗号化' },
                  { icon: CheckCircle, t: '内容は非公開', d: '第三者提供なし' },
                  { icon: FileSearch, t: '診断のみに利用', d: '目的外利用なし' },
                ].map(({ icon: Icon, t, d }) => (
                  <div key={t} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                    <Icon className="h-5 w-5 text-blue-300 mb-3" />
                    <p className="text-sm font-semibold">{t}</p>
                    <p className="text-xs text-slate-400 mt-1">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            FAQ
        ================================================================ */}
        <section id="faq" className="border-t border-slate-200 bg-white py-20">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">FAQ</span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">よく聞かれること</h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  q: 'AIの診断はどれくらい正確ですか？',
                  a: '最新のClaude AIが条文と照合して判定しています。感覚的な判断ではなく、条文番号を根拠にしているので、「なぜ問題なのか」が明確にわかります。ただし、これはあくまで一次チェックです。確信が持てない場合や重要な契約は、弁護士への相談をお勧めします。',
                },
                {
                  q: '契約書の内容が外部に漏れる心配はありませんか？',
                  a: '入力した内容は診断処理にのみ使用します。第三者への提供や公開はしません。通信はSSLで暗号化されています。',
                },
                {
                  q: 'PDFや画像でも使えますか？',
                  a: 'はい。PDF・画像（JPG/PNG）・テキスト貼り付けに対応しています。スキャンしたPDFもOCRで読み取ります。ただし画質が著しく低い場合は精度が落ちることがあります。',
                },
                {
                  q: '返金してもらえますか？',
                  a: 'AIが結果を返せなかったなど、技術的な問題があった場合は7日以内にご連絡いただければ対応します。「違反が見つからなかった」という診断内容に関する返金はお受けできません。',
                },
                {
                  q: '発注側（企業）も使えますか？',
                  a: 'はい。自社が発注する際の契約書が、フリーランス新法・下請法に違反していないか確認するのにも使えます。月額プランでは件数無制限です。',
                },
              ].map(({ q, a }) => (
                <details key={q} className="group rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer list-none">
                    <span className="text-sm font-semibold text-slate-800">{q}</span>
                    <ChevronDown className="h-4 w-4 text-slate-400 shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-6 pb-5 pt-1">
                    <p className="text-sm text-slate-600 leading-relaxed">{a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            最終CTA
        ================================================================ */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 hero-grid opacity-50 pointer-events-none" />
          <div className="relative max-w-2xl mx-auto px-6 py-24 text-center">
            <div className="rounded-2xl overflow-hidden shadow-lg shadow-slate-300/40 border border-slate-200 mb-8">
              <Image
                src="/images/lp-cta.webp"
                alt="カフェでスマートフォンから契約書を診断しているフリーランス"
                width={1200}
                height={655}
                loading="lazy"
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 mb-6 shadow-sm">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-xs text-slate-500">登録不要・クレジットカード不要</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
              まず1回、<br className="sm:hidden" />試してみてください。
            </h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              登録なしで、1回だけ無料で診断できます。クレジットカードも不要です。
              気に入ったら、300円の単発か、月2,980円の使い放題を選んでいただければ大丈夫です。
            </p>
            <Link
              href="/try"
              className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-10 py-4 rounded-xl font-bold text-base transition-all shadow-xl shadow-blue-600/25"
            >
              無料で試してみる
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <p className="text-xs text-slate-400 mt-4">その場で結果が表示されます</p>
          </div>
        </section>
      </main>

      <StickyCtaBar />

      {/* ================================================================
          フッター
      ================================================================ */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600">
              <Shield className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-700">ワークシールド｜契約書チェッカー</span>
          </div>
          <div className="text-center sm:text-right max-w-md">
            <p className="text-xs text-slate-400">
              AIによる一次チェックツールです。重要な契約の最終判断は弁護士にご相談ください。
            </p>
            <Link href="/legal" className="mt-2 inline-block text-xs text-slate-500 hover:text-slate-700 underline">
              特定商取引法に基づく表記
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
