import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '企業向け 事務作業の自動化支援',
  description:
    '毎日くり返している事務作業を1つ選んで1日分測定し、社内の担当の方が自分で自動化を進められるようになるまで3か月支援します。測定とご報告は無料です。',
};

function FvSection() {
  return (
    <section data-section="fv" className="x-section-7">
      <div className="x-div-2">
        <p className="x-p-10">事務作業の負担を減らしたい会社向け</p>
        <h1 className="x-h1-1">
          事務作業の自動化を
          <br />
          社内で進めるための支援
        </h1>
        <p className="x-p-1">
          毎日くり返している事務作業を1つ選び、かかっている時間を1日分測定します。その結果をもとに、社内の担当の方が自分で自動化を進められるようになるまで、3か月支援します。
        </p>
        <ul className="x-ul-2">
          <li className="x-li-6">
            <span className="x-span-22">事前の測定は無料</span>
            <span className="x-span-23">事務作業を1つ・1日分測ります</span>
          </li>
          <li className="x-li-6">
            <span className="x-span-22">今お使いの道具から開始</span>
            <span className="x-span-23">Excelやメールをそのまま使います</span>
          </li>
          <li className="x-li-6">
            <span className="x-span-22">支援は3か月で終了</span>
            <span className="x-span-23">期間を延ばして続けません</span>
          </li>
        </ul>
        <div className="x-div-18">
          <Link href="/contact" data-cta="fv" className="x-a-6">
            無料測定を申し込む
          </Link>
          <p className="x-p-2">
            フォームまたはメールで受け付けます。
            <br />
            こちらからお電話はしません。
          </p>
        </div>
      </div>
      <div className="x-div-9">
        <div className="x-panel">
          <p className="x-p-5">
            <span className="x-span-5">測定の報告書</span>
            <span>請求書の作成・1日分</span>
          </p>
          <ul className="x-ul-2">
            <li className="x-li-2">
              <div className="x-div-10">
                <span className="x-bold">売上データからの転記</span>
                <span className="x-tag-ochre">自動化に向く</span>
              </div>
              <div className="x-div-11">
                <div className="x-div-12">
                  <div className="an g0" style={{ width: '80%', height: '14px', background: 'var(--c-ochre)' }} />
                </div>
                <span className="x-span-7">12件　48分</span>
              </div>
            </li>
            <li className="x-li-2">
              <div className="x-div-10">
                <span className="x-bold">金額と宛先の確認</span>
                <span className="x-sub">人が確認</span>
              </div>
              <div className="x-div-11">
                <div className="x-div-12">
                  <div className="an g1" style={{ width: '33%', height: '14px', background: 'var(--c-grey-2)' }} />
                </div>
                <span className="x-span-7">12件　20分</span>
              </div>
            </li>
            <li className="x-li-2">
              <div className="x-div-10">
                <span className="x-bold">メールでの送付</span>
                <span className="x-tag-ochre">自動化に向く</span>
              </div>
              <div className="x-div-11">
                <div className="x-div-12">
                  <div className="an g2" style={{ width: '30%', height: '14px', background: 'var(--c-ochre)' }} />
                </div>
                <span className="x-span-7">12件　18分</span>
              </div>
            </li>
          </ul>
        </div>
        <p className="x-caption">報告書のイメージ（内容は架空です）</p>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section data-section="problem" className="x-card">
      <h2 className="x-h2">こんなお困りごとはありませんか</h2>
      <ul className="x-ul-4">
        <li className="x-li-7">
          <span aria-hidden="true" className="x-span-24" />
          <span>毎日同じ入力や転記に時間を取られている</span>
        </li>
        <li className="x-li-7">
          <span aria-hidden="true" className="x-span-24" />
          <span>システムの担当者を置く余裕がない</span>
        </li>
        <li className="x-li-7">
          <span aria-hidden="true" className="x-span-24" />
          <span>AIを使いたいが何から始めるか決まっていない</span>
        </li>
      </ul>
    </section>
  );
}

