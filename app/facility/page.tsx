import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '介護施設向け 連絡と記録のシステム',
  description:
    '特別養護老人ホーム・介護老人保健施設向け。今の運用を1日分測定し、その結果に合わせて必要な機能だけをご提案します。測定とご報告は無料です。',
};

function FvSection() {
  return (
    <section data-section="fv" className="x-section-7">
      <div className="x-div-2">
        <p className="x-p-10">特別養護老人ホーム・介護老人保健施設向け</p>
        <h1 className="x-h1-1">
          施設の運用に合わせて作る
          <br />
          連絡と記録のシステム
        </h1>
        <p className="x-p-1">
          記録の書き方や連絡の方法は、施設ごとに違います。まず今の運用を1日分測定し、その結果に合わせて必要な機能だけをご提案します。
        </p>
        <ul className="x-ul-2">
          <li className="x-li-6">
            <span className="x-span-22">事前の測定は無料</span>
            <span className="x-span-23">1フロア・1日分を測ります</span>
          </li>
          <li className="x-li-6">
            <span className="x-span-22">今の介護ソフトはそのまま</span>
            <span className="x-span-23">請求・LIFEの提出も変わりません</span>
          </li>
          <li className="x-li-6">
            <span className="x-span-22">必要な機能だけを構築</span>
            <span className="x-span-23">測定結果に合わせてご提案します</span>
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
            <span className="x-span-5">連絡ボード</span>
            <span>2階フロア</span>
          </p>
          <ul className="x-ul-2">
            <li
              className="an m0"
              style={{
                background: 'var(--c-white)',
                borderRadius: 'var(--r-in)',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              <div className="x-div-10">
                <span className="x-bold">201号室 A様　入院</span>
                <span className="x-span-6">
                  <span
                    className="an unread"
                    style={{
                      gridArea: '1 / 1',
                      opacity: '0',
                      background: 'var(--c-ochre)',
                      color: 'var(--c-ink)',
                      fontWeight: '700',
                      padding: '1px 10px',
                      borderRadius: 'var(--r-in)',
                    }}
                  >
                    未読
                  </span>
                  <span className="an read" style={{ gridArea: '1 / 1', color: 'var(--c-ink-3)', textAlign: 'right' }}>
                    既読 4人
                  </span>
                </span>
              </div>
              <p className="x-p-6">土曜の午後に入院されました。月曜の入浴は中止です。</p>
            </li>
            <li
              className="an m1"
              style={{
                background: 'var(--c-white)',
                borderRadius: 'var(--r-in)',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              <div className="x-div-10">
                <span className="x-bold">205号室 B様　状態の変化</span>
                <span className="x-tag-ochre">未読</span>
              </div>
              <p className="x-p-6">夕食を半分残されました。明朝の様子を見てください。</p>
            </li>
            <li
              className="an m2"
              style={{
                background: 'var(--c-white)',
                borderRadius: 'var(--r-in)',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              <div className="x-div-10">
                <span className="x-bold">全フロア　一斉お知らせ</span>
                <span className="x-sub">確認 12人</span>
              </div>
              <p className="x-p-6">2階で感染対策を始めます。面会は詰所にご連絡ください。</p>
            </li>
          </ul>
        </div>
        <p className="x-caption">画面イメージ（内容は架空です）</p>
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
          <span>看護と介護の連絡が電話だけで、あとに残らない</span>
        </li>
        <li className="x-li-7">
          <span aria-hidden="true" className="x-span-24" />
          <span>記録が後回しになり、書きもれが出る</span>
        </li>
        <li className="x-li-7">
          <span aria-hidden="true" className="x-span-24" />
          <span>感染発生時のお知らせが、全員に届いたか分からない</span>
        </li>
      </ul>
    </section>
  );
}

function FunctionsSection() {
  return (
    <section data-section="functions" className="x-card">
      <h2 className="x-h2">機能の例</h2>
      <p className="x-p-11">
        介護老人保健施設の見学をもとに設計した機能です。どれを入れるかは、測定結果を見てご提案します。
      </p>
      <ul className="x-ul-5">
        <li className="x-li-8">
          <div aria-hidden="true" className="x-div-19">
            <div className="x-div-20">
              <span className="x-bold">201号室 A様　入院</span>
              <span className="x-tag-ochre">未読 2人</span>
            </div>
            <div className="x-div-20">
              <span>看護から介護へ</span>
              <span className="x-sub">既読 4人</span>
            </div>
          </div>
          <h3 className="x-h3-4">連絡ボード</h3>
          <p className="x-p-12">入居者さまごとの連絡が、相手の部門の画面に未読で残ります。誰が読んだかも分かります。</p>
        </li>
        <li className="x-li-8">
          <div aria-hidden="true" className="x-div-19">
            <p className="x-p-13">
              <span className="x-bold">昼食　203号室 C様</span>
              <span className="x-tag-ochre">未記録 3人</span>
            </p>
            <div className="x-div-21">
              <span className="x-span-25">全量</span>
              <span className="x-span-26">半分</span>
              <span className="x-span-25">少量</span>
              <span className="x-span-25">なし</span>
            </div>
          </div>
          <h3 className="x-h3-4">記録のタップ入力</h3>
          <p className="x-p-12">スマホやタブレットから1〜2回のタップで記録できます。未記録の方は一覧で確認できます。</p>
        </li>
        <li className="x-li-8">
          <div aria-hidden="true" className="x-div-19">
            <p className="x-p-14">2階で感染対策を始めます</p>
            <div className="x-div-11">
              <div className="x-div-22">
                <div className="x-div-23" />
              </div>
              <span>確認 12人／18人</span>
            </div>
          </div>
          <h3 className="x-h3-4">一斉お知らせ</h3>
          <p className="x-p-12">感染発生時などのお知らせを詰所のパソコンに常時表示します。確認した人が分かります。</p>
        </li>
      </ul>
    </section>
  );
}

function MeasureSection() {
  return (
    <section data-section="measure" className="x-section-8">
      <div className="x-div-24">
        <h2 className="x-h2">無料測定で数える4つの数</h2>
        <p>1フロア・1日分を、用紙に正の字で付けていただきます。入居者さまのお名前や記録の中身は記入不要です。</p>
        <ul className="x-ul-6">
          <li className="x-li-9">
            <span aria-hidden="true" className="x-span-27" />
            <span>看護と介護の間の電話の回数</span>
          </li>
          <li className="x-li-9">
            <span aria-hidden="true" className="x-span-27" />
            <span>行き違いの件数</span>
          </li>
          <li className="x-li-9">
            <span aria-hidden="true" className="x-span-27" />
            <span>記録もれの件数</span>
          </li>
          <li className="x-li-9">
            <span aria-hidden="true" className="x-span-27" />
            <span>記録にかかる時間</span>
          </li>
        </ul>
      </div>
      <div className="x-div-9">
        <div className="x-panel">
          <p className="x-p-5">
            <span className="x-span-5">測定の用紙</span>
            <span>2階フロア・1日分</span>
          </p>
          <ul className="x-ul-2">
            <li className="x-li-3">
              <span className="x-span-8">看護と介護の間の電話の回数</span>
              <span
                className="an t0"
                style={{ fontSize: '20px', lineHeight: '1.4', letterSpacing: '0.12em', color: 'var(--c-navy)' }}
              >
                正正正丁
              </span>
            </li>
            <li className="x-li-3">
              <span className="x-span-8">行き違いの件数</span>
              <span
                className="an t1"
                style={{ fontSize: '20px', lineHeight: '1.4', letterSpacing: '0.12em', color: 'var(--c-navy)' }}
              >
                正一
              </span>
            </li>
            <li className="x-li-3">
              <span className="x-span-8">記録もれの件数</span>
              <span
                className="an t2"
                style={{ fontSize: '20px', lineHeight: '1.4', letterSpacing: '0.12em', color: 'var(--c-navy)' }}
              >
                正丁
              </span>
            </li>
            <li className="x-li-3">
              <span className="x-span-8">記録にかかる時間</span>
              <span
                className="an t3"
                style={{ fontSize: '20px', lineHeight: '1.4', letterSpacing: '0.12em', color: 'var(--c-navy)' }}
              >
                <span className="x-span-9">1時間40分</span>
              </span>
            </li>
          </ul>
        </div>
        <p className="x-caption">用紙のイメージ（内容は架空です）</p>
      </div>
    </section>
  );
}

function FlowSection() {
  return (
    <section data-section="flow" className="x-card">
      <h2 className="x-h2">導入の流れ</h2>
      <ol className="x-ol-2">
        <li className="x-li-10">
          <div
            className="an l0"
            style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">無料測定</span>
            <span className="x-span-29">1日</span>
          </div>
          <p className="x-p-15">1フロアで4つの数を用紙に記入していただきます。</p>
        </li>
        <li className="x-li-10">
          <div
            className="an l1"
            style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">報告</span>
            <span className="x-span-29">Zoom 30分</span>
          </div>
          <p className="x-p-15">測定結果と、施設に合わせたご提案をお伝えします。ここまで無料です。</p>
        </li>
        <li className="x-li-10">
          <div
            className="an l2"
            style={{ background: 'var(--c-green)', color: 'var(--c-white)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">1フロアで試行</span>
            <span className="x-span-29">1か月</span>
          </div>
          <p className="x-p-15">今の記録用紙に合わせて画面を作り、導入前後で同じ4つの数を比べます。</p>
        </li>
        <li className="x-li-10">
          <div
            className="an l3"
            style={{ background: 'var(--c-grey-2)', color: 'var(--c-white)', padding: '10px 14px', lineHeight: '1.45' }}
          >
            <span className="x-span-28">全フロアへ展開</span>
            <span className="x-span-29">試行のあと</span>
          </div>
          <p className="x-p-15">展開するかどうかは、試行の結果を見て施設でご判断ください。</p>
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
        <li className="x-li-4">
          <span aria-hidden="true" className="x-span-15" />
          結果を見てから決める部分
        </li>
      </ul>
      <p className="x-p-16">進めるかどうかは、ご報告のあとでお決めください。お断りいただいても費用はかかりません。</p>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section data-section="features" className="x-section-3">
      <h2 className="x-h2">特長</h2>
      <ul className="x-ul-8">
        <li className="x-li-11">
          <h3 className="x-h3-5">現場を見てから提案</h3>
          <p className="x-p-17">今の記録用紙や連絡の方法を確認し、施設の運用に合わせて画面と機能を決めます。</p>
        </li>
        <li className="x-li-11">
          <h3 className="x-h3-5">インターネット非接続</h3>
          <p className="x-p-17">
            サーバーは施設内に置き、インターネットにつなぎません。外部からの遠隔接続も行いません。
          </p>
        </li>
        <li className="x-li-11">
          <h3 className="x-h3-5">今の介護ソフトはそのまま</h3>
          <p className="x-p-17">
            介護記録・請求・LIFEの提出は、今お使いのソフトで続けられます。電子カルテではありません。
          </p>
        </li>
        <li className="x-li-11">
          <h3 className="x-h3-5">タップ中心の画面と対面講習</h3>
          <p className="x-p-17">1画面に1つの仕事だけを表示します。導入時と1か月後の2回、対面で講習します。</p>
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
        <summary className="x-summary-1">サーバーが止まったら業務はどうなりますか</summary>
        <p className="x-p-18">紙と電話に戻せば業務は続けられます。戻し方の手順書をお渡しします。</p>
      </details>
      <details className="x-details-1">
        <summary className="x-summary-1">個人への依頼で続けられなくなった場合はどうなりますか</summary>
        <p className="x-p-18">
          設計書・プログラム・設定をすべて施設にお渡しします。他の業者が引き継いで保守できる形で納品します。
        </p>
      </details>
      <details className="x-details-1">
        <summary className="x-summary-1">入居者の個人情報を開発者が見ることはありますか</summary>
        <p className="x-p-18">ありません。設定や保守の作業は施設内で、管理責任者の方の立ち会いのもとで行います。</p>
      </details>
      <details className="x-details-1">
        <summary className="x-summary-1">費用はいくらですか</summary>
        <p className="x-p-18">
          無料測定のご報告のあとに、施設の状況に合わせてお見積りします。測定とご報告だけで終えても費用はかかりません。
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

export default function FacilityPage() {
  return (
    <div className="hp hp-wrap hp-main">
      <FvSection />
      <ProblemSection />
      <FunctionsSection />
      <MeasureSection />
      <FlowSection />
      <FeaturesSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
