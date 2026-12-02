import type { Metadata } from "next";
import { ChevronDown, Instagram } from "lucide-react";
import { InformationPage } from "../information-page";

export const metadata: Metadata = { title: "تماس با ما | فیت‌رو" };

const questions = [
  ["برای پیگیری خرید یا رزرو چه اطلاعاتی بنویسم؟", "شماره سفارش یا رزرو و توضیح کوتاهی از مرحله‌ای که نیاز به راهنمایی داری بنویس. رمز یا اطلاعات کارت بانکی لازم نیست."],
  ["برای همکاری باشگاه از کجا شروع کنم؟", "از راه تماس رسمی همین صفحه، نام مجموعه، محدودهٔ فعالیت و راه تماس را برای ما بفرست."],
  ["می‌توانم حضوری به دفتر مراجعه کنم؟", "پیش از مراجعه، شرایط و ساعات اعلام‌شده را بررسی کن و با دفتر هماهنگ کن."],
];

export default function ContactPage() {
  return (
    <InformationPage activePage="contact">
      <section className="information-hero information-split" aria-labelledby="contact-title">
        <div>
          <p className="information-kicker">تماس با فیت‌رو / یک گفت‌وگوی ساده</p>
          <h1 id="contact-title">از تو <em>می‌شنویم.</em><br />کنارت پیش می‌رویم.</h1>
          <p>پرسشی دربارهٔ فیت‌رو داری، برای استفاده از خدمات به راهنمایی نیاز داری یا می‌خواهی با ما همکاری کنی؟ موضوع را انتخاب کن تا از مسیر مناسب با ما در ارتباط باشی.</p>
          <p>فیت‌رو، برند شرکت ره اوران ورزش پویا</p>
        </div>
        <img className="information-hero-art contact-art" src="/images/contact-support.webp"
          srcSet="/images/contact-support-560.webp 560w, /images/contact-support.webp 1000w"
          sizes="(max-width: 680px) 280px, 410px"
          alt="" width={1000} height={1000} fetchPriority="high" />
      </section>

      <section className="information-panel information-prose glass-surface" aria-labelledby="contact-direct">
        <h2 id="contact-direct">مستقیم با ما در ارتباط باش</h2>
        <p>راه مناسب را انتخاب کن؛ زمان پاسخ‌گویی را در همین بخش ببین.</p>
        <div className="information-contact-grid">
          <dl className="information-contact-card"><dt>تلفن پشتیبانی</dt><dd><a href="tel:02191096491"><bdi>02191096491</bdi></a></dd></dl>
          <dl className="information-contact-card"><dt>ساعات پاسخ‌گویی</dt><dd>همه روزه به صورت ۲۴ ساعته پاسخگوی شما عزیزان هستیم</dd></dl>
          <dl className="information-contact-card"><dt>ایمیل ارتباط با فیت‌رو</dt><dd><a href="mailto:hamoooonhossssaini@gmail.com"><bdi>hamoooonhossssaini@gmail.com</bdi></a></dd></dl>
          <a className="icon-button glass-surface" href="https://www.instagram.com/fitro_co?srtk=NzR5cTJ6MDhjYjVs" aria-label="اینستاگرام"><Instagram size={22} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="information-panel information-split glass-surface" aria-labelledby="contact-company">
        <div className="information-prose">
          <p className="information-kicker">ارتباط با شرکت</p>
          <h2 id="contact-company">ره اوران ورزش پویا</h2>
          <p>فیت‌رو نام تجاری ماست؛ اطلاعات دفتر و شرایط مراجعه را در همین بخش ببین.</p>
        </div>
        <div className="information-prose contact-office">
          <h3>آدرس دفتر</h3>
          <address>تهران اتوبان همت غرب بازار بزرگ ایرانمال طبقه <bdi>G1</bdi> واحد <bdi>rb301</bdi> دفتر شماره ۲۱</address>
          <p>تلفن دفتر: <a className="text-link" href="tel:09153786124"><bdi>09153786124</bdi></a></p>
        </div>
      </section>

      <section className="information-split" aria-labelledby="contact-faq">
        <div className="information-prose">
          <p className="information-kicker">پیش از نوشتن پیام</p>
          <h2 id="contact-faq">شاید پاسخ، همین‌جا باشد.</h2>
          <p>چند راهنمای کوتاه برای اینکه از مسیر مناسب شروع کنی.</p>
        </div>
        <div className="information-faq">
          {questions.map(([question, answer]) => (
            <details className="glass-surface" key={question}>
              <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </InformationPage>
  );
}
