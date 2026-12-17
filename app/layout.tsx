import type { Metadata } from 'next';
// 書体はパッケージから読み込む（閲覧時に外部の書体サーバーへ接続しない）
import '@fontsource/biz-udpgothic/400.css';
import '@fontsource/biz-udpgothic/700.css';
import '@fontsource/zen-kaku-gothic-new/500.css';
import '@fontsource/zen-kaku-gothic-new/700.css';
import './globals.css';
import './site.css';
import './hero.css';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';

export const metadata: Metadata = {
  metadataBase: new URL('https://ai.systembook-medical.com'),
  title: {
    default: '現場を測ってから作る業務システムと効率化支援｜田崎 健斗',
    template: '%s｜田崎 健斗',
  },
  description:
    '今の業務を1日分測ってから、必要なものだけを作ります。介護施設には連絡と記録のシステムを、企業には事務作業の自動化を社内で進めるための支援を提供しています。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
