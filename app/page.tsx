import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import HeroStage from '@/components/site/HeroStage';

export const metadata: Metadata = {
  title: { absolute: '現場を測ってから作る業務システムと効率化支援｜田崎 健斗' },
  description:
    '今の業務を1日分測ってから、必要なものだけを作ります。介護施設には連絡と記録のシステムを、企業には事務作業の自動化を社内で進めるための支援を提供しています。',
};

function FvSection() {
  return (
    <section data-section="fv" className="x-section-1">
      <div className="x-div-1">
        <div className="x-div-2">
          <h1 className="x-h1-1">
            現場を測ってから作る
            <br />
            業務システムと効率化支援
          </h1>
          <p className="x-p-1">
            今の業務を1日分測ってから、必要なものだけを作ります。介護施設には連絡と記録のシステムを、企業には事務作業の自動化を社内で進めるための支援を提供しています。
          </p>
          <div className="x-div-3">
            <Link href="/facility" data-cta="fv-facility" className="x-a-1">
              介護施設の方
            </Link>
            <Link href="/corporate" data-cta="fv-corporate" className="x-a-1">
              企業の方
            </Link>
            <p className="x-p-2">
              測定とご報告は無料です。
              <br />
              こちらからお電話はしません。
            </p>
          </div>
        </div>
        <div className="x-div-4">
          <h2 className="x-h2-1">作業の分け方</h2>
          <ul className="x-ul-1">
            <li className="x-li-1">
              <span aria-hidden="true" className="x-span-1" />
              <span>
                <span className="x-bold">今の道具で済む</span>
                <br />
                <span className="x-span-2">今のソフトや道具に、すでにある機能で片づく作業です。</span>
              </span>
            </li>
            <li className="x-li-1">
              <span aria-hidden="true" className="x-span-3" />
              <span>
                <span className="x-bold">仕組みにまかせる</span>
                <br />
                <span className="x-span-2">決まった手順どおりに動く仕組みで片づく作業です。</span>
              </span>
            </li>
            <li className="x-li-1">
              <span aria-hidden="true" className="x-span-4" />
              <span>
                <span className="x-bold">人が見て決める</span>
                <br />
                <span className="x-span-2">人の判断が要る作業です。人の手に残します。</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <HeroStage />
    </section>
  );
}

function ServiceSection() {
  return (
    <section data-section="service" className="x-section-2">
      <h2 className="x-h2">サービス</h2>
      <div className="x-div-5">
        <div className="x-div-6">
          <p className="x-p-3">介護施設向け</p>
          <h3 className="x-h3-1">
            施設の運用に合わせて作る
            <br />
            連絡と記録のシステム
          </h3>
          <p className="x-p-4">
            看護と介護の連絡、日々の記録、感染発生時のお知らせを施設内で残せます。どの機能を入れるかは、測定結果を見てご提案します。
          </p>
          <dl className="x-dl-1">
            <div className="x-div-7">
              <dt className="x-dt-1">対象</dt>
              <dd className="x-dd-1">特別養護老人ホーム・介護老人保健施設</dd>
            </div>
            <div className="x-div-7">
              <dt className="x-dt-1">機能の例</dt>
              <dd className="x-dd-1">連絡ボード、記録のタップ入力、一斉お知らせ</dd>
            </div>
            <div className="x-div-7">
              <dt className="x-dt-1">設置</dt>
              <dd className="x-dd-1">施設内のサーバー（インターネット非接続）</dd>
            </div>
            <div className="x-div-7">
              <dt className="x-dt-1">今のソフト</dt>
              <dd className="x-dd-1">介護記録・請求・LIFEの提出はそのまま</dd>
            </div>
          </dl>
          <div className="x-div-8">
            <Link href="/facility" data-cta="service-facility" className="x-a-2">
              介護施設向けを見る
            </Link>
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
      </div>
      <div className="x-div-5">
        <div className="x-div-6">
          <p className="x-p-3">企業向け</p>
          <h3 className="x-h3-1">
            事務作業の自動化を
            <br />
            社内で進めるための支援
          </h3>
          <p className="x-p-4">
            くり返しの事務作業を1つ選び、社内の担当の方が自分で自動化できるようになるまで支援します。
          </p>
          <dl className="x-dl-1">
            <div className="x-div-7">
              <dt className="x-dt-1">対象</dt>
              <dd className="x-dd-1">業種は問いません</dd>
            </div>
            <div className="x-div-7">
              <dt className="x-dt-1">作業の例</dt>
              <dd className="x-dd-1">入力と転記、集計と報告、文章の作成</dd>
            </div>
            <div className="x-div-7">
              <dt className="x-dt-1">期間</dt>
              <dd className="x-dd-1">3か月</dd>
            </div>
            <div className="x-div-7">
              <dt className="x-dt-1">道具</dt>
              <dd className="x-dd-1">Excelやメールなど今お使いのもの</dd>
            </div>
          </dl>
          <div className="x-div-8">
            <Link href="/corporate" data-cta="service-corporate" className="x-a-2">
              企業向けを見る
            </Link>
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
      </div>
    </section>
  );
}

function MeasureSection() {
  return (
    <section data-section="measure" className="x-section-3">
      <h2 className="x-h2">無料測定で数えるもの</h2>
      <div className="x-div-13">
        <div className="x-div-14">
          <p className="x-p-3">介護施設</p>
          <h3 className="x-h3-2">連絡と記録の4つの数</h3>
          <p className="x-p-4">
            1フロア・1日分を、用紙に正の字で付けていただきます。入居者さまのお名前や記録の中身は記入不要です。
          </p>
          <div>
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
        </div>
        <div className="x-div-14">
          <p className="x-p-3">企業</p>
          <h3 className="x-h3-2">事務作業の回数と時間</h3>
          <p className="x-p-4">
            事務作業を1つ・1日分、記録表に付けていただきます。お客様のお名前や金額は記入不要です。
          </p>
          <div>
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
        </div>
      </div>
    </section>
  );
}

