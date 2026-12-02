import { Headset, Instagram } from "lucide-react";
import { RunningMark } from "./brand";
import { about, account, contact, fitro, gyms, shop } from "./site";
import { SupportPhone } from "./support-phone";

const gymSearch = `${gyms}?gx_city&gx_status=active&gx_q&gx_view=`;
const gymLinks = [
  ["پیداکردن باشگاه", `${gymSearch}grid`],
  ["باشگاه‌ها روی نقشه", `${gymSearch}map#gym-map`],
  ["رشته‌های ورزشی", "/#discover"],
] as const;
const pointsLink = ["بسته‌های امتیاز", shop] as const;
const howLink = ["چطور کار می‌کند؟", "/#how"] as const;
const accountLink = ["حساب من", account] as const;
const aboutLink = ["درباره فیت‌رو", about] as const;
const faqLink = ["پرسش‌های متداول", `${fitro}/faq/`] as const;
const legalLinks = [
  ["قوانین و شرایط", `${fitro}/terms/`],
  ["حریم خصوصی", `${fitro}/privacy-policy/`],
] as const;
const officeEmail = "hamoooonhossssaini@gmail.com";
const [officeMailbox, officeDomain] = officeEmail.split("@");

export function FitroAbout({ localPolicies = false }: { localPolicies?: boolean } = {}) {
  return (
    <footer className="fitro-info" aria-labelledby="fitro-info-title">
      <div className="frame">
        <div className="fitro-info-support">
          <div className="fitro-info-heading">
            <span className="fitro-info-headset" aria-hidden="true"><Headset size={25} /></span>
            <div>
              <h2 id="fitro-info-title">کنار تو، تا شروع تمرین</h2>
              <p>برای انتخاب و استفاده از فیت‌رو، با ما در ارتباط باش.</p>
            </div>
          </div>
          <div className="fitro-info-contact">
            <SupportPhone />
            <dl className="fitro-info-hours">
              <dt>ساعات پاسخ‌گویی</dt>
              <dd>همه روزه به صورت ۲۴ ساعته پاسخگوی شما عزیزان هستیم</dd>
            </dl>
          </div>
        </div>

        <div className="fitro-info-columns">
          <FooterNav id="fitro-info-gyms" title="باشگاه‌ها" links={gymLinks} />
          <FooterNav id="fitro-info-membership" title="عضویت و امتیاز" links={[pointsLink, howLink, accountLink]} />
          <FooterNav id="fitro-info-help" title="پشتیبانی" links={[
            ["تماس و همکاری با فیت‌رو", contact],
            localPolicies ? [faqLink[0], `${contact}#contact-faq`] : faqLink,
            aboutLink,
          ]} />

          <div>
            <h3>ارتباط با دفتر فیت‌رو</h3>
            <address>تهران اتوبان همت غرب بازار بزرگ ایرانمال طبقه <bdi>G1</bdi> واحد <bdi>rb301</bdi> دفتر شماره ۲۱</address>
            <ul className="fitro-info-office-links">
              <li><a className="fitro-info-link" href="tel:09153786124">تلفن دفتر: <bdi>09153786124</bdi></a></li>
              <li>
                <a className="fitro-info-link" href={`mailto:${officeEmail}`}>
                  <bdi dir="ltr">{officeMailbox}@<wbr />{officeDomain}</bdi>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="fitro-info-closing">
          <FooterIdentity />
          <div className="fitro-info-company">
            <CompanyDetails />
            {localPolicies ? (
              <div className="fitro-info-policies">
                {legalLinks.map(([label]) => <span className="fitro-info-link fitro-info-policy-label" key={label}>{label}</span>)}
              </div>
            ) : (
              <nav className="fitro-info-policies" aria-label="قوانین و حریم خصوصی">
                {legalLinks.map(([label, href]) => <a className="fitro-info-link" href={href} key={href}>{label}</a>)}
              </nav>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterNav({ id, title, links }: { id: string; title: string; links: readonly (readonly [string, string])[] }) {
  return (
    <nav aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <ul>
        {links.map(([label, href]) => <li key={href}><a className="fitro-info-link" href={href}>{label}</a></li>)}
      </ul>
    </nav>
  );
}

function FooterIdentity() {
  return (
    <div className="fitro-info-identity">
      <a className="fitro-info-logo" href="/" aria-label="فیت‌رو، خانه">
        <span><RunningMark size={27} /></span>
        <strong lang="en" dir="ltr">FITRO</strong>
      </a>
      <p>با فیت‌رو، باشگاه بعدیت رو پیدا کن.</p>
      <a className="fitro-info-social" href="https://www.instagram.com/fitro_co?srtk=NzR5cTJ6MDhjYjVs"
        aria-label="اینستاگرام"><Instagram size={22} aria-hidden="true" /></a>
    </div>
  );
}

function CompanyDetails() {
  return (
    <>
      <div className="fitro-info-registration">
        <span>ره اوران ورزش پویا</span>
        <span>شناسه ملی: <bdi>14015834384</bdi></span>
        <span>شماره ثبت: <bdi>685405</bdi></span>
      </div>
      <div className="fitro-info-legal">
        <p>© ۱۴۰۵ فیت‌رو | تمامی حقوق مادی و معنوی این وب‌سایت متعلق به فیت‌رو بوده و هرگونه استفاده غیرمجاز از محتوا، طراحی و امکانات آن ممنوع است.</p>
        <span lang="en" dir="ltr">MORE THAN A GYM</span>
      </div>
    </>
  );
}
