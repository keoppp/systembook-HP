import Link from 'next/link';

// 全ページ共通のフッター（運営者・所在地・連絡先）
export default function SiteFooter() {
  return (
    <div className="hp hp-wrap hp-bottom">
      <footer className="x-footer-1">
        <div>
          <p className="x-p-26">田崎 健斗</p>
          <p className="x-p-8">神戸大学医学部医学科4年</p>
          <p>所在地　兵庫県神戸市兵庫区福原町30-16-1-706</p>
          <p>連絡先　tasaki@systembook-medical.com</p>
        </div>
        <nav aria-label="サイト内のページ" className="x-nav-2">
          <ul>
            <li>
              <Link href="/facility" className="x-a-11">
                介護施設向け
              </Link>
            </li>
            <li>
              <Link href="/corporate" className="x-a-11">
                企業向け
              </Link>
            </li>
            <li>
              <Link href="/about" className="x-a-11">
                開発者・実績
              </Link>
            </li>
            <li>
              <Link href="/security" className="x-a-11">
                情報の取り扱い
              </Link>
            </li>
          </ul>
          <ul>
            <li>
              <Link href="/contact" className="x-a-11">
                お問い合わせ
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="x-a-11">
                プライバシーポリシー
              </Link>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  );
}