function FlowSection() {
  return (
    <section data-section="flow" className="x-card">
      <h2 className="x-h2">測定から導入までの流れ</h2>
      <div
        className="an lf"
        style={{
          background: 'var(--c-surface)',
          borderRadius: 'var(--r-in)',
          padding: '20px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div className="x-div-15">
          <p className="x-p-7">介護施設</p>
          <ol className="x-ol-1">
            <li
              className="an l0"
              style={{
                flex: '3 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-ochre)',
                color: 'var(--c-ink)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">無料測定</span>
              <span className="x-span-12">1日</span>
            </li>
            <li
              className="an l1"
              style={{
                flex: '3 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-ochre)',
                color: 'var(--c-ink)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">報告</span>
              <span className="x-span-12">Zoom 30分</span>
            </li>
            <li
              className="an l2"
              style={{
                flex: '5 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-green)',
                color: 'var(--c-white)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">1フロアで試行</span>
              <span className="x-span-12">1か月</span>
            </li>
            <li
              className="an l3"
              style={{
                flex: '7 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-grey-2)',
                color: 'var(--c-white)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">全フロアへ展開</span>
              <span className="x-span-12">試行の結果を見て施設でご判断</span>
            </li>
          </ol>
        </div>
        <div className="x-div-15">
          <p className="x-p-7">企業</p>
          <ol className="x-ol-1">
            <li
              className="an l0"
              style={{
                flex: '3 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-ochre)',
                color: 'var(--c-ink)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">無料測定</span>
              <span className="x-span-12">1日</span>
            </li>
            <li
              className="an l1"
              style={{
                flex: '3 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-ochre)',
                color: 'var(--c-ink)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">報告</span>
              <span className="x-span-12">Zoom 30分</span>
            </li>
            <li
              className="an l2"
              style={{
                flex: '4 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-green)',
                color: 'var(--c-white)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">試作</span>
              <span className="x-span-12">1か月目</span>
            </li>
            <li
              className="an l3"
              style={{
                flex: '4 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-green)',
                color: 'var(--c-white)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">作り直し</span>
              <span className="x-span-12">2か月目</span>
            </li>
            <li
              className="an l4"
              style={{
                flex: '4 1 0',
                minWidth: '0',
                boxSizing: 'border-box',
                background: 'var(--c-green)',
                color: 'var(--c-white)',
                padding: '10px 12px',
                lineHeight: '1.45',
              }}
            >
              <span className="x-span-11">文書化</span>
              <span className="x-span-12">3か月目</span>
            </li>
          </ol>
        </div>
        <ul className="x-ul-3">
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
      </div>
      <p className="x-p-2">
        進めるかどうかは、ご報告のあとでお決めください。お断りいただいても費用はかかりません。帯の長さは期間の比ではありません。
      </p>
    </section>
  );
}

function AboutSection() {
  return (
    <section data-section="about" className="x-section-4">
      <Image src="/images/director-portrait.jpg" width={360} height={450} alt="田崎 健斗の写真" className="x-img-1" />
      <div className="x-div-16">
        <p className="x-p-3">開発者</p>
        <h2 className="x-h2-2">
          田崎 健斗
          <span className="x-span-16">神戸大学医学部医学科4年</span>
        </h2>
        <p>
          特別養護老人ホームでの実習で、職員の方が毎日、記録と書類に追われているのを見ました。現場の負担の多くは、仕事そのものではなく、その周りの記録や連絡にあります。その負担を軽くする仕組みを作りたいと考え、個人で開発を始めました。
        </p>
        <h3 className="x-h3-3">これまでの実績</h3>
        <ul className="x-ul-2">
          <li className="x-li-5">
            <span className="x-span-17">2026年11月</span>
            <span className="x-span-18">
              <span className="x-bold">サポート窓口向けの一問一答サイト</span>
              <br />
              <span className="x-span-19">医療機関向けソフトの販売会社</span>
            </span>
            <span className="x-span-20">本番で稼働中</span>
          </li>
          <li className="x-li-5">
            <span className="x-span-17">2026年10月</span>
            <span className="x-span-18">
              <span className="x-bold">見学をもとにした連絡と記録のシステムの設計</span>
              <br />
              <span className="x-span-19">介護老人保健施設</span>
            </span>
            <span className="x-span-21">導入はこれから</span>
          </li>
        </ul>
        <div className="x-p-8">
          <Link href="/about" data-cta="about" className="x-a-3">
            開発者・実績を見る
          </Link>
        </div>
      </div>
    </section>
  );
}

function SecuritySection() {
  return (
    <section data-section="security" className="x-section-5">
      <div className="x-div-17">
        <h2 className="x-h2">情報の取り扱い</h2>
        <p className="x-p-8">
          入居者さまやお客様の情報は、測定ではいただきません。医療情報を扱うシステムの安全管理については、対策と考え方をホワイトペーパーにまとめています。
        </p>
      </div>
      <Link href="/security" data-cta="security" className="x-a-3">
        情報の取り扱いを見る
      </Link>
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

export default function HomePage() {
  return (
    <div className="hp hp-wrap hp-main">
      <FvSection />
      <ServiceSection />
      <MeasureSection />
      <FlowSection />
      <AboutSection />
      <SecuritySection />
      <ContactSection />
    </div>
  );
}
