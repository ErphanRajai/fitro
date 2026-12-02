import type { Gym } from "./directory-data";

export const venueSports = {
  strength: "بدنسازی",
  swimming: "شنا",
  padel: "پدل و اسکواش",
  combat: "ورزش‌های رزمی",
  boxing: "بوکس",
  crossfit: "کراس‌فیت",
  yoga: "یوگا",
  pilates: "پیلاتس",
};

export type PublicVenue = Gym & {
  icon: keyof typeof venueSports;
  source: string;
  locationSource: string;
  coordinates: [number, number];
};

const venues: Omit<PublicVenue, "city" | "amenities" | "gender" | "points" | "href">[] = [
  {
    id: "public-enghelab", title: "مجموعه ورزشی انقلاب", icon: "strength",
    neighborhood: "آرارات", address: "ولیعصر، ابتدای بزرگراه نیایش",
    sports: ["bodybuilding", "بدنسازی"], coordinates: [51.40008, 35.78261],
    source: "https://enghelabsportcomplex.ir/news/detail/?qn=2377865",
    locationSource: "https://www.openstreetmap.org/way/39963532",
  },
  {
    id: "public-milad", title: "باشگاه پدل و اسکواش برج میلاد", icon: "padel",
    neighborhood: "برج میلاد", address: "ضلع جنوبی برج میلاد، ورودی بزرگراه حکیم",
    sports: ["padel", "squash", "پدل", "اسکواش"], coordinates: [51.37363, 35.74456],
    source: "https://www.youtube.com/watch?v=P_3w03BfUUU",
    locationSource: "https://www.openstreetmap.org/way/573408201",
  },
  {
    id: "public-ekbatan", title: "استخر اکباتان", icon: "swimming",
    neighborhood: "شهرک اکباتان", address: "خیابان آرتا",
    sports: ["swimming", "شنا", "استخر"], coordinates: [51.31968, 35.71153],
    source: "https://mapcarta.com/W312381563",
    locationSource: "https://www.openstreetmap.org/way/312381563",
  },
  {
    id: "public-abouzar", title: "باشگاه فرهنگی ورزشی ابوذر", icon: "combat",
    neighborhood: "ابوذر", address: "بلوار ابوذر، بین پل چهارم و پنجم، شهید قلی‌زاده",
    sports: ["martial-arts", "boxing", "رزمی", "بوکس"], coordinates: [51.48449, 35.65828],
    source: "https://mapcarta.com/N11951672826",
    locationSource: "https://www.openstreetmap.org/node/11951672826",
  },
  {
    id: "public-avan", title: "کراس‌فیت آوان ۳", icon: "crossfit",
    neighborhood: "یوسف‌آباد", address: "میدان کلانتری",
    sports: ["crossfit", "functional", "کراس‌فیت", "تمرین عملکردی"], coordinates: [51.4054874, 35.7374937],
    source: "https://badanfit.ir/gym-detail.php?id=3068",
    locationSource: "https://www.waze.com/live-map/directions/ir/tehran/crossfit-avan-3-or-krasfyt-aawan-3?to=place.ChIJe0sXQgD9jT8RRoknS0mtDww",
  },
];

const listedSports = {
  strength: ["bodybuilding", "بدنسازی"],
  boxing: ["boxing", "martial-arts", "بوکس", "رزمی"],
  crossfit: ["crossfit", "کراس‌فیت"],
  yoga: ["yoga", "یوگا"],
  pilates: ["pilates", "پیلاتس"],
  swimming: ["swimming", "شنا", "استخر"],
};

