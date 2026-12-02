import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Suspense } from "react";
import { InformationPage } from "../information-page";
import { shop } from "../site";
import { Basket, FilledBasket } from "./basket";
import "../commerce.css";

export const metadata: Metadata = {
  title: "سبد خرید | فیت‌رو",
  description: "سبد خرید بسته‌های امتیاز فیت‌رو را بررسی کن و خریدت را ادامه بده.",
};

export default function BasketPage() {
  return (
    <InformationPage activePage="cart">
      <section className="commerce-basket" aria-labelledby="basket-title">
        <header className="commerce-basket-heading">
          <Link href={shop} prefetch={false} className="commerce-return"><ArrowRight size={17} aria-hidden="true" /> بازگشت به بسته‌ها</Link>
          <h1 id="basket-title">سبد خرید</h1>
        </header>
        <Suspense fallback={<FilledBasket />}>
          <Basket />
        </Suspense>
      </section>
    </InformationPage>
  );
}
