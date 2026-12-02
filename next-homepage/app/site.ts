export const fitro = "https://www.fit-ro.com";
export const gyms = "/gyms";
export const shop = "/shop";
export const about = "/about-us";
export const contact = "/contact-us";
export const account = "/account/";
export const cart = "/basket/";
export const liveAccount = `${fitro}/my-account/`;
export const liveGyms = `${fitro}/gyms/`;
export const liveCoaches = `${fitro}/coaches/`;

const accountSources = {
  home: { path: "/", label: "خانه" },
  gyms: { path: gyms, label: "باشگاه‌ها" },
  coaches: { path: "/coaches", label: "مربی‌ها" },
  shop: { path: shop, label: "بسته‌ها" },
  blog: { path: "/blog", label: "مجله فیت‌رو" },
  about: { path: about, label: "درباره ما" },
  contact: { path: contact, label: "تماس با ما" },
  cart: { path: cart, label: "سبد خرید" },
};

export function getAccountSource(source: string | null) {
  return source && Object.hasOwn(accountSources, source)
    ? accountSources[source as keyof typeof accountSources]
    : undefined;
}

export function accountUrl(from: string | null = null, mode: "login" | "register" = "login") {
  const params = new URLSearchParams();
  if (from && getAccountSource(from)) params.set("from", from);
  if (mode === "register") params.set("mode", mode);
  return params.size ? `${account}?${params}` : account;
}

export function gymResults(query: string) {
  return `${gyms}?${new URLSearchParams({ gx_q: query, gx_view: "grid" })}`;
}

