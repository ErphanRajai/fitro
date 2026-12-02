"use client";

import { ArrowLeft, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { shop } from "../site";

const samplePackage = {
  name: "بسته برنز",
  points: "۳۵۰ امتیاز",
  duration: "اعتبار ۳۰ روز",
  price: "۳٬۵۰۰٬۰۰۰ تومان",
};

export function Basket() {
  const params = useSearchParams();
  if (params.get("state") !== "empty") return <FilledBasket />;

  return (
    <div className="commerce-panel commerce-basket-status">
      <span className="commerce-status-icon"><ShoppingBasket size={27} aria-hidden="true" /></span>
      <div className="commerce-status-copy">
        <h2>سبد خریدت خالیه</h2>
        <p>بستهٔ امتیاز دلخواهت رو انتخاب کن تا خریدت رو شروع کنی.</p>
      </div>
      <Link href={shop} prefetch={false} className="primary-link commerce-primary">دیدن بسته‌های امتیاز <ArrowLeft size={19} aria-hidden="true" /></Link>
    </div>
  );
}

export function FilledBasket() {
  return (
    <div className="commerce-basket-grid">
      <section className="commerce-panel commerce-cart-lines" aria-labelledby="basket-items">
        <h2 id="basket-items">اقلام سبد</h2>
        <ul>
          <li>
            <div className="commerce-cart-product">
              <span className="commerce-cart-thumb" aria-hidden="true" />
              <div>
                <h3>{samplePackage.name}</h3>
                <p>{samplePackage.points} · {samplePackage.duration}</p>
                <p>تعداد ۱</p>
              </div>
            </div>
            <bdi>{samplePackage.price}</bdi>
          </li>
        </ul>
      </section>
      <section className="commerce-panel commerce-cart-summary" aria-labelledby="basket-summary">
        <h2 id="basket-summary">خلاصهٔ سفارش</h2>
        <dl>
          <div><dt>جمع اقلام</dt><dd><bdi>{samplePackage.price}</bdi></dd></div>
          <div><dt>مبلغ قابل پرداخت</dt><dd><bdi>{samplePackage.price}</bdi></dd></div>
        </dl>
        <button type="button" className="primary-link commerce-primary">ادامهٔ خرید و پرداخت <ArrowLeft size={19} aria-hidden="true" /></button>
        <p className="commerce-cart-note">اقلام و مبالغ برای نمایش طرح‌اند.</p>
      </section>
    </div>
  );
}
