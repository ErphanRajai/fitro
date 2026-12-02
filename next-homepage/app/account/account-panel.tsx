"use client";

import { ArrowLeft, ArrowRight, Smartphone, UserRound } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { accountUrl, getAccountSource } from "../site";

export function AccountPanel() {
  const params = useSearchParams();
  return <AccountPanelContent mode={params.get("mode") === "register" ? "register" : "login"} from={params.get("from")} />;
}

export function AccountPanelContent({ mode, from }: { mode: "login" | "register"; from: string | null }) {
  const registering = mode === "register";
  const source = getAccountSource(from);

  return (
    <>
      <nav className="account-modes" aria-label="ورود یا ساخت حساب">
        <Link href={accountUrl(from)} prefetch={false} scroll={false} aria-current={registering ? undefined : "page"}>ورود</Link>
        <Link href={accountUrl(from, "register")} prefetch={false} scroll={false} aria-current={registering ? "page" : undefined}>ثبت‌نام</Link>
      </nav>
      <div className="account-heading">
        <h1 id="account-title">{registering ? "عضو فیت‌رو شو" : "وارد فیت‌رو شو"}</h1>
        <p>{registering ? "با نام و شمارهٔ موبایلت یک حساب بساز." : "با شمارهٔ موبایلت وارد حساب شو."}</p>
      </div>
      <div className="account-fields">
        {registering && (
          <label className="account-field">
            <span>نام و نام خانوادگی</span>
            <span className="account-input">
              <UserRound size={19} aria-hidden="true" />
              <input type="text" placeholder="نام کامل" autoComplete="off" />
            </span>
          </label>
        )}
        <label className="account-field">
          <span>شمارهٔ موبایل</span>
          <span className="account-input">
            <Smartphone size={19} aria-hidden="true" />
            <input type="tel" placeholder="۰۹•• ••• ••••" dir="ltr" autoComplete="off" />
          </span>
        </label>
        {registering && (
          <label className="account-terms">
            <input type="checkbox" />
            قوانین و شرایط فیت‌رو را می‌پذیرم.
          </label>
        )}
        <button type="button" className="primary-link account-submit" aria-describedby="account-demo-note">
          {registering ? "دریافت کد ثبت‌نام" : "دریافت کد ورود"} <ArrowLeft size={19} aria-hidden="true" />
        </button>
      </div>
      <div className="account-meta">
        <p id="account-demo-note">پیش‌نمایش طراحی</p>
        {source && <Link href={source.path} prefetch={false}><ArrowRight size={15} aria-hidden="true" /> بازگشت به {source.label}</Link>}
      </div>
    </>
  );
}
