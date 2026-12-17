'use client';

import { useEffect, useRef } from 'react';

// トップ冒頭の図。時計は常に回っていて、見る人が針をつまんで動かすこともできる。
// 針が1周（12秒）すると1場面。1周ごとに「介護施設の1日」と「会社の事務の1日」が入れ替わる。
// 配置と動きの値は app/hero.css にある。本の題名・画面・数字は架空の例。
const SCENE_SECONDS = 12;

export default function HeroStage() {
  const panRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pan = panRef.current;
    const clock = clockRef.current;
    if (!pan || !clock) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const total = SCENE_SECONDS * 2;
    let t = reduced.matches ? 10 : 0; // 動きを減らす設定の人には、できあがった場面を止めて見せる
    let dragging = false;
    let last: number | null = null;
    let raf = 0;

    const set = (value: number) => {
      t = ((value % total) + total) % total;
      pan.style.setProperty('--t', t.toFixed(3));
      clock.setAttribute('aria-valuenow', String(Math.round(((t % SCENE_SECONDS) / SCENE_SECONDS) * 100)));
    };

    const tick = (now: number) => {
      if (!dragging && !reduced.matches && last !== null) set(t + Math.min(0.1, (now - last) / 1000));
      last = now;
      raf = requestAnimationFrame(tick);
    };

    // 針を、押した場所の向きへ近いほうの回り方で動かす（30度で1秒ぶん）
    const turn = (e: PointerEvent) => {
      const r = clock.getBoundingClientRect();
      const angle =
        (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
      const hand = 255 + (t % SCENE_SECONDS) * 30;
      const delta = ((((angle - hand) % 360) + 540) % 360) - 180;
      set(t + delta / 30);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      clock.style.cursor = 'grabbing';
      turn(e);
      e.preventDefault();
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) turn(e);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      clock.style.cursor = '';
    };
    const onKey = (e: KeyboardEvent) => {
      const d =
        e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
      if (!d) return;
      set(t + d * 0.5);
      e.preventDefault();
    };
    const onClick = (e: MouseEvent) => {
      const button = (e.target as HTMLElement).closest<HTMLElement>('[data-scene]');
      if (!button) return;
      const n = Number(button.dataset.scene) || 0;
      set(n * SCENE_SECONDS + (reduced.matches ? 10 : 0.01));
    };

    pan.classList.add('js');
    set(t);
    raf = requestAnimationFrame(tick);
    clock.addEventListener('pointerdown', onDown);
    clock.addEventListener('keydown', onKey);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    pan.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      clock.removeEventListener('pointerdown', onDown);
      clock.removeEventListener('keydown', onKey);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      pan.removeEventListener('click', onClick);
      pan.classList.remove('js');
    };
  }, []);

  return (
    <div
      ref={panRef}
      className="hpan"
      style={{
        background: 'var(--c-surface)',
        borderRadius: 'var(--r-in)',
        padding: '14px clamp(12px, 2vw, 20px) 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '4px 24px',
        }}
      >
        <div role="group" aria-label="場面の切り替え" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
          <button
            type="button"
            data-scene="0"
            className="sa htab tabA"
            style={{
              fontFamily: 'var(--f-head)',
              fontSize: '16px',
              fontWeight: '700',
              lineHeight: '1.5',
              backgroundColor: 'var(--c-white)',
            }}
          >
            介護施設の1日
          </button>
          <button
            type="button"
            data-scene="1"
            className="sa htab tabB"
            style={{ fontFamily: 'var(--f-head)', fontSize: '16px', fontWeight: '700', lineHeight: '1.5' }}
          >
            会社の事務の1日
          </button>
        </div>
        <ol
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0 24px',
            fontFamily: 'var(--f-head)',
            fontSize: '16px',
            fontWeight: '700',
            lineHeight: '1.5',
          }}
        >
          <li className="sa hs0">
            <span style={{ color: 'var(--c-navy)', fontSize: '20px', marginRight: '6px' }}>1</span>
            測る
          </li>
          <li className="sa hs1">
            <span style={{ color: 'var(--c-navy)', fontSize: '20px', marginRight: '6px' }}>2</span>
            分ける
          </li>
          <li className="sa hs2">
            <span style={{ color: 'var(--c-navy)', fontSize: '20px', marginRight: '6px' }}>3</span>
            作る
          </li>
        </ol>
      </div>
      <div className="hwrap">
        <div className="hst" aria-hidden="true">
          <div className="hsl" style={{ background: 'var(--c-grey-3)' }} />
          <div className="hmg" style={{ background: 'var(--c-navy)' }} />
          <div className="hmh" style={{ borderStyle: 'solid', borderColor: 'var(--c-navy)', borderLeftWidth: '0' }} />
          <div
            ref={clockRef}
            className="hck"
            role="slider"
            tabIndex={0}
            aria-label="1日の時刻。針を動かすと場面が変わります"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
            style={{ background: 'var(--c-white)', borderRadius: '50%' }}
          >
            <span
              style={{
                position: 'absolute',
                left: '48%',
                top: '6%',
                width: '4%',
                height: '9%',
                background: 'var(--c-grey-1)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '48%',
                top: '85%',
                width: '4%',
                height: '9%',
                background: 'var(--c-grey-1)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '6%',
                top: '48%',
                width: '9%',
                height: '4%',
                background: 'var(--c-grey-1)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '85%',
                top: '48%',
                width: '9%',
                height: '4%',
                background: 'var(--c-grey-1)',
              }}
            />
            <span className="sa ckm" style={{ background: 'var(--c-grey-2)' }} />
            <span className="sa ckh" style={{ background: 'var(--c-navy)' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '-90%',
                  top: '-22%',
                  width: '280%',
                  aspectRatio: '1 / 1',
                  borderRadius: '50%',
                  background: 'var(--c-ochre)',
                }}
              />
            </span>
            <span
              style={{
                position: 'absolute',
                left: '44%',
                top: '44%',
                width: '12%',
                height: '12%',
                borderRadius: '50%',
                background: 'var(--c-navy)',
              }}
            />
          </div>
          <div className="hcap">
            <p
              className="sa hq0"
              style={{
                position: 'absolute',
                left: '0',
                top: '0',
                width: '100%',
                opacity: '0',
                fontFamily: 'var(--f-head)',
                fontWeight: '700',
                lineHeight: '1.5',
                letterSpacing: '0.02em',
              }}
            >
              1日分の作業を並べて測ります
            </p>
            <p
              className="sa hq1"
              style={{
                position: 'absolute',
                left: '0',
                top: '0',
                width: '100%',
                opacity: '0',
                fontFamily: 'var(--f-head)',
                fontWeight: '700',
                lineHeight: '1.5',
                letterSpacing: '0.02em',
              }}
            >
              同じ分け方の作業をまとめます
            </p>
          </div>
          <div className="sa hscn scA">
            <div className="sa hg0" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg1" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg2" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg3" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg4" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hw" style={{ background: 'var(--c-white)' }} />
            <div className="sa hbk hb0" style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)' }}>
              <span
                className="sa hl0"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                請求の入力
              </span>
            </div>
            <div className="sa hbk hb1" style={{ background: 'var(--c-green)', color: 'var(--c-white)' }}>
              <span
                className="sa hl1"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                申し送りの電話
              </span>
            </div>
            <div className="sa hbk hb2" style={{ background: 'var(--c-brick)', color: 'var(--c-white)' }}>
              <span
                className="sa hl2"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                状態の判断
              </span>
            </div>
            <div className="sa hbk hb3" style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)' }}>
              <span
                className="sa hl3"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                LIFEの提出
              </span>
            </div>
            <div className="sa hbk hb4" style={{ background: 'var(--c-green)', color: 'var(--c-white)' }}>
              <span
                className="sa hl4"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                記録の書き写し
              </span>
            </div>
            <div className="sa hbk hb5" style={{ background: 'var(--c-brick)', color: 'var(--c-white)' }}>
              <span
                className="sa hl5"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                ご家族への説明
              </span>
            </div>
            <div
              className="sa hc"
              style={{
                background: 'var(--c-white)',
                borderRadius: '10em',
                padding: '12em 14em',
                display: 'flex',
                flexDirection: 'column',
                gap: '6em',
              }}
            >
              <p
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12em',
                  lineHeight: '1.5',
                }}
              >
                <span style={{ fontFamily: 'var(--f-head)', fontSize: '15em', fontWeight: '700' }}>連絡ボード</span>
                <span
                  style={{
                    fontSize: '12.5em',
                    background: 'var(--c-green)',
                    color: 'var(--c-white)',
                    fontWeight: '700',
                    lineHeight: '1.7',
                    padding: '0 0.8em',
                    borderRadius: '0.8em',
                  }}
                >
                  仕組みにまかせる
                </span>
              </p>
              <div
                style={{
                  position: 'static',
                  background: 'var(--c-surface)',
                  borderRadius: '10em',
                  padding: '8em 10em',
                }}
              >
                <p
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12em',
                    lineHeight: '1.5',
                  }}
                >
                  <span style={{ fontSize: '13em', fontWeight: '700' }}>201号室 A様　入院</span>
                  <span
                    style={{
                      fontSize: '13em',
                      background: 'var(--c-ochre)',
                      color: 'var(--c-ink)',
                      fontWeight: '700',
                      padding: '0.08em 0.77em',
                      borderRadius: '0.77em',
                    }}
                  >
                    未読
                  </span>
                </p>
                <p style={{ fontSize: '13em', lineHeight: '1.5' }}>月曜の入浴は中止です。</p>
              </div>
              <div
                style={{
                  position: 'static',
                  background: 'var(--c-surface)',
                  borderRadius: '10em',
                  padding: '8em 10em',
                }}
              >
                <p
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12em',
                    lineHeight: '1.5',
                  }}
                >
                  <span style={{ fontSize: '13em', fontWeight: '700' }}>205号室 B様　状態の変化</span>
                  <span style={{ fontSize: '13em', color: 'var(--c-ink-3)' }}>既読 4人</span>
                </p>
                <p style={{ fontSize: '13em', lineHeight: '1.5' }}>明朝の様子を見てください。</p>
              </div>
            </div>
          </div>
          <div className="sa hscn scB" style={{ opacity: '0' }}>
            <div className="sa hg0" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg1" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg2" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg3" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hg4" style={{ background: 'var(--c-grey-1)' }} />
            <div className="sa hw" style={{ background: 'var(--c-white)' }} />
            <div className="sa hbk hb0" style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)' }}>
              <span
                className="sa hl0"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                請求書の作成
              </span>
            </div>
            <div className="sa hbk hb1" style={{ background: 'var(--c-green)', color: 'var(--c-white)' }}>
              <span
                className="sa hl1"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                注文の入力
              </span>
            </div>
            <div className="sa hbk hb2" style={{ background: 'var(--c-brick)', color: 'var(--c-white)' }}>
              <span
                className="sa hl2"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                値引きの判断
              </span>
            </div>
            <div className="sa hbk hb3" style={{ background: 'var(--c-ochre)', color: 'var(--c-ink)' }}>
              <span
                className="sa hl3"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                日報の集計
              </span>
            </div>
            <div className="sa hbk hb4" style={{ background: 'var(--c-green)', color: 'var(--c-white)' }}>
              <span
                className="sa hl4"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                案内文の下書き
              </span>
            </div>
            <div className="sa hbk hb5" style={{ background: 'var(--c-brick)', color: 'var(--c-white)' }}>
              <span
                className="sa hl5"
                style={{
                  opacity: '0',
                  fontSize: '13em',
                  writingMode: 'vertical-rl',
                  textOrientation: 'upright',
                  fontWeight: '700',
                  lineHeight: '1',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}
              >
                苦情への対応
              </span>
            </div>
            <div
              className="sa hc"
              style={{
                background: 'var(--c-white)',
                borderRadius: '10em',
                padding: '12em 14em',
                display: 'flex',
                flexDirection: 'column',
                gap: '6em',
              }}
            >
              <p
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12em',
                  lineHeight: '1.5',
                }}
              >
                <span style={{ fontFamily: 'var(--f-head)', fontSize: '15em', fontWeight: '700' }}>注文の自動入力</span>
                <span
                  style={{
                    fontSize: '12.5em',
                    background: 'var(--c-green)',
                    color: 'var(--c-white)',
                    fontWeight: '700',
                    lineHeight: '1.7',
                    padding: '0 0.8em',
                    borderRadius: '0.8em',
                  }}
                >
                  仕組みにまかせる
                </span>
              </p>
              <div
                style={{
                  position: 'static',
                  background: 'var(--c-surface)',
                  borderRadius: '10em',
                  padding: '8em 10em',
                }}
              >
                <p
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12em',
                    lineHeight: '1.5',
                  }}
                >
                  <span style={{ fontSize: '13em', fontWeight: '700' }}>メールの注文を読み取り</span>
                  <span style={{ fontSize: '13em', color: 'var(--c-ink-3)' }}>12件</span>
                </p>
                <p style={{ fontSize: '13em', lineHeight: '1.5' }}>入力まで自動で済んでいます。</p>
              </div>
              <div
                style={{
                  position: 'static',
                  background: 'var(--c-surface)',
                  borderRadius: '10em',
                  padding: '8em 10em',
                }}
              >
                <p
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12em',
                    lineHeight: '1.5',
                  }}
                >
                  <span style={{ fontSize: '13em', fontWeight: '700' }}>担当の方の確認待ち</span>
                  <span
                    style={{
                      fontSize: '13em',
                      background: 'var(--c-ochre)',
                      color: 'var(--c-ink)',
                      fontWeight: '700',
                      padding: '0.08em 0.77em',
                      borderRadius: '0.77em',
                    }}
                  >
                    2件
                  </span>
                </p>
                <p style={{ fontSize: '13em', lineHeight: '1.5' }}>内容を見てから確定します。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ul
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '4px 20px',
          fontSize: '13px',
          lineHeight: '1.6',
          color: 'var(--c-ink-3)',
        }}
      >
        <li style={{ fontWeight: '700', color: 'var(--c-ink)' }}>時計の針は自分で動かすこともできます。</li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span aria-hidden="true" style={{ width: '12px', height: '12px', background: 'var(--c-grey-1)' }} />
          本来の仕事
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span aria-hidden="true" style={{ width: '12px', height: '12px', background: 'var(--c-white)' }} />
          空いた時間
        </li>
        <li>本の題名と図は例です。時間が減ったかどうかは、作ったあとに同じ測り方で確かめます。</li>
      </ul>
    </div>
  );
}
