import type { Metadata } from "next";
import { ArrowDown, ArrowLeft, Eye, Handshake, Layers, MapPin, MessagesSquare, Route, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { InformationPage } from "../information-page";
import { liveAccount } from "../site";

export const metadata: Metadata = { title: "درباره ما | فیت‌رو" };

const experience = [
  { Icon: Search, index: "01 / DISCOVER", title: "با شناخت انتخاب کن", copy: "امکانات، موقعیت و شرایط باشگاه را ببین و گزینه‌ای را انتخاب کن که به نیاز تو نزدیک‌تر است." },
  { Icon: Route, index: "02 / EXPLORE", title: "جای تجربه‌های تازه", copy: "رشته‌ها و باشگاه‌های مختلف را بشناس؛ انتخاب ورزش می‌تواند با علاقه و برنامهٔ زندگی تو هماهنگ باشد." },
  { Icon: Layers, index: "03 / CONNECT", title: "یک مسیر پیوسته", copy: "هدف ما کنار هم آوردن انتخاب، خرید، رزرو و پیگیری فعالیت‌هاست؛ در تجربه‌ای روشن و یکپارچه." },
];

const commitments = [
  { Icon: Eye, title: "شفافیت در انتخاب", copy: "توضیح روشن خدمات، هزینه‌ها و شرایط استفاده، پیش از تصمیم‌گیری." },
  { Icon: ShieldCheck, title: "احترام به حریم خصوصی", copy: "توجه به حفظ اطلاعات شخصی و شفافیت دربارهٔ نحوهٔ استفاده از آن‌ها." },
  { Icon: Handshake, title: "توجه به هر دو سوی تجربه", copy: "ساختن رابطه‌ای بهتر میان ورزشکار و باشگاه، با انتظارات مشخص." },
  { Icon: MessagesSquare, title: "بهتر شدن با بازخورد تو", copy: "شنیدن تجربه‌های واقعی و استفاده از آن‌ها برای اصلاح مسیر." },
];

export default function AboutPage() {
  return (
    <InformationPage activePage="about">
      <section className="information-hero information-split" aria-labelledby="about-title">
        <div>
          <p className="information-kicker">دربارهٔ فیت‌رو / فراتر از یک باشگاه</p>
          <h1 id="about-title">ورزش، نزدیک‌تر<br />به <em>زندگی تو.</em></h1>
          <p>فیت‌رو راهی برای پیدا کردن باشگاه و تجربه‌های ورزشی در ایران است؛ برای اینکه جای مناسب تمرینت را پیدا کنی و ورزش، راحت‌تر در زندگی‌ات جا بگیرد.</p>
          <div className="information-actions">
            <Link className="primary-link" href="/gyms?gx_city&gx_status=active&gx_q&gx_view=grid" prefetch={false}>باشگاهت را پیدا کن <ArrowLeft size={18} aria-hidden="true" /></Link>
            <a className="text-link" href="#fa-story">داستان ما <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <img className="information-hero-art" src="/images/about-journey.webp"
          srcSet="/images/about-journey-640.webp 640w, /images/about-journey.webp 1000w"
          sizes="(max-width: 680px) 90vw, (max-width: 1370px) 43vw, 590px"
          alt="" width={1000} height={667} fetchPriority="high" />
      </section>

      <div className="information-identity">
        <div><strong>فیت‌رو؛ برند شرکت ره اوران ورزش پویا</strong><p>برای ساده‌تر شدن انتخاب، شروع و ادامهٔ ورزش</p></div>
        <span className="information-pill glass-surface">نقطهٔ شروع ما: تهران</span>
      </div>

      <section id="fa-story" className="information-split" aria-labelledby="about-story">
        <div><p className="information-kicker">داستان ما</p><h2 id="about-story">شروع ورزش نباید<br />این‌قدر پیچیده باشد.</h2></div>
        <div className="information-prose">
          <p>پیدا کردن جای مناسب برای ورزش، همیشه به‌اندازهٔ خود ورزش ساده نیست. اطلاعات پراکنده، انتخاب‌های نامشخص و برنامه‌های روزمره‌ای که مدام تغییر می‌کنند، می‌توانند شروع را عقب بیندازند.</p>
          <p>ایدهٔ فیت‌رو از همین مسئله شکل گرفت: کنار هم آوردن اطلاعات و انتخاب‌ها، تا تصمیم‌گرفتن روشن‌تر و ادامه‌دادن ورزش، هماهنگ‌تر با زندگی باشد.</p>
          <blockquote>فاصلهٔ «می‌خواهم ورزش کنم»<br />تا «شروع کردم» را کمتر کنیم.</blockquote>
        </div>
      </section>

      <section className="information-panel glass-surface" aria-labelledby="about-experience">
        <div className="information-split information-section-lead">
          <div><p className="information-kicker">نگاه ما به تجربهٔ ورزش</p><h2 id="about-experience">انتخاب بهتر. شروع راحت‌تر.</h2></div>
          <p>ما تجربه‌ای را می‌سازیم که از شناخت باشگاه شروع می‌شود و تا برنامه‌ریزی برای تمرین ادامه پیدا می‌کند.</p>
        </div>
        <div className="information-three">
          {experience.map(({ Icon, index, title, copy }) => (
            <article className="information-rule" key={title}>
              <div className="information-article-meta"><Icon size={22} aria-hidden="true" /><span lang="en" dir="ltr">{index}</span></div>
              <h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="information-split" aria-labelledby="about-tehran">
        <div className="information-prose">
          <p className="information-kicker">چشم‌انداز ایران، شروع از تهران</p>
          <h2 id="about-tehran">از یک شهر شروع می‌کنیم.<br />به مسیر بزرگ‌تری فکر می‌کنیم.</h2>
          <p>فیت‌رو در مرحلهٔ توسعه و آماده‌سازی تجربهٔ اولیه است. فعالیت را از تهران آغاز می‌کنیم و قدم‌به‌قدم برای دسترسی به انتخاب‌های ورزشی در ایران پیش می‌رویم.</p>
          <p>باشگاه‌های قابل استفاده و شرایط هرکدام، در فهرست باشگاه‌ها مشخص می‌شوند.</p>
        </div>
        <div className="information-panel glass-surface">
          <div className="information-article-meta"><MapPin size={21} aria-hidden="true" /><span dir="ltr" lang="en">OUR FIRST CHAPTER</span></div>
          <div className="information-rule information-prose">
            <p className="information-kicker">فصل اول فیت‌رو</p><h3 className="information-city">تهران</h3>
            <p>در حال آماده‌سازی برای شروع<br />با تمرکز بر تجربه‌ای روشن و قابل‌اعتماد</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-commitment">
        <p className="information-kicker">چیزهایی که برایمان مهم‌اند</p>
        <h2 id="about-commitment">تعهد ما به تو</h2>
        <div className="information-two information-commitments">
          {commitments.map(({ Icon, title, copy }) => (
            <article className="information-rule information-item" key={title}>
              <Icon size={20} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="information-panel information-split glass-surface" aria-labelledby="about-next">
        <div className="information-prose"><h2 id="about-next">جای شروع تو کجاست؟</h2><p>باشگاهی را پیدا کن که با علاقه و برنامهٔ تو هماهنگ باشد.</p></div>
        <div className="information-actions">
          <Link className="primary-link" href="/gyms?gx_city&gx_status=active&gx_q&gx_view=grid" prefetch={false}>کشف باشگاه‌ها <ArrowLeft size={18} aria-hidden="true" /></Link>
          <a className="text-link" href={`${liveAccount}fitpass-gym-application/`}>باشگاه دارید؟ با فیت‌رو همراه شوید</a>
        </div>
      </section>
    </InformationPage>
  );
}