function FunctionsSection() {
  return (
    <section data-section="functions" className="x-card">
      <h2 className="x-h2">対象になる作業の例</h2>
      <p className="x-p-11">
        毎日または毎週くり返している事務作業が対象です。どの作業から始めるかは、測定結果を見てご提案します。
      </p>
      <ul className="x-ul-5">
        <li className="x-li-8">
          <div aria-hidden="true" className="x-div-19">
            <div className="x-div-20">
              <span className="x-bold">注文のメール</span>
              <span className="x-sub">12件</span>
            </div>
            <div className="x-div-20">
              <span className="x-bold">受注の表に入力</span>
              <span className="x-span-30">自動</span>
            </div>
          </div>
          <h3 className="x-h3-4">入力と転記</h3>
          <p className="x-p-12">注文や申込みの入力、請求書の作成など、決まった形式に書き写す作業です。</p>
        </li>
        <li className="x-li-8">
          <div aria-hidden="true" className="x-div-19">
            <p className="x-bold">日報の集計</p>
            <div className="x-div-11">
              <span className="x-span-31">月</span>
              <div className="x-div-25">
                <div className="x-div-26" />
              </div>
            </div>
            <div className="x-div-11">
              <span className="x-span-31">火</span>
              <div className="x-div-25">
                <div className="x-div-27" />
              </div>
            </div>
            <div className="x-div-11">
              <span className="x-span-31">水</span>
              <div className="x-div-25">
                <div className="x-div-28" />
              </div>
            </div>
          </div>
          <h3 className="x-h3-4">集計と報告</h3>
          <p className="x-p-12">日報や報告書のまとめなど、数字や記録を集めて1つにする作業です。</p>
        </li>
        <li className="x-li-8">
          <div aria-hidden="true" className="x-div-19">
            <p className="x-p-13">
              <span className="x-bold">お問い合わせへの回答</span>
              <span className="x-tag-ochre">下書き</span>
            </p>
            <div className="x-div-29">
              <span className="x-span-32" />
              <span className="x-span-33" />
              <span className="x-span-34" />
            </div>
          </div>
          <h3 className="x-h3-4">文章の作成</h3>
          <p className="x-p-12">問い合わせへの回答、案内文や求人票など、毎回似た文章を書く作業です。</p>
        </li>
      </ul>
    </section>
  );
}

function GoalSection() {
  return (
    <section data-section="goal" className="x-card">
      <h2 className="x-h2">3か月後の状態</h2>
      <p className="x-p-11">次の2つができている状態にして、支援を終えます。</p>
      <ul className="x-ul-4">
        <li className="x-li-12">
          <span aria-hidden="true" className="x-span-35" />
          <span>
            <span className="x-span-36">担当者による業務の自動化</span>
            <span className="x-span-37">
              社内の担当の方が、業務を1つ、自分の手で自動化できます。作ったものを自分で直すこともできます。
            </span>
          </span>
        </li>
        <li className="x-li-12">
          <span aria-hidden="true" className="x-span-35" />
          <span>
            <span className="x-span-36">社内のAI活用の係</span>
            <span className="x-span-37">
              社内にAI活用の係ができています。係の役割と決まりごとは、文書にしてお渡しします。
            </span>
          </span>
        </li>
      </ul>
    </section>
  );
}

function MeasureSection() {
  return (
    <section data-section="measure" className="x-section-8">
      <div className="x-div-24">
        <h2 className="x-h2">無料測定で数える回数と時間</h2>
        <p>
          事務作業を1つ・1日分、記録表に付けていただきます。お客様のお名前や金額など、社外に出せない内容は記入不要です。会社の画面をZoomで映していただく必要もありません。
        </p>
        <ul className="x-ul-6">
          <li className="x-li-9">
            <span aria-hidden="true" className="x-span-27" />
            <span>作業の名前</span>
          </li>
          <li className="x-li-9">
            <span aria-hidden="true" className="x-span-27" />
            <span>回数</span>
          </li>
          <li className="x-li-9">
            <span aria-hidden="true" className="x-span-27" />
            <span>かかった時間</span>
          </li>
        </ul>
      </div>
      <div className="x-div-9">
        <div className="x-panel">
          <p className="x-p-5">
            <span className="x-span-5">測定の記録表</span>
            <span>請求書の作成・1日分</span>
          </p>
          <ul className="x-ul-2">
            <li className="x-li-3">
              <span className="x-span-8">売上データからの転記</span>
              <span
                className="an t4"
                style={{ fontSize: '20px', lineHeight: '1.4', letterSpacing: '0.12em', color: 'var(--c-navy)' }}
              >
                正正丁
                <span className="x-span-10">48分</span>
              </span>
            </li>
            <li className="x-li-3">
              <span className="x-span-8">金額と宛先の確認</span>
              <span
                className="an t5"
                style={{ fontSize: '20px', lineHeight: '1.4', letterSpacing: '0.12em', color: 'var(--c-navy)' }}
              >
                正正丁
                <span className="x-span-10">20分</span>
              </span>
            </li>
            <li className="x-li-3">
              <span className="x-span-8">メールでの送付</span>
              <span
                className="an t6"
                style={{ fontSize: '20px', lineHeight: '1.4', letterSpacing: '0.12em', color: 'var(--c-navy)' }}
              >
                正正丁
                <span className="x-span-10">18分</span>
              </span>
            </li>
          </ul>
        </div>
        <p className="x-caption">記録表のイメージ（内容は架空です）</p>
      </div>
    </section>
  );
}

