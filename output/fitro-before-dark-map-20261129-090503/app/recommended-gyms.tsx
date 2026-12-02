import { ArrowLeft, List, MapPin } from "lucide-react";
import Image from "next/image";
import { gyms } from "./site";

export function RecommendedGyms() {
  return (
    <section id="explore-map" className="frame map-discovery" aria-labelledby="map-discovery-title">
      <div className="map-discovery-layout">
        <div className="map-discovery-copy glass-surface">
          <h2 id="map-discovery-title">باشگاه‌ها روی نقشه</h2>
          <p>در نقشهٔ تهران، محدودهٔ دلخواهتان را انتخاب کنید و باشگاه‌ها را بر اساس رشتهٔ ورزشی یا امکانات بررسی کنید.</p>
          <div className="map-discovery-links">
            <a className="primary-link" href={`${gyms}?gx_view=map#gym-map`}>
              <MapPin size={19} aria-hidden="true" />
              باز کردن نقشه
              <ArrowLeft size={17} aria-hidden="true" />
            </a>
            <a className="map-discovery-list" href={gyms}>
              <List size={18} aria-hidden="true" />
              فهرست باشگاه‌ها
            </a>
          </div>
        </div>
        <figure className="map-discovery-preview">
          <Image src="/images/tehran-map-preview.webp" alt="نمای خیابان‌ها و مناطق تهران" width={1024} height={768} unoptimized />
          <figcaption className="map-discovery-credit" dir="ltr">
            © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
