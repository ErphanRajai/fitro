"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { fitroStillMark } from "./brand";
import { ScenePhoto } from "./scene-photo";
import { account, shop } from "./site";

export function PointsPromo() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const flipped = hovered || pinned;

  return (
    <section id="points" className="membership relative isolate" aria-labelledby="points-title">
      <ScenePhoto scene="membership" sizes="max(780px, 108vw)" />
      <div className="frame membership-content">
        <div className="points-copy">
          <h2 id="points-title">بسته‌های امتیاز فیت‌رو</h2>
          <p className="points-description">با امتیاز فیت‌رو در باشگاه‌های همکار تمرین کن. امتیاز لازم برای هر ورود رو توی صفحهٔ باشگاه ببین و اعتبار بسته رو پیش از خرید بررسی کن.</p>
          <a className="primary-link" href={shop}>دیدن بسته‌ها و شرایط <ArrowLeft size={18} aria-hidden="true" /></a>
        </div>

        <div className="points-card-area">
          <button
            type="button"
            className="member-card"
            data-flipped={flipped}
            aria-label="نمایش پشت کارت عضویت فیت‌رو"
            aria-expanded={flipped}
            aria-controls="member-card-back"
            aria-describedby={flipped ? "member-card-message" : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                setHovered(true);
              }
            }}
            onPointerLeave={() => setHovered(false)}
            onPointerCancel={() => setHovered(false)}
            onClick={() => setPinned((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && flipped) {
                event.stopPropagation();
                setHovered(false);
                setPinned(false);
              }
            }}
          >
            <span className="member-card-tilt">
              <span className="member-card-turn">
                <span className="member-card-face member-card-front" aria-hidden={flipped}>
                  <Image className="member-card-watermark" src={fitroStillMark} alt="" width={64} height={64} loading="eager" unoptimized />
                  <span className="member-card-top">
                    <span className="member-card-brand" lang="en" dir="ltr"><b>FITRO</b><small>MEMBERSHIP</small></span>
                    <CardMark />
                  </span>
                  <span className="member-card-statement">
                    <strong>عضویت تو، آزادی انتخاب.</strong>
                    <small>یک شهر، فرصت‌های تازه برای تمرین.</small>
                  </span>
                  <span className="member-card-bottom" lang="en" dir="ltr"><span>FITRO</span><span>MORE THAN A GYM</span></span>
                </span>
                <span id="member-card-back" className="member-card-face member-card-back" aria-hidden={!flipped}>
                  <span className="member-card-top"><strong>کارت عضویت من</strong><CardMark /></span>
                  <span id="member-card-message" className="member-card-statement">
                    برای دیدن کارت و امتیازها، وارد حساب کاربری‌ات شو.
                  </span>
                  <span className="member-card-bottom" lang="en" dir="ltr"><span>FITRO</span><span>MEMBERSHIP</span></span>
                </span>
              </span>
            </span>
          </button>
          <a className="text-link member-account-link" href={account}>ورود یا مشاهدهٔ حساب من <ArrowLeft size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function CardMark() {
  return (
    <span className="member-card-mark">
      <Image className="object-contain" src={fitroStillMark} alt="" width={18} height={18} loading="eager" unoptimized />
    </span>
  );
}

