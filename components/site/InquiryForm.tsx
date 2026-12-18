'use client';

import Link from 'next/link';
import { useState, type FormEvent, type ReactNode } from 'react';

// お問い合わせページの2つのフォーム（無料測定のお申し込み／Zoomでのご相談）。
// 送信先は app/api/inquiry/route.ts。
type State = 'idle' | 'sending' | 'done' | 'invalid' | 'error';

export default function InquiryForm({ form }: { form: 'measure' | 'zoom' }) {
  const [state, setState] = useState<State>('idle');
  const [note, setNote] = useState(''); // 入力の直しをお願いするときの文（送信先から返る）

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = Object.fromEntries(new FormData(el).entries());
    setState('sending');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, form }),
      });
      if (res.status === 400) {
        const body = await res.json().catch(() => null);
        setNote(typeof body?.error === 'string' ? body.error : '入力内容を確かめてください。');
        setState('invalid');
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      el.reset();
      setState('done');
    } catch {
      setState('error');
    }
  }

  const extra: ReactNode = (
    <>
      {/* 自動投稿よけ。人には見えない欄 */}
      <label className="hp-hide" aria-hidden="true">
        この欄は空のままにしてください
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="hp-status">
        入力いただいた内容は、お返事のためにだけ使います。<Link href="/privacy">プライバシーポリシー</Link>
      </p>
      <p className="hp-status" role="status" aria-live="polite">
        {state === 'sending' && '送信しています。'}
        {state === 'done' && '送信しました。メールでお返事します。'}
        {state === 'invalid' && note}
        {state === 'error' && (
          <>
            送信できませんでした。お手数ですが{' '}
            <a href="mailto:tasaki@systembook-medical.com">tasaki@systembook-medical.com</a> へメールでご連絡ください。
          </>
        )}
      </p>
    </>
  );

  if (form === 'measure') {
    return (
      <form data-form="measure" onSubmit={onSubmit} className="x-form-1">
        <fieldset className="x-fieldset-1">
          <legend className="x-legend-1">ご利用の区分</legend>
          <label className="x-label-1">
            <input type="radio" name="kind" value="facility" defaultChecked className="x-input-1" />
            介護施設
          </label>
          <label className="x-label-1">
            <input type="radio" name="kind" value="company" className="x-input-1" />
            企業
          </label>
        </fieldset>
        <label className="x-label-2">
          施設名・会社名
          <input type="text" name="org" required autoComplete="organization" className="x-input-2" />
        </label>
        <label className="x-label-2">
          お名前
          <input type="text" name="name" required autoComplete="name" className="x-input-2" />
        </label>
        <label className="x-label-2">
          メールアドレス
          <input type="email" name="email" required autoComplete="email" className="x-input-2" />
        </label>
        <label className="x-label-2">
          ご質問（任意）
          <textarea name="message" rows={3} className="x-textarea-1" />
        </label>
        {extra}
        <div>
          <button type="submit" disabled={state === 'sending'} data-cta="measure" className="x-button-1">
            無料測定を申し込む
          </button>
        </div>
      </form>
    );
  }
  return (
    <form data-form="zoom" onSubmit={onSubmit} className="x-form-1">
      <label className="x-label-2">
        施設名・会社名
        <input type="text" name="org" required autoComplete="organization" className="x-input-2" />
      </label>
      <label className="x-label-2">
        メールアドレス
        <input type="email" name="email" required autoComplete="email" className="x-input-2" />
      </label>
      <label className="x-label-2">
        第1希望の日時
        <input type="text" name="date1" required className="x-input-2" />
      </label>
      <label className="x-label-2">
        第2希望の日時（任意）
        <input type="text" name="date2" className="x-input-2" />
      </label>
      {extra}
      <div>
        <button type="submit" disabled={state === 'sending'} data-cta="zoom" className="x-button-1">
          Zoomでの相談を申し込む
        </button>
      </div>
    </form>
  );
}
