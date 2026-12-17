import Link from 'next/link';

// 全ページ共通のヘッダー
export default function SiteHeader() {
  return (
    <div className="hp hp-wrap">
      <header className="x-header-1">
        <Link href="/" className="x-a-8">
          田崎 健斗
          <span className="x-span-44">神戸大学医学部医学科4年</span>
        </Link>
        <nav aria-label="メインメニュー" className="x-nav-1">
          <Link href="/facility" className="x-a-9">
            介護施設向け
          </Link>
          <Link href="/corporate" className="x-a-9">
            企業向け
          </Link>
          <Link href="/about" className="x-a-9">
            開発者・実績
          </Link>
          <Link href="/security" className="x-a-9">
            情報の取り扱い
          </Link>
          <Link href="/contact" className="x-a-10">
            お問い合わせ
          </Link>
        </nav>
      </header>
    </div>
  );
}
