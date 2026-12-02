"use client";

import { Combobox } from "../combobox";
import { AmenitiesChecklist } from "./amenities-checklist";
import { admissions, defaults, normalizeCity, sorts, sports } from "./directory-data";
import { VisitClocks, type VisitTimes } from "./visit-clock";

const cities = [
  "تهران", "مشهد", "اصفهان", "کرج", "شیراز", "تبریز", "قم", "اهواز", "کرمانشاه",
  "ارومیه", "رشت", "زاهدان", "همدان", "کرمان", "یزد", "اردبیل", "بندرعباس", "اراک",
  "اسلامشهر", "زنجان", "سنندج", "قزوین", "خرم‌آباد", "گرگان", "ساری", "شهریار",
  "قدس", "دزفول", "کاشان", "نیشابور", "بابل", "آمل", "سبزوار", "بروجرد", "آبادان",
  "بجنورد", "بوشهر", "بیرجند", "ایلام", "سمنان", "شهرکرد", "یاسوج", "کیش",
];

export function GymFilterFields({ city, onCityChange, amenities, onAmenitiesChange, initialVisitTimes }: {
  city: string;
  onCityChange: (city: string) => void;
  amenities: string;
  onAmenitiesChange: (amenities: string) => void;
  initialVisitTimes: VisitTimes | null;
}) {
  return (
    <>
      <label>مرتب‌سازی نتایج<select name="gx_sort" defaultValue={defaults.gx_sort}>
        {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <div className="gym-filter-grid">
        <Combobox label="شهر" name="gx_city" value={city} onChange={onCityChange} options={cities}
          placeholder="مثلاً تهران" appearance="gym" normalizeOption={normalizeCity} />
        <label>منطقه یا محله<input name="gx_neighborhood" maxLength={100} placeholder="مثلاً ونک" /></label>
        <label>رشتهٔ ورزشی<select name="gx_sport" defaultValue="">
          <option value="">همهٔ رشته‌ها</option>
          {Object.entries(sports).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
        <AmenitiesChecklist value={amenities} onChange={onAmenitiesChange} />
        <label className="gym-gender-field">جنسیت<select name="gx_gender" aria-label="جنسیت" defaultValue="">
          <option value="">همه</option>
          {Object.entries(admissions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
        {initialVisitTimes && <VisitClocks initialTimes={initialVisitTimes} />}
      </div>
    </>
  );
}
