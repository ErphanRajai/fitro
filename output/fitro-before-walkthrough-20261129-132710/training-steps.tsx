import { ArrowLeft, CreditCard, Search, UserRound } from "lucide-react";
import { ScenePhoto } from "./scene-photo";
import { account, gyms, shop } from "./site";

const imageSizes = "(max-width: 700px) 90vw, (max-width: 1360px) 30vw, 400px";
const stepNumber = new Intl.NumberFormat("fa-IR");

const steps = [
  {
    title: "باشگاهت رو پیدا کن",
    text: "امکانات، سانس‌ها و شرایط پذیرش رو بررسی کن.",
    action: "دیدن باشگاه‌ها",
    href: gyms,
    image: <ScenePhoto scene="training-steps" sizes={imageSizes} />,
    preview: (
      <div className="training-step-preview glass-surface" aria-hidden="true">
        <div className="training-step-preview-line"><Search size={17} /> نام باشگاه، محله یا رشته</div>
        <div className="training-step-preview-tags"><span>شهر</span><span>امکانات</span><span>پذیرش</span></div>
      </div>
    ),
  },
  {
    title: "بستهٔ امتیاز بگیر",
    text: "بستهٔ مناسب تمرینت رو انتخاب کن.",
    action: "دیدن بسته‌های امتیاز",
    href: shop,
    image: (
      <img className="scene-photo training-step-pass" src="/images/shop-membership-480.webp"
        srcSet="/images/shop-membership-480.webp 480w, /images/shop-membership-960.webp 960w"
        sizes={imageSizes} alt="" loading="lazy" decoding="async" />
    ),
    preview: (
      <div className="training-step-preview training-step-preview-end glass-surface" aria-hidden="true">
        <div className="training-step-preview-line"><CreditCard size={17} /> بسته‌های امتیاز</div>
        <div className="training-step-preview-tags"><span>بسته‌های آماده</span><span>بستهٔ سفارشی</span></div>
      </div>
    ),
  },
  {
    title: "ورودت رو ثبت کن",
    text: "برای ثبت ورود، وارد حساب فیت‌رو شو.",
    action: "ورود به حساب فیت‌رو",
    href: account,
    image: <ScenePhoto scene="check-in" sizes={imageSizes} />,
    preview: (
      <div className="training-step-preview training-step-preview-end training-step-preview-account glass-surface" aria-hidden="true">
        <span className="training-step-preview-icon"><UserRound size={19} /></span>
        <span><strong>حساب فیت‌رو</strong><small>ورود / ثبت‌نام</small></span>
      </div>
    ),
  },
];

export function TrainingSteps() {
  return (
    <section id="how" className="frame training-steps" aria-labelledby="how-title">
      <div className="section-heading">
        <h2 id="how-title">از انتخاب تا اولین تمرین</h2>
      </div>
      <ol className="training-step-list" role="list">
        {steps.map(({ title, text, action, href, image, preview }, index) => (
          <li className="training-step" key={title}>
            <div className="training-step-photo">
              {image}
              <span className="training-step-number" aria-hidden="true">{stepNumber.format(index + 1)}</span>
              {preview}
            </div>
            <div className="training-step-content">
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="text-link training-step-link" href={href}>
                {action}
                <ArrowLeft size={17} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
