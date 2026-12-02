import type { Gym } from "./directory-data";

export const venueSports = {
  strength: "بدنسازی",
  swimming: "شنا",
  padel: "پدل و اسکواش",
  combat: "ورزش‌های رزمی",
  crossfit: "کراس‌فیت",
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

export const tehranVenues: PublicVenue[] = venues.map((venue) => ({
  ...venue, city: "تهران", amenities: [], gender: "", points: null, href: null,
}));
