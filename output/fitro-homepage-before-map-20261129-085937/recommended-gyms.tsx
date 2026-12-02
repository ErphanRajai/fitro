import { ArrowLeft, List, MapPin } from "lucide-react";
import { ScenePhoto } from "./scene-photo";
import { gyms } from "./site";

export function RecommendedGyms() {
  return (
    <section className="frame recommended-gyms" aria-labelledby="recommended-title">
      <div className="section-heading">
        <h2 id="recommended-title">باشگاه‌های پیشنهادی</h2>
      </div>
      <div className="directory-card">
        <div className="directory-card-copy">
          <h3>باشگاه‌ها رو پیدا کن و مقایسه کن</h3>
          <p>فعلاً باشگاه پیشنهادی برای نمایش نداریم. توی فهرست و نقشه می‌تونی باشگاه‌ها رو بر اساس شهر، امکانات و شرایط پذیرش بررسی کنی.</p>
          <div className="directory-card-links">
            <a className="directory-link" href={gyms}>
              <List size={19} aria-hidden="true" />
              فهرست باشگاه‌ها
              <ArrowLeft size={17} aria-hidden="true" />
            </a>
            <a className="directory-link" href={`${gyms}?gx_view=map#gym-map`}>
              <MapPin size={19} aria-hidden="true" />
              نقشهٔ باشگاه‌ها
              <ArrowLeft size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="directory-card-photo" aria-hidden="true">
          <ScenePhoto scene="strength" sizes="(max-width: 700px) 95vw, 500px" />
        </div>
      </div>
    </section>
  );
}
