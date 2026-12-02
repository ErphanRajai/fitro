import type { Metadata } from "next";
import { ArrowDown, ArrowLeft, ChevronDown, CreditCard, Dumbbell, House, UserRound } from "lucide-react";
import { FitroAbout } from "../fitro-about";
import { FitroHeader } from "../fitro-header";
import { accountUrl } from "../site";
import { ShopBuilder } from "./shop-builder";
import "./shop.css";

export const metadata: Metadata = {
  title: "بسته‌های امتیاز | فیت‌رو",
  description: "بسته‌های امتیاز فیت‌رو را از نظر تعداد امتیاز، قیمت و اعتبار مقایسه کن یا بستهٔ خودت را بساز.",
};

const packages = [
  { name: "بسته برنز", points: "۳۵۰", price: "۳٬۵۰۰٬۰۰۰" },
  { name: "بسته میانه", points: "۵۰۰", price: "۵٬۰۰۰٬۰۰۰", featured: true },
  { name: "بسته حرفه‌ای", points: "۶۵۰", price: "۶٬۵۰۰٬۰۰۰" },
];
const faq = [
  ["امتیاز منقضی‌شده برمی‌گردد؟", "پول برنمی‌گردد. ولی اگر تا ۰ روز بعد از انقضا هر بسته‌ای بخری، امتیازهای منقضی‌شده‌ات با تاریخ بسته جدید زنده می‌شوند."],
  ["می‌توانم امتیاز را به دوستم بدهم؟", "بله، فقط امتیاز خریداری‌شده و با همان تاریخ انقضای قبلی. امتیاز هدیه و پاداش دعوت، و بسته‌ای که کمتر از ۳ روز اعتبار دارد، قابل انتقال نیست."],
  ["اگر از خرید پشیمان شوم؟", "تا ۷ روز بعد از خرید، اگر امتیازی خرج نشده باشد، کل مبلغ برمی‌گردد. اگر بخشی خرج شده باشد، فقط امتیازهای باقی‌مانده با نرخ همان خرید برمی‌گردد؛ امتیاز هدیه و افزایش قیمت بابت اعتبار طولانی‌تر برنمی‌گردد."],
  ["چند بسته هم‌زمان می‌توانم داشته باشم؟", "هر تعداد. هر بسته تاریخ خودش را دارد و موجودی کل در کیف پول جمع زده می‌شود."],
];

export default function ShopPage() {
  return (
    <>
      <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
      <FitroHeader activePage="shop" />

      <main id="main" className="shop-page fitro-page-background">
        <p className="frame shop-login-note glass-surface">برای خرید بسته ابتدا <a href={accountUrl("shop")}>وارد حساب فیت‌رو شوید</a>؛ امتیاز به کیف پول همان حساب واریز می‌شود.</p>
        <section className="frame shop-hero" aria-labelledby="shop-title">
          <div className="shop-hero-copy">
            <p className="shop-eyebrow">بسته‌های امتیاز فیت‌رو</p>
            <h1 id="shop-title">یک کیف پول،<br /><em>دنیایی از انتخاب‌های ورزشی</em></h1>
            <p className="shop-intro">با امتیازهای فیت‌رو، باشگاه دلخواهت را انتخاب کن و پس از تأیید ورود در پذیرش، تمرینت را شروع کن.</p>
            <a className="primary-link" href="#packages">دیدن بسته‌ها <ArrowDown size={19} aria-hidden="true" /></a>
            <p className="shop-hero-note">بسته سفارشی تا ۶ ماه؛ اعتبار بسته ثابت در کارت همان بسته</p>
          </div>
          <div className="shop-hero-card">
            <img src="/images/shop-membership-960.webp"
              srcSet="/images/shop-membership-480.webp 480w, /images/shop-membership-960.webp 960w"
              sizes="(max-width: 700px) 90vw, 44vw" alt="کارت عضویت فیت‌رو در بسته‌بندی شفاف"
              width={960} height={960} fetchPriority="high" />
          </div>
        </section>

        <div className="frame shop-content">
          <section id="packages" aria-labelledby="shop-packages">
            <div className="shop-section-heading">
              <h2 id="shop-packages">بسته‌های آماده</h2>
              <p>همه بسته‌ها از روز خرید ۳۰ روز اعتبار دارند. هر امتیاز ۱۰٬۰۰۰ تومان است و تعرفه هر باشگاه از قیمت جلسه خودش حساب می‌شود.</p>
            </div>
            <div className="shop-packages-grid">
              {packages.map(({ name, points, price, featured }) => (
                <article key={name} className="shop-package glass-surface" data-featured={featured}>
                  <div className="shop-package-heading">
                    <h3>{name}</h3>
                    {featured && <span>محبوب‌ترین</span>}
                  </div>
                  <p className="shop-package-points">{points} <span>امتیاز</span></p>
                  <p className="shop-package-price">{price} <span>تومان</span></p>
                  <p className="shop-package-term">اعتبار ۳۰ روز</p>
                  <a href={accountUrl("shop")} className="primary-link" aria-label={`ورود و خرید ${name}`}>
                    ورود و خرید <ArrowLeft size={18} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="shop-builder-title">
            <div className="shop-section-heading">
              <h2 id="shop-builder-title">بسته خودت را بساز</h2>
              <p>از ۱۰۰ تا ۱٬۸۰۰ امتیاز، با اعتبار ۱ تا ۶ ماه. هر مدت بازه امتیاز خودش را دارد.</p>
            </div>
            <ShopBuilder />
          </section>

          <section className="shop-rules glass-surface" aria-labelledby="shop-rules-title">
            <h2 id="shop-rules-title">امتیازها چطور منقضی می‌شوند؟</h2>
            <p>هر خرید یک بسته جدا در کیف پولت می‌سازد با تاریخ انقضای خودش. موقع ورود به باشگاه، اول از بسته‌ای کم می‌شود که زودتر منقضی می‌شود، تا امتیازت هدر نرود.</p>
            <p>۷ روز و ۱ روز قبل از انقضا در سایت یادآوری می‌بینی و ۳ روز قبل پیامک می‌گیری.</p>
            <p>امتیاز هدیه و پاداش دعوت دوستان هم ۳۰ روز اعتبار دارند.</p>
          </section>

          <section aria-labelledby="shop-faq-title">
            <div className="shop-section-heading"><h2 id="shop-faq-title">سؤالات متداول</h2></div>
            <div className="shop-faq">
              {faq.map(([question, answer]) => (
                <details className="glass-surface" key={question}>
                  <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>

      <FitroAbout />
      <nav className="bottom-nav glass-surface" aria-label="دسترسی سریع">
        <a href="/"><House size={23} aria-hidden="true" />خانه</a>
        <a href="/gyms"><Dumbbell size={23} aria-hidden="true" />باشگاه‌ها</a>
        <a href="/shop" aria-current="page"><CreditCard size={23} aria-hidden="true" />بسته‌ها</a>
        <a href={accountUrl("shop")}><UserRound size={23} aria-hidden="true" />ورود</a>
      </nav>
    </>
  );
}
