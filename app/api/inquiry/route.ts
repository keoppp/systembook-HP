import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// お問い合わせページのフォーム（無料測定のお申し込み／Zoomでのご相談）の送信先。
// 届いた内容を tasaki@systembook-medical.com へメールで送る。保存はしない。
// SMTP_USER / SMTP_PASS（必要なら SMTP_HOST / SMTP_PORT）を環境変数に設定して使う。

const TO = 'tasaki@systembook-medical.com';

// 1行の欄：改行と前後の空白を取り、長さを切る
function line(value: unknown, max = 200) {
  return typeof value === 'string'
    ? value
        .replace(/[\r\n]+/g, ' ')
        .trim()
        .slice(0, max)
    : '';
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 人には見えない欄に入力があれば、自動投稿として受け取ったふりだけする
    if (line(body.website)) return NextResponse.json({ success: true });

    const form = body.form === 'zoom' ? 'zoom' : 'measure';
    const org = line(body.org);
    const email = line(body.email);
    const name = line(body.name);
    const kind = body.kind === 'company' ? '企業' : '介護施設';
    const date1 = line(body.date1);
    const date2 = line(body.date2);
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 4000) : '';

    // 足りない欄を、欄の名前で伝える（値そのものは記録しない）
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const lacking: string[] = [];
    if (!org) lacking.push('施設名・会社名');
    if (form === 'measure' && !name) lacking.push('お名前');
    if (!email) lacking.push('メールアドレス');
    if (form === 'zoom' && !date1) lacking.push('第1希望の日時');
    if (lacking.length) {
      console.warn(`[inquiry] 400 form=${form} 未入力=${lacking.join(',')}`);
      return NextResponse.json({ error: `${lacking.join('、')}を入力してください。` }, { status: 400 });
    }
    if (!emailOk) {
      console.warn(`[inquiry] 400 form=${form} メールアドレスの形が合わない`);
      return NextResponse.json(
        { error: 'メールアドレスの形を確かめてください（例：name@example.com）。' },
        { status: 400 },
      );
    }

    const subject = form === 'measure' ? `[無料測定のお申し込み] ${org}` : `[Zoomでのご相談] ${org}`;
    const lines =
      form === 'measure'
        ? [
            `区分: ${kind}`,
            `施設名・会社名: ${org}`,
            `お名前: ${name}`,
            `メールアドレス: ${email}`,
            '',
            'ご質問:',
            message || '（なし）',
          ]
        : [
            `施設名・会社名: ${org}`,
            `メールアドレス: ${email}`,
            `第1希望の日時: ${date1}`,
            `第2希望の日時: ${date2 || '（なし）'}`,
          ];
    const text = [...lines, '', `送信日時: ${new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })}`].join(
      '\n',
    );

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      // 送信の設定がない環境では、届いたことにしない（申し込みを取りこぼさないため）
      console.error('[inquiry] SMTP_USER / SMTP_PASS が設定されていません。');
      return NextResponse.json({ error: '送信の設定ができていません。' }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"HP お問い合わせ" <${process.env.SMTP_USER}>`,
      to: TO,
      replyTo: email,
      subject,
      text,
    });

    console.log(`[inquiry] sent form=${form}`);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[inquiry] error:', error);
    return NextResponse.json({ error: '送信できませんでした。' }, { status: 500 });
  }
}
