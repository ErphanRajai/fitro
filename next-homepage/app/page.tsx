import { ArrowLeft, CreditCard, Dumbbell, House, UserRound } from "lucide-react";
import { GymSearch } from "./search";
import { FitroHeader } from "./fitro-header";
import { FitroAbout } from "./fitro-about";
import { FitroMain } from "./fitro-main";
import { SportsCarousel } from "./sports-carousel";
import { TrainingSteps } from "./training-steps";
import { PointsPromo } from "./points-promo";
import { RecommendedGyms } from "./recommended-gyms";
import { ScenePhoto } from "./scene-photo";
import { account, gyms, shop } from "./site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
      <FitroHeader activePage="home" />

      <FitroMain>
        <section className="hero relative isolate" aria-labelledby="hero-title">
          <div className="hero-photo pointer-events-none absolute inset-y-0 left-0 -z-10">
            <ScenePhoto scene="hero-arched-gym" alt="نمای یک باشگاه مدرن خیالی با پنجره‌های قوسی، وزنه‌های آزاد و تجهیزات هوازی" sizes="100vw" priority />
          </div>
          <div className="frame">
            <div className="hero-content">
              <h1 id="hero-title">یک <span>عضویت</span>،<br /> همهٔ باشگاه‌ها.</h1>
              <p>با فیت‌رو، خودت باشگاهت رو انتخاب کن. نزدیک خونه یا سر راهِ کار، هر جا که به برنامه‌ات می‌خوره.</p>
              <GymSearch />
            </div>
          </div>
        </section>

        <section id="discover" className="discover" aria-labelledby="discover-title">
          <div className="frame section-heading">
            <div>
              <h2 id="discover-title">رشته‌ات رو انتخاب کن</h2>
              <p>باشگاه‌ها رو بر اساس ورزشی که دوست داری پیدا کن.</p>
            </div>
            <a className="text-link" href={gyms}>همهٔ باشگاه‌ها <ArrowLeft size={17} aria-hidden="true" /></a>
          </div>
          <SportsCarousel />
        </section>

        <RecommendedGyms />

        <TrainingSteps />

        <PointsPromo />

        <section className="frame closing-cta" aria-labelledby="closing-title">
          <div>
            <h2 id="closing-title">تمرین بعدی، کدوم باشگاه؟</h2>
            <p>باشگاه‌ها رو ببین و شرایط مراجعه رو قبل از رفتن بررسی کن.</p>
          </div>
          <a className="primary-link" href={gyms}>دیدن همهٔ باشگاه‌ها <ArrowLeft size={20} aria-hidden="true" /></a>
        </section>
      </FitroMain>

      <FitroAbout />

      <nav className="bottom-nav glass-surface" aria-label="دسترسی سریع">
        <a href="/" aria-current="page"><House size={23} />خانه</a>
        <a href={gyms}><Dumbbell size={23} />باشگاه‌ها</a>
        <a href={shop}><CreditCard size={23} />بسته‌ها</a>
        <a href={account}><UserRound size={23} />ورود</a>
      </nav>
    </>
  );
}

