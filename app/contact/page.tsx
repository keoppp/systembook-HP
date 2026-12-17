import type { Metadata } from 'next';
import InquiryForm from '@/components/site/InquiryForm';

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: '無料測定のお申し込みと、Zoomでのご相談を受け付けています。こちらからお電話はしません。',
};

function FvSection() {
  return (
    <section data-section="fv" className="x-section-13">
      <div className="x-div-39">
        <h1 className="x-h1-1">お問い合わせ</h1>
        <p className="x-p-1">無料測定のお申し込みと、Zoomでのご相談を受け付けています。こちらからお電話はしません。</p>
      </div>
      <p className="x-p-24">
        メールでも受け付けます
        <br />
        <a href="mailto:tasaki@systembook-medical.com" data-cta="mail" className="x-a-7">
          tasaki@systembook-medical.com
        </a>
      </p>
    </section>
  );
}

function BlockSection() {
  return (
    <div className="x-div-40">
      <section id="measure" data-section="form-measure" className="x-section-14">
        <h2 className="x-h2">無料測定のお申し込み</h2>
        <p className="x-p-25">お申し込みのあと、測定の用紙（企業の場合は記録表）をメールでお送りします。</p>
        <InquiryForm form="measure" />
      </section>
      <section id="zoom" data-section="form-zoom" className="x-section-14">
        <h2 className="x-h2">Zoomでのご相談</h2>
        <p className="x-p-25">測定の前にご質問がある場合は、Zoomで30分お話を伺います。費用はかかりません。</p>
        <InquiryForm form="zoom" />
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="hp hp-wrap hp-main">
      <FvSection />
      <BlockSection />
    </div>
  );
}
