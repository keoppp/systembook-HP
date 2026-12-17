import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: '開発者・実績',
  description: '開発者の紹介と、これまでの実績、仕事の進め方です。',
};

function ProfileSection() {
  return (
    <section data-section="profile" className="x-section-10">
      <Image src="/images/director-portrait.jpg" width={360} height={450} alt="田崎 健斗の写真" className="x-img-2" />
      <div className="x-div-30">
        <p className="x-p-3">開発者</p>
        <h1 className="x-h1-2">田崎 健斗</h1>
        <p className="x-p-19">神戸大学医学部医学科4年</p>
        <p>
          特別養護老人ホームでの実習で、職員の方が毎日、記録と書類に追われているのを見ました。現場の負担の多くは、仕事そのものではなく、その周りの記録や連絡にあります。医師になる前の今のうちに、その負担を軽くする仕組みを作りたいと考え、個人で開発を始めました。
        </p>
        <p>
          いまは、介護施設向けの連絡と記録のシステムと、企業向けの事務作業の自動化の支援を、個人でお受けしています。
        </p>
      </div>
    </section>
  );
}

function WorksSection() {
  return (
    <section data-section="works" className="x-section-11">
      <h2 className="x-h2">これまでの実績</h2>
      <ul className="x-ul-9">
        <li className="x-div-5">
          <div className="x-div-31">
            <p className="x-p-20">
              <span className="x-span-38">2026年11月</span>
              <span className="x-span-20">本番で稼働中</span>
            </p>
            <h3 className="x-h3-1">サポート窓口向けの一問一答サイト</h3>
            <p className="x-p-21">医療機関向けソフトの販売会社</p>
            <p className="x-p-4">
              サポート窓口の方が、問い合わせへの答えを一問一答で調べられるサイトです。2026年11月から本番で使われています。
            </p>
          </div>
          <div className="x-div-9">
            <div className="x-panel">
              <p className="x-p-5">
                <span className="x-span-5">一問一答サイト</span>
                <span>サポート窓口用</span>
              </p>
              <ul className="x-ul-2">
                <li className="x-li-14">印刷　できない</li>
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
                    <span className="x-bold">印刷ができないとき</span>
                    <span className="x-sub">手順 3つ</span>
                  </div>
                  <p className="x-p-6">プリンターの設定を確認する手順を表示します。</p>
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
                    <span className="x-bold">用紙の向きが変わるとき</span>
                    <span className="x-sub">手順 2つ</span>
                  </div>
                  <p className="x-p-6">用紙設定を直す手順を表示します。</p>
                </li>
              </ul>
            </div>
            <p className="x-caption">画面イメージ（内容は架空です）</p>
          </div>
        </li>
        <li className="x-div-5">
          <div className="x-div-31">
            <p className="x-p-20">
              <span className="x-span-38">2026年10月</span>
              <span className="x-span-39">導入はこれから</span>
            </p>
            <h3 className="x-h3-1">連絡と記録のシステムの設計</h3>
            <p className="x-p-21">介護老人保健施設</p>
            <p className="x-p-4">
              施設を見学し、伺った困りごとをもとに、連絡ボード・記録のタップ入力・一斉お知らせを設計しました。介護施設への導入はこれからです。
            </p>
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
                      <span
                        className="an read"
                        style={{ gridArea: '1 / 1', color: 'var(--c-ink-3)', textAlign: 'right' }}
                      >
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
        </li>
      </ul>
    </section>
  );
}

function WaySection() {
  return (
    <section data-section="way" className="x-card">
      <h2 className="x-h2">仕事の進め方</h2>
      <ol className="x-ul-4">
        <li className="x-li-15">
          <span className="x-span-40">1</span>
          <h3 className="x-h3-6">測ってから提案</h3>
          <p className="x-p-22">
            今の業務を1日分測り、その結果に合わせてご提案します。決まった製品を先に売ることはしません。
          </p>
        </li>
        <li className="x-li-15">
          <span className="x-span-40">2</span>
          <h3 className="x-h3-6">小さく試してから拡大</h3>
          <p className="x-p-22">施設は1フロアでの試行から、企業は業務1つの自動化から始めます。</p>
        </li>
        <li className="x-li-15">
          <span className="x-span-40">3</span>
          <h3 className="x-h3-6">引き継げる形で納品</h3>
          <p className="x-p-22">設計書・プログラム・設定をお渡しします。他の方が引き継いで保守できます。</p>
        </li>
      </ol>
    </section>
  );
}

function NotsSection() {
  return (
    <section data-section="nots" className="x-card">
      <h2 className="x-h2">やらないこと</h2>
      <ul className="x-ul-4">
        <li className="x-li-16">
          <span aria-hidden="true" className="x-span-24" />
          <span>こちらから電話をかけること</span>
        </li>
        <li className="x-li-16">
          <span aria-hidden="true" className="x-span-24" />
          <span>AIや高額な機器を先に売ること</span>
        </li>
        <li className="x-li-16">
          <span aria-hidden="true" className="x-span-24" />
          <span>今お使いのソフトを入れ替えること</span>
        </li>
        <li className="x-li-16">
          <span aria-hidden="true" className="x-span-24" />
          <span>お預かりした情報を見本や資料に使うこと</span>
        </li>
      </ul>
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

export default function AboutPage() {
  return (
    <div className="hp hp-wrap hp-main">
      <ProfileSection />
      <WorksSection />
      <WaySection />
      <NotsSection />
      <ContactSection />
    </div>
  );
}