// Each row keeps the public listing's ID and coordinate pair alongside the displayed facts.
const badanfitVenues: [id: number, title: string, sport: keyof typeof listedSports, coordinates: [number, number], area: string][] = [
  [2579, "زی یوگا سنتر", "yoga", [51.4141915, 35.7571722], "بلوار نلسون ماندلا"],
  [2584, "مؤسسه یوگا رمانه", "yoga", [51.4234779, 35.7136814], "منطقهٔ ۶، کوچهٔ تور"],
  [2650, "کراس‌فیت شرقی", "crossfit", [51.5236557, 35.7540825], "خیابان ۱۶۲ شرقی"],
  [2741, "باشگاه بوکس ذال", "boxing", [51.3091531, 35.7146251], "شهرک اکباتان"],
  [2748, "آکادمی بوکس مرتضی شیری", "boxing", [51.4954201, 35.7171513], "تهران‌نو، خیابان مهریزی"],
  [2754, "باشگاه بوکس رامز نظری", "boxing", [51.306667, 35.7416473], "جنت‌آباد جنوبی"],
  [2756, "مدرسه بوکس مجید", "boxing", [51.2577638, 35.6883791], "تهرانسر شرقی"],
  [2937, "آکادمی بدنسازی کشاورز", "strength", [51.3097784, 35.6566621], "یافت‌آباد، بلوار کشاورز"],
  [3022, "باشگاه بدنسازی سکو", "strength", [51.357239, 35.7758314], "خیابان گلستان سوم"],
  [3035, "کراس‌فیت سوله", "crossfit", [51.4918062, 35.8081333], "منطقهٔ ۱، مجموعهٔ میثاق"],
  [3039, "باشگاه بدنسازی ایران‌دخت", "strength", [51.45343, 35.6698808], "منطقهٔ ۱۴، مخبر جنوبی"],
  [3049, "استودیو پیلاتس سول", "pilates", [51.4762993, 35.8138217], "منطقهٔ ۱"],
  [3066, "باشگاه اشکان فیت", "crossfit", [51.3276372, 35.7623077], "بلوار میرزابابایی"],
  [3067, "کراس‌فیت ۱۹۹۷، شعبه مرزداران", "crossfit", [51.3457012, 35.7355736], "مرزداران"],
  [3075, "کراس‌فیت رپتور", "crossfit", [51.3302607, 35.7848932], "شمال‌غرب تهران"],
  [3232, "استودیو یوگا چیتا", "yoga", [51.4101955, 35.7268648], "خیابان سیزدهم، پلاک ۲۳"],
  [3349, "آکادمی بوکس آلفا", "boxing", [51.5337834, 35.7912745], "محدودهٔ بزرگراه ارتش"],
  [3653, "باشگاه بدنسازی جام ایرانیان", "strength", [51.4666669, 35.7505779], "خیابان شهید نصیبی"],
  [3682, "باشگاه بدنسازی استایل برتر", "strength", [51.4870391, 35.6395769], "منطقهٔ ۱۵"],
  [3686, "باشگاه پیلاتس ریفورمر هور", "pilates", [51.4639775, 35.8114634], "خیابان باهنر، پلاک ۸۶"],
  [3691, "استودیو یوگا فلولب", "yoga", [51.4122418, 35.8031001], "تجریش، شارستان ششم"],
  [3777, "باشگاه بدنسازی سبلان", "strength", [51.5480879, 35.7413074], "منطقهٔ ۴"],
  [3908, "استودیو یوگا غزل", "yoga", [51.5165998, 35.7254799], "منطقهٔ ۸"],
  [4463, "باشگاه بدنسازی پدیده غرب", "strength", [51.2846672, 35.7484932], "بلوار آیت‌الله کاشانی"],
  [4773, "باشگاه بدنسازی پرفیت", "strength", [51.3731809, 35.7101077], "خیابان باقرخان، پلاک ۱۲۴"],
];

const mappedVenues: [osmKey: string, title: string, sport: keyof typeof listedSports, coordinates: [number, number], area: string][] = [
  ["N6935000023", "عمارت جیم", "strength", [51.43718, 35.67206], "خیابان ری، پلاک ۳۷۲"],
  ["W829683453", "استخر کشوری", "swimming", [51.43985, 35.7516], "مجموعهٔ ورزشی شهید کشوری"],
  ["N12477751077", "باشگاه بدنسازی آکو", "strength", [51.25079, 35.75277], "شهرک گلستان، خیابان طوبی"],
  ["N12260716022", "باشگاه هوازی و کراس‌فیت روشان", "crossfit", [51.44846, 35.67943], "خیابان ابن‌سینا"],
];

for (const [id, title, sport, coordinates, address] of badanfitVenues) {
  const [longitude, latitude] = coordinates;
  venues.push({
    id: `public-badanfit-${id}`, title, icon: sport, coordinates,
    sports: listedSports[sport], neighborhood: "", address,
    source: `https://badanfit.ir/gym-detail.php?id=${id}`,
    locationSource: `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`,
  });
}

for (const [osmKey, title, sport, coordinates, address] of mappedVenues) {
  const osmType = osmKey.startsWith("N") ? "node" : "way";
  venues.push({
    id: `public-osm-${osmKey}`, title, icon: sport, coordinates,
    sports: listedSports[sport], neighborhood: "", address,
    source: `https://mapcarta.com/${osmKey}`,
    locationSource: `https://www.openstreetmap.org/${osmType}/${osmKey.slice(1)}`,
  });
}

export const tehranVenues: PublicVenue[] = venues.map((venue) => ({
  ...venue, city: "تهران", amenities: [], gender: "", points: null, href: null,
}));
