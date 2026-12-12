export type MenuCategory =
  | "Kopi Susu & Espresso"
  | "Non-Kopi & Teh"
  | "Roti Bakar & Camilan"
  | "Makanan Berat (Nasi Bowl)"
  | "Paket Hemat Bundling";
export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  badge?: "Favorit" | "Baru";
  tags: string[];
  image: string;
};
export const categories = [
  "Semua Menu",
  "Kopi Susu & Espresso",
  "Non-Kopi & Teh",
  "Roti Bakar & Camilan",
  "Makanan Berat (Nasi Bowl)",
  "Paket Hemat Bundling",
] as const;
export const menuItems: MenuItem[] = [
  {
    id: "kopi-teras",
    name: "Es Kopi Susu Teras",
    category: "Kopi Susu & Espresso",
    price: 18000,
    description:
      "Espresso, susu segar, dan gula aren asli. Manisnya pas, bikin rukun.",
    badge: "Favorit",
    tags: ["Terlaris", "Cocok Nugas"],
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=85",
  },
  {
    id: "aren-latte",
    name: "Aren Latte",
    category: "Kopi Susu & Espresso",
    price: 22000,
    description: "Latte lembut dengan sentuhan gula aren rumahan.",
    tags: ["Cocok Nugas"],
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&q=85",
  },
  {
    id: "americano",
    name: "Es Americano",
    category: "Kopi Susu & Espresso",
    price: 15000,
    description: "Kopi hitam segar, ringan, dan tetap berkarakter.",
    tags: ["Di Bawah 20rb", "Cocok Nugas"],
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=900&q=85",
  },
  {
    id: "pandan-tea",
    name: "Teh Tarik Pandan",
    category: "Non-Kopi & Teh",
    price: 16000,
    description: "Teh creamy dengan aroma pandan yang menenangkan.",
    badge: "Favorit",
    tags: ["Di Bawah 20rb"],
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=85",
  },
  {
    id: "matcha",
    name: "Matcha Susu",
    category: "Non-Kopi & Teh",
    price: 22000,
    description: "Matcha earthy bertemu susu segar, diracik saat dipesan.",
    tags: ["Cocok Nugas"],
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=900&q=85",
  },
  {
    id: "cokelat",
    name: "Cokelat Klasik",
    category: "Non-Kopi & Teh",
    price: 18000,
    description: "Cokelat hangat atau dingin yang akrab di lidah.",
    tags: ["Di Bawah 20rb"],
    image:
      "https://images.unsplash.com/photo-1542990253-0b8be7e8c9b3?w=900&q=85",
  },
  {
    id: "roti-cokelat",
    name: "Roti Bakar Cokelat Keju",
    category: "Roti Bakar & Camilan",
    price: 20000,
    description: "Roti tebal panggang, cokelat lumer, keju melimpah.",
    badge: "Favorit",
    tags: ["Terlaris"],
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85",
  },
  {
    id: "pisang",
    name: "Pisang Goreng Madu",
    category: "Roti Bakar & Camilan",
    price: 15000,
    description: "Pisang pilihan, renyah di luar dan lembut di dalam.",
    tags: ["Di Bawah 20rb"],
    image:
      "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=900&q=85",
  },
  {
    id: "cireng",
    name: "Cireng Bumbu Rujak",
    category: "Roti Bakar & Camilan",
    price: 15000,
    description: "Camilan gurih dengan cocolan bumbu rujak racikan sendiri.",
    tags: ["Di Bawah 20rb"],
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85",
  },
  {
    id: "ayam-bowl",
    name: "Nasi Bowl Ayam Teriyaki",
    category: "Makanan Berat (Nasi Bowl)",
    price: 28000,
    description:
      "Nasi hangat, ayam teriyaki, sayur segar, kenyang sampai sore.",
    badge: "Baru",
    tags: ["Terlaris"],
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=85",
  },
  {
    id: "sambal-bowl",
    name: "Nasi Bowl Ayam Sambal",
    category: "Makanan Berat (Nasi Bowl)",
    price: 28000,
    description: "Ayam gurih dengan sambal rumahan yang nampol.",
    tags: ["Terlaris"],
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&q=85",
  },
  {
    id: "paket-nugas",
    name: "Paket Teman Nugas",
    category: "Paket Hemat Bundling",
    price: 30000,
    description: "Es kopi susu Teras + roti bakar. Teman fokus tanpa drama.",
    badge: "Favorit",
    tags: ["Cocok Nugas"],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85",
  },
];
export const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\u00a0/g, " ");
