import type { Metadata } from "next";
import { Suspense } from "react";
import { InformationPage } from "../information-page";
import { AccountPanel, AccountPanelContent } from "./account-panel";
import "./account.css";

export const metadata: Metadata = {
  title: "ورود و ثبت‌نام | فیت‌رو",
  description: "ورود به حساب فیت‌رو یا ساخت حساب جدید با شمارهٔ موبایل.",
};

export default function AccountPage() {
  return (
    <InformationPage activePage="account">
      <section className="account-showcase" aria-labelledby="account-title">
        <div className="account-access">
          <Suspense fallback={<AccountPanelContent mode="login" from={null} />}>
            <AccountPanel />
          </Suspense>
        </div>
        <div className="account-photo" aria-hidden="true">
          <span className="account-photo-caption">باشگاه بعدی،<br />انتخاب تو.</span>
        </div>
      </section>
    </InformationPage>
  );
}
