import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '情報の取り扱い',
  description: '測定・試行・導入のそれぞれで、お預かりする情報とその扱い方をまとめています。',
};

function FvSection() {
  return (
    <section data-section="fv" className="x-section-12">
      <div className="x-div-32">
        <h1 className="x-h1-1">情報の取り扱い</h1>
        <p className="x-p-1">
          無料測定では、個人が分かる情報をいただきません。システムや支援で情報を扱う場合の決まりを、このページにまとめています。
        </p>
      </div>
      <div className="x-div-17">
        <div aria-hidden="true" className="x-div-33">
          <div className="x-div-34">
            <p className="x-p-23">施設内</p>
            <div className="x-div-35">
              <div className="x-div-36">
                <span className="x-span-11">詰所のパソコン</span>
                <span className="x-span-12">連絡とお知らせ</span>
              </div>
              <div className="x-div-36">
                <span className="x-span-11">スマホ・タブレット</span>
                <span className="x-span-12">記録の入力</span>
              </div>
              <div className="x-div-37">
                <span className="x-span-11">施設内のサーバー</span>
                <span className="x-span-12">データの保存</span>
              </div>
            </div>
          </div>
          <div className="x-div-38">
            <p className="x-p-23">インターネット</p>
            <span className="x-span-41">接続しません</span>
          </div>
        </div>
        <p className="x-caption">介護施設向けシステムの構成のイメージ</p>
      </div>
    </section>
  );
}

function BlockSection() {
  return (
    <section className="x-card">
      <h2 className="x-h2">無料測定でいただかない情報</h2>
      <p className="x-p-11">用紙や記録表に書いていただくのは、回数と時間だけです。</p>
      <ul className="x-ul-4">
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-27" />
          <span>
            <span className="x-span-42">介護施設</span>
            <span className="x-span-43">入居者さまのお名前や記録の中身は記入不要です。</span>
          </span>
        </li>
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-27" />
          <span>
            <span className="x-span-42">企業</span>
            <span className="x-span-43">お客様のお名前や金額など、社外に出せない内容は記入不要です。</span>
          </span>
        </li>
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-27" />
          <span>
            <span className="x-span-42">画面の共有</span>
            <span className="x-span-43">Zoomで施設や会社の画面を映していただく必要はありません。</span>
          </span>
        </li>
      </ul>
    </section>
  );
}

function Block2Section() {
  return (
    <section className="x-card">
      <h2 className="x-h2">介護施設向けシステムでの決まり</h2>
      <ul className="x-ul-4">
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-35" />
          <span>
            <span className="x-span-42">インターネット非接続</span>
            <span className="x-span-43">
              サーバーは施設内に置き、インターネットにつなぎません。外部からの遠隔接続も行いません。
            </span>
          </span>
        </li>
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-35" />
          <span>
            <span className="x-span-42">施設内での作業</span>
            <span className="x-span-43">
              設定や保守の作業は施設内で、管理責任者の方の立ち会いのもとで行います。開発者が入居者さまの個人情報を見ることはありません。
            </span>
          </span>
        </li>
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-35" />
          <span>
            <span className="x-span-42">止まったときの手順</span>
            <span className="x-span-43">
              サーバーが止まっても、紙と電話に戻せば業務は続けられます。戻し方の手順書をお渡しします。
            </span>
          </span>
        </li>
      </ul>
    </section>
  );
}

function Block3Section() {
  return (
    <section className="x-card">
      <h2 className="x-h2">企業向けの支援での決まり</h2>
      <ul className="x-ul-4">
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-35" />
          <span>
            <span className="x-span-42">AIに入れる情報</span>
            <span className="x-span-43">
              社外に出せない情報をAIに入れる前提にしません。何を入れてよいかの決まりを先に作ります。
            </span>
          </span>
        </li>
        <li className="x-li-17">
          <span aria-hidden="true" className="x-span-35" />
          <span>
            <span className="x-span-42">決まりごとの文書</span>
            <span className="x-span-43">使ってよい道具、入れてはいけない情報、確かめ方を文書にしてお渡しします。</span>
          </span>
        </li>
      </ul>
    </section>
  );
}

function WhitepaperSection() {
  return (
    <section data-section="whitepaper" className="x-section-5">
      <div className="x-div-17">
        <h2 className="x-h2">ホワイトペーパー</h2>
        <p className="x-p-8">
          医療情報を扱うシステムの安全管理について、対策と考え方をまとめた資料です。個人情報の扱いは、プライバシーポリシーにまとめています。
        </p>
      </div>
      <div className="x-ul-4">
        <Link href="/whitepaper" data-cta="whitepaper" className="x-a-2">
          ホワイトペーパーを見る
        </Link>
        <Link href="/privacy" data-cta="privacy" className="x-a-3">
          プライバシーポリシー
        </Link>
      </div>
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

export default function SecurityPage() {
  return (
    <div className="hp hp-wrap hp-main">
      <FvSection />
      <BlockSection />
      <Block2Section />
      <Block3Section />
      <WhitepaperSection />
      <ContactSection />
    </div>
  );
}
