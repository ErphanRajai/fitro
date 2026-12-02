"use client";

import { ArrowLeft, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { liveAccount } from "../site";

const tiers = [
  { months: 1, min: 100, max: 300, surcharge: 0 },
  { months: 2, min: 310, max: 600, surcharge: 3 },
  { months: 3, min: 610, max: 900, surcharge: 6 },
  { months: 4, min: 910, max: 1200, surcharge: 9 },
  { months: 5, min: 1210, max: 1500, surcharge: 15 },
  { months: 6, min: 1510, max: 1800, surcharge: 20 },
];
const pointStep = 10;
const pointPrice = 10000;
const fa = (value: number) => value.toLocaleString("fa-IR");
const money = (value: number) => `${fa(value)} تومان`;

export function ShopBuilder() {
  const [selection, setSelection] = useState({ tierIndex: 0, points: 300 });
  const [ready, setReady] = useState(false);
  const { points, tierIndex } = selection;
  const tier = tiers[tierIndex];
  const base = points * pointPrice;
  const total = Math.round(base * (100 + tier.surcharge) / 100);

  useEffect(() => setReady(true), []);

  function changeTier(index: number) {
    const { min, max } = tiers[index];
    setSelection(({ points: current }) => ({ tierIndex: index, points: Math.min(max, Math.max(min, current)) }));
  }

  function stepPoints(by: number) {
    setSelection((current) => {
      const { min, max } = tiers[current.tierIndex];
      return { ...current, points: Math.min(max, Math.max(min, current.points + by)) };
    });
  }

  return (
    <form className="shop-builder glass-surface" action={liveAccount} method="post">
      <input type="hidden" name="add-to-cart" value="8562" />
      <input type="hidden" name="quantity" value="1" />
      <div className="shop-builder-fields">
        <fieldset className="shop-duration">
          <legend>مدت اعتبار</legend>
          <div className="shop-tier-list">
            {tiers.map((item, index) => (
              <label key={item.months} className="shop-tier glass-surface">
                <input type="radio" name="fp_custom_months" value={item.months}
                  checked={tierIndex === index} onChange={() => changeTier(index)} />
                <span><strong>{fa(item.months)} ماه</strong>
                  <small>{item.surcharge ? `+${fa(item.surcharge)}٪` : "قیمت پایه"}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="shop-points-control">
          <label htmlFor="shop-custom-points">تعداد امتیاز</label>
          <div className="shop-points-stepper">
            <button type="button" className="shop-step-button glass-surface" aria-label="امتیاز کمتر"
              disabled={points <= tier.min} onClick={() => stepPoints(-pointStep)}><Minus size={19} aria-hidden="true" /></button>
            <output htmlFor="shop-custom-points">{fa(points)}</output>
            <button type="button" className="shop-step-button glass-surface" aria-label="امتیاز بیشتر"
              disabled={points >= tier.max} onClick={() => stepPoints(pointStep)}><Plus size={19} aria-hidden="true" /></button>
          </div>
          <input id="shop-custom-points" name="fp_custom_points" type="range" dir="ltr"
            min={tier.min} max={tier.max} step={pointStep} value={points} aria-valuetext={`${fa(points)} امتیاز`}
            onChange={(event) => setSelection({ tierIndex, points: Number(event.target.value) })} />
          <div className="shop-points-ends" dir="ltr"><span>{fa(tier.min)}</span><span>{fa(tier.max)}</span></div>
        </div>
      </div>
      <div className="shop-summary glass-surface">
        <h3>خلاصه بسته</h3>
        <dl aria-live="polite" aria-atomic="true">
          <div><dt>امتیاز</dt><dd>{fa(points)}</dd></div>
          <div><dt>اعتبار</dt><dd>{fa(tier.months * 30)} روز</dd></div>
          <div><dt>قیمت پایه</dt><dd>{money(base)}</dd></div>
          <div><dt>افزایش بابت مدت ({fa(tier.surcharge)}٪)</dt><dd>{money(total - base)}</dd></div>
          <div className="shop-total"><dt>مبلغ نهایی</dt><dd>{money(total)}</dd></div>
        </dl>
        <button type="submit" className="primary-link" disabled={!ready}>ورود و خرید <ArrowLeft size={18} aria-hidden="true" /></button>
        <noscript><p>برای انتخاب و خرید بسته سفارشی جاوااسکریپت مرورگر را فعال کنید؛ خرید بسته‌های ثابت همچنان در دسترس است.</p></noscript>
        <p>مبلغ نهایی در سبد خرید دوباره محاسبه می‌شود. اعتبار از روز پرداخت شروع می‌شود.</p>
      </div>
    </form>
  );
}