function FlowSection() {
  return (
    <section data-section="flow" className="x-card">
      <h2 className="x-h2">支援の流れ</h2>
      <ol className="x-ol-2">
        <li className="x-li-13">
          <div
            className="an l0"
            style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">無料測定</span>
            <span className="x-span-29">1日</span>
          </div>
          <p className="x-p-15">記録表に1日分の作業を記入していただきます。</p>
        </li>
        <li className="x-li-13">
          <div
            className="an l1"
            style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">報告</span>
            <span className="x-span-29">Zoom 30分</span>
          </div>
          <p className="x-p-15">測定結果と、自動化に向く所・向かない所をお伝えします。ここまで無料です。</p>
        </li>
        <li className="x-li-13">
          <div
            className="an l2"
            style={{ background: 'var(--c-green)', color: 'var(--c-white)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">試作</span>
            <span className="x-span-29">1か月目</span>
          </div>
          <p className="x-p-15">測定で選んだ業務を1つ、担当の方と小さく作って試します。</p>
        </li>
        <li className="x-li-13">
          <div
            className="an l3"
            style={{ background: 'var(--c-green)', color: 'var(--c-white)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">作り直し</span>
            <span className="x-span-29">2か月目</span>
          </div>
          <p className="x-p-15">担当の方が自分で作り直し、直せるようにします。</p>
        </li>
        <li className="x-li-13">
          <div
            className="an l4"
            style={{ background: 'var(--c-green)', color: 'var(--c-white)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">文書化</span>
            <span className="x-span-29">3か月目</span>
          </div>
          <p className="x-p-15">係の役割と決まりごとを文書にしてお渡しします。</p>
        </li>
      </ol>
      <ul className="x-ul-7">
        <li className="x-li-4">
          <span aria-hidden="true" className="x-span-13" />
          無料（測定とご報告）
        </li>
        <li className="x-li-4">
          <span aria-hidden="true" className="x-span-14" />
          ご判断のあとに進める部分
        </li>
      </ul>
      <p className="x-p-16">
        ご報告には、お決めになる立場の方のご同席をお願いします。進めるかどうかは、ご報告のあとでお決めください。
      </p>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section data-section="features" className="x-section-3">
      <h2 className="x-h2">特長</h2>
      <ul className="x-ul-8">
        <li className="x-li-11">
          <h3 className="x-h3-5">実際の業務で実施</h3>
          <p className="x-p-17">使い方の講習会ではありません。実際の業務を1つ、動く形にするところまで行います。</p>
        </li>
        <li className="x-li-11">
          <h3 className="x-h3-5">担当の方が自分で作成</h3>
          <p className="x-p-17">手を動かすのは担当の方です。こちらは作り方と直し方をお伝えします。</p>
        </li>
        <li className="x-li-11">
          <h3 className="x-h3-5">情報の決まりを先に作成</h3>
          <p className="x-p-17">
            社外に出せない情報をAIに入れる前提にしません。何を入れてよいかの決まりを先に作ります。
          </p>
        </li>
        <li className="x-li-11">
          <h3 className="x-h3-5">今お使いの道具から開始</h3>
          <p className="x-p-17">
            Excel、メール、Microsoft 365、Google Workspace など、今お使いの道具でできることから始めます。
          </p>
        </li>
      </ul>
    </section>
  );
}

function FaqSection() {
  return (
    <section data-section="faq" className="x-section-9">
      <h2 className="x-h2-3">よくあるご質問</h2>
      <details open className="x-details-1">
        <summary className="x-summary-1">どの業種でも対象になりますか</summary>
        <p className="x-p-18">業種は問いません。毎日または毎週くり返している事務作業があれば対象になります。</p>
      </details>
      <details className="x-details-1">
        <summary className="x-summary-1">個人への依頼で続けられなくなった場合はどうなりますか</summary>
        <p className="x-p-18">設計書と設定をすべてお渡しします。他の方が引き継げる形で納品します。</p>
      </details>
      <details className="x-details-1">
        <summary className="x-summary-1">費用はいくらですか</summary>
        <p className="x-p-18">
          無料測定のご報告のあとに、会社の状況に合わせてお見積りします。測定とご報告だけで終えても費用はかかりません。
        </p>
      </details>
    </section>
  );
}

function ContactSection() {
  return (
    <section data-section="contact" className="x-section-6">
      <div className="x-div-17">
        <h2 className="x-h2">無料測定のお申し込みとご相談</h2>
        <p className="x-p-8">フォームまたはメールで受け付けます。ご質問だけでも構いません。</p>
        <p className="x-p-9">
          メール　
          <a href="mailto:tasaki@systembook-medical.com" data-cta="mail" className="x-a-4">
            tasaki@systembook-medical.com
          </a>
        </p>
      </div>
      <Link href="/contact" data-cta="contact" className="x-a-5">
        お問い合わせフォームへ
      </Link>
    </section>
  );
}

export default function CorporatePage() {
  return (
    <div className="hp hp-wrap hp-main">
      <FvSection />
      <ProblemSection />
      <FunctionsSection />
      <GoalSection />
      <MeasureSection />
      <FlowSection />
      <FeaturesSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
