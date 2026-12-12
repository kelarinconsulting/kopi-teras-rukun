import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Wifi,
  Plug,
  Coffee,
  MapPin,
  Clock3,
  Instagram,
  Copy,
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Leaf,
  ParkingCircle,
  Moon,
} from "lucide-react";
import Lottie from "lottie-react";
import { annotate, annotationGroup } from "rough-notation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitWordReveal from "./components/SplitWordReveal";
import HeroBackdrop from "./components/HeroBackdrop";
import OrderDrawer, { CartLine } from "./components/OrderDrawer";
import {
  categories,
  formatRupiah,
  menuItems,
  MenuItem,
} from "./data/umkmMenuData";

gsap.registerPlugin(ScrollTrigger);
const steamAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 80,
  h: 80,
  nm: "Coffee steam pulse",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Cup",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [40, 54, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [36, 22] },
              p: { a: 0, k: [0, 10] },
            },
            {
              ty: "st",
              c: { a: 0, k: [0.91, 0.77, 0.57, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 4 },
              lc: 2,
              lj: 2,
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Steam",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [25], e: [100] },
            { t: 30, s: [100], e: [25] },
            { t: 60, s: [25] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [40, 24, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "sh",
              ks: {
                a: 0,
                k: {
                  i: [
                    [0, 0],
                    [0, 0],
                  ],
                  o: [
                    [0, 0],
                    [0, 0],
                  ],
                  v: [
                    [-5, 8],
                    [5, -5],
                  ],
                  c: false,
                },
              },
            },
            {
              ty: "st",
              c: { a: 0, k: [0.78, 0.35, 0.19, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
              lc: 2,
              lj: 2,
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
  ],
};
const money = (n: number) => formatRupiah(n);

function App() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [category, setCategory] = useState<string>("Semua Menu");
  const [search, setSearch] = useState("");
  const [quick, setQuick] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLSpanElement>(null);
  const favoriteRef = useRef<HTMLSpanElement>(null);
  const count = cart.reduce((n, line) => n + line.quantity, 0);
  const filtered = useMemo(
    () =>
      menuItems.filter(
        (item) =>
          (category === "Semua Menu" || item.category === category) &&
          (item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.description.toLowerCase().includes(search.toLowerCase())) &&
          (!quick ||
            (quick === "Di Bawah 20rb"
              ? item.price < 20000
              : item.tags.includes(quick))),
      ),
    [category, search, quick],
  );
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  useEffect(() => {
    const nodes = [priceRef.current, favoriteRef.current].filter(
      Boolean,
    ) as HTMLElement[];
    if (!nodes.length) return;
    const group = annotationGroup([
      annotate(nodes[0], {
        type: "circle",
        color: "#C85A32",
        padding: 7,
        strokeWidth: 3,
        animationDuration: 900,
      }),
      ...(nodes[1]
        ? [
            annotate(nodes[1], {
              type: "underline",
              color: "#3E6B48",
              padding: 4,
              strokeWidth: 3,
              animationDuration: 900,
            }),
          ]
        : []),
    ]);
    const timer = window.setTimeout(() => group.show(), 650);
    return () => {
      window.clearTimeout(timer);
      group.hide();
    };
  }, []);
  const addToCart = (item: MenuItem) => {
    setCart((current) => {
      const found = current.find((line) => line.item.id === item.id);
      return found
        ? current.map((line) =>
            line.item.id === item.id
              ? { ...line, quantity: line.quantity + 1 }
              : { ...line },
          )
        : [...current, { item, quantity: 1, note: "" }];
    });
  };
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };
  const copyPhone = () => {
    void navigator.clipboard?.writeText("+62 812-3456-7890");
  };
  return (
    <div className="paper-grain min-h-screen overflow-hidden">
      <div className="flex items-center justify-center gap-2 bg-ink px-4 py-2 text-center font-mono text-[9px] tracking-wide text-oat sm:text-[10px]">
        <span className="h-2 w-2 rounded-full bg-[#83B77D]" />
        <span className="hidden sm:inline">
          <Lottie
            animationData={steamAnimation}
            loop
            className="inline-block h-6 w-6 align-middle"
          />{" "}
        </span>
        BUKA SETIAP HARI 07.30 – 22.00 WIB <span className="text-terra">•</span>{" "}
        FREE WI-FI & BANYAK COLOKAN{" "}
        <span className="hidden md:inline text-terra">•</span>
        <span className="hidden md:inline">
          TERIMA PESANAN COFFEE BOX ACARA
        </span>
      </div>
      <header className="sticky top-0 z-50 border-b-[1.5px] border-ink bg-oat/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <button
            onClick={() => scrollTo("beranda")}
            className="flex items-center gap-2 text-left"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border-[1.5px] border-ink bg-terra text-white shadow-[2px_2px_0_#231F1E]">
              <Coffee size={21} />
            </span>
            <span>
              <b className="display block text-sm font-extrabold leading-tight sm:text-base">
                KOPI TERAS RUKUN
              </b>
              <small className="font-mono text-[9px] tracking-wide text-muted">
                KEDAI KOPI & KUDAPAN LOKAL
              </small>
            </span>
          </button>
          <div className="hidden items-center gap-6 text-xs font-bold lg:flex">
            <button className="nav-link" onClick={() => scrollTo("menu")}>
              Menu Harian
            </button>
            <button className="nav-link" onClick={() => scrollTo("paket")}>
              Paket Hemat & Coffee Box
            </button>
            <button className="nav-link" onClick={() => scrollTo("cerita")}>
              Cerita UMKM Kami
            </button>
            <button className="nav-link" onClick={() => scrollTo("lokasi")}>
              Lokasi & Jam Buka
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDrawerOpen(true)}
              className="craft-button flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold sm:px-4"
            >
              <ShoppingBag size={16} />{" "}
              <span className="hidden sm:inline">Keranjang</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-terra px-1 font-mono text-[10px] text-white">
                {count}
              </span>
            </button>
            <button
              className="rounded-lg border border-ink p-2 lg:hidden"
              aria-label="Buka menu"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-ink lg:hidden"
            >
              <div className="grid gap-4 px-5 py-5 text-sm font-bold">
                <button onClick={() => scrollTo("menu")}>Menu Harian</button>
                <button onClick={() => scrollTo("paket")}>
                  Paket Hemat & Coffee Box
                </button>
                <button onClick={() => scrollTo("cerita")}>
                  Cerita UMKM Kami
                </button>
                <button onClick={() => scrollTo("lokasi")}>
                  Lokasi & Jam Buka
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section
          id="beranda"
          ref={heroRef}
          className="relative isolate border-b-[1.5px] border-ink"
        >
          <HeroBackdrop />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8 lg:py-28">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white/90 px-3 py-2 text-[10px] font-bold shadow-[2px_2px_0_#231F1E] sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-pandan" />
                <span>
                  Kedai Kopi & Roti Lokal • 100% Produk UMKM Indonesia
                </span>
              </div>
              <SplitWordReveal
                as="h1"
                text="Ngopi Santai, Harga Bersahabat, Rasa Bikin Balik Lagi."
                className="display max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-6xl lg:text-[4.4rem]"
              />
              <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                Racikan kopi susu gula aren segar, teh tarik pandan, dan roti
                bakar jadul buatan sendiri setiap pagi. Cocok buat kerja, nugas,
                atau sekadar mampir sore.{" "}
                <span
                  ref={priceRef}
                  className="relative z-10 whitespace-nowrap font-bold text-terra"
                >
                  Mulai Rp 15.000
                </span>
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <button
                  onClick={() => scrollTo("menu")}
                  className="craft-button flex items-center gap-3 rounded-xl bg-terra px-6 py-4 text-sm font-bold text-white"
                >
                  Pesan Sekarang (Ambil / Antar) <ArrowDown size={17} />
                </button>
                <button
                  onClick={() => scrollTo("paket")}
                  className="rounded-xl border-[1.5px] border-ink bg-white/70 px-6 py-4 text-sm font-bold hover:bg-white"
                >
                  Lihat Paket Coffee Box
                </button>
              </div>
              <div className="mt-8 flex items-center gap-3 text-xs text-muted">
                <span className="flex -space-x-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-oat bg-[#E6C7A5]">
                    ☕
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-oat bg-[#D7E1C8]">
                    🥐
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-oat bg-[#F1D98D]">
                    🍞
                  </span>
                </span>
                <span>Diracik hangat, disajikan dengan senang hati.</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rotate-1 rounded-2xl border-[1.5px] border-ink bg-white p-3 shadow-craft transition-transform duration-300 hover:rotate-0">
                <div className="relative overflow-hidden rounded-xl bg-[#e9dfcf]">
                  <img
                    src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1100&q=90"
                    alt="Es kopi susu gula aren dan kudapan di meja kayu"
                    className="h-[340px] w-full object-cover sm:h-[420px]"
                  />
                  <div className="absolute left-4 top-4 rounded-full border border-ink bg-butter px-3 py-1 font-mono text-[10px] font-bold">
                    RACIKAN HARIAN ☀
                  </div>
                </div>
                <div className="px-2 pb-2 pt-4">
                  <p className="font-mono text-[9px] font-bold tracking-widest text-terra">
                    BEST SELLER
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="display text-xl font-extrabold">
                      Es Kopi Susu Teras
                    </h2>
                    <b className="font-mono text-sm">Rp 18.000</b>
                  </div>
                  <p className="mt-2 text-[10px] font-bold tracking-wide text-muted">
                    100% GULA AREN ASLI • SUSU SEGAR • DIBUAT SAAT DIPESAN
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-1/2 h-5 w-32 -translate-x-1/2 translate-y-1/2 rounded-full border-[1.5px] border-ink bg-terra" />
        </section>

        <section
          id="menu"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">01 / DAFTAR MENU & HARGA</p>
              <SplitWordReveal
                text="Yang Enak, Nggak Bikin Boncos."
                className="display mt-3 text-3xl font-extrabold sm:text-5xl"
              />
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                Dari kopi andalan sampai camilan rumahan. Semua dibuat segar dan
                harganya tetap bersahabat.
              </p>
            </div>
            <div className="rounded-xl border-[1.5px] border-ink bg-white px-4 py-3 text-xs font-bold shadow-craft-sm">
              🌿 <span ref={favoriteRef}>Menu Favorit Warga</span>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full border-[1.5px] border-ink px-4 py-2 text-[11px] font-bold transition ${category === cat ? "bg-ink text-white" : "bg-white hover:bg-[#eee5d8]"}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kopi, roti, atau camilan..."
                className="w-full rounded-xl border-[1.5px] border-ink bg-white px-4 py-3 text-xs lg:max-w-[260px]"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[10px]">
              <span className="mr-1 font-mono text-muted">PILIH CEPAT:</span>
              {["Terlaris", "Di Bawah 20rb", "Cocok Nugas"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuick(quick === tag ? "" : tag)}
                  className={`rounded-full border border-ink px-3 py-1.5 font-bold ${quick === tag ? "bg-butter" : "bg-white"}`}
                >
                  {tag} {quick === tag ? "×" : "+"}
                </button>
              ))}
            </div>
          </div>
          <motion.div layout className="mt-7 grid gap-5 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, index) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.38, delay: (index % 4) * 0.045 }}
                  whileHover={{ x: -2, y: -2 }}
                  className="group grid grid-cols-[112px_1fr] gap-4 rounded-2xl border-[1.5px] border-ink bg-white p-3 shadow-[3px_3px_0_#231F1E] sm:grid-cols-[150px_1fr] sm:gap-5 sm:p-4"
                >
                  <div className="relative overflow-hidden rounded-xl bg-oat">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full min-h-[145px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {item.badge && (
                      <span
                        className={`absolute left-2 top-2 rounded-full border border-ink px-2 py-1 text-[9px] font-bold ${item.badge === "Favorit" ? "bg-butter" : "bg-pandan text-white"}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-col py-1">
                    <p className="font-mono text-[9px] tracking-wide text-terra">
                      {item.category.toUpperCase()}
                    </p>
                    <h3 className="display mt-1 text-base font-extrabold leading-snug sm:text-lg">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted">
                      {item.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                      <b className="font-mono text-sm">{money(item.price)}</b>
                      <button
                        onClick={() => addToCart(item)}
                        className="craft-button rounded-lg bg-terra px-3 py-2 text-xs font-bold text-white"
                      >
                        + Tambah
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          {filtered.length === 0 && (
            <p className="rounded-xl border border-dashed border-ink p-10 text-center text-sm text-muted">
              Belum ketemu menunya. Coba kata kunci lain, ya.
            </p>
          )}
        </section>

        <section
          id="paket"
          className="scroll-mt-24 border-y-[1.5px] border-ink bg-[#EDE4D5]"
        >
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <p className="section-kicker">02 / PAKET ACARA & KANTOR</p>
                <SplitWordReveal
                  text="Biar Acara Makin Rukun."
                  className="display mt-3 text-3xl font-extrabold sm:text-5xl"
                />
                <p className="mt-5 text-sm leading-7 text-muted">
                  Ada rapat, pengajian, kumpul kampus, atau acara keluarga? Biar
                  urusan minum dan camilan kami yang siapkan.
                </p>
                <button
                  onClick={() =>
                    window.open(
                      "https://wa.me/6281234567890?text=" +
                        encodeURIComponent(
                          "Halo Kopi Teras Rukun, saya mau tanya paket acara.",
                        ),
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                  className="craft-button mt-7 rounded-xl bg-pandan px-5 py-3 text-sm font-bold text-white"
                >
                  Tanya Paket Acara via WA{" "}
                  <ArrowUpRight className="ml-2 inline" size={16} />
                </button>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border-[1.5px] border-ink bg-white p-5 shadow-craft">
                  <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-[#F5E4D8] text-3xl">
                    🧋
                  </div>
                  <p className="section-kicker">COFFEE BOX • 1 LITER</p>
                  <h3 className="display mt-2 text-2xl font-extrabold">
                    Satu Botol, Ramai-Ramai
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Pilihan Kopi Susu, Matcha, atau Cokelat. Pas untuk 5–6
                    gelas, tinggal tuang dan nikmati.
                  </p>
                  <p className="mt-5 font-mono text-lg font-bold">
                    Rp 75.000 – 85.000
                  </p>
                  <button
                    onClick={() =>
                      addToCart({
                        id: "coffee-box",
                        name: "Coffee Box 1 Liter (pilih varian via WA)",
                        category: "Paket Hemat Bundling",
                        price: 75000,
                        description: "Botol 1 liter untuk 5–6 gelas",
                        tags: [],
                        image: "",
                      })
                    }
                    className="craft-button mt-4 w-full rounded-xl bg-terra px-4 py-3 text-sm font-bold text-white"
                  >
                    + Tambah ke Keranjang
                  </button>
                </div>
                <div className="rounded-2xl border-[1.5px] border-ink bg-white p-5 shadow-craft">
                  <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-[#E4EBDD] text-3xl">
                    📦
                  </div>
                  <p className="section-kicker">PAKET RAPAT / PENGAJIAN</p>
                  <h3 className="display mt-2 text-2xl font-extrabold">
                    Paket Kompak 10 Orang
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    10 cup minuman + 10 snack box. Bisa atur pilihan menu dan
                    waktu pengantaran.
                  </p>
                  <p className="mt-5 font-mono text-lg font-bold">
                    Mulai Rp 220.000
                  </p>
                  <button
                    onClick={() =>
                      addToCart({
                        id: "paket-rapat",
                        name: "Paket Rapat 10 Cup + 10 Snack Box",
                        category: "Paket Hemat Bundling",
                        price: 220000,
                        description:
                          "Paket acara, detail menu dikonfirmasi via WA",
                        tags: [],
                        image: "",
                      })
                    }
                    className="craft-button mt-4 w-full rounded-xl bg-terra px-4 py-3 text-sm font-bold text-white"
                  >
                    + Tambah ke Keranjang
                  </button>
                </div>
              </div>
            </div>
            <p className="mt-6 text-[10px] text-muted">
              *Harga paket dapat menyesuaikan pilihan rasa, jumlah, dan lokasi
              pengantaran.
            </p>
          </div>
        </section>

        <section
          id="cerita"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="section-kicker">03 / CERITA UMKM KAMI</p>
              <SplitWordReveal
                text="Dari Teras Kecil, Untuk Tetangga Sendiri."
                className="display mt-3 text-3xl font-extrabold leading-tight sm:text-5xl"
              />
              <p className="mt-6 text-sm leading-7 text-muted">
                Kopi Teras Rukun lahir dari keinginan sederhana: punya tempat
                singgah yang nyaman, dengan kopi enak dan harga yang tetap masuk
                akal. Sejak 2022, kami meracik minuman harian, mengolah resep
                roti rumahan, dan bekerja bareng petani kopi lokal Indonesia.
              </p>
              <p className="mt-4 text-sm leading-7 text-muted">
                Buat kami, kedai bukan cuma tempat beli kopi. Ini tempat saling
                sapa, berbagi cerita, dan tumbuh bareng lingkungan sekitar.
                Mampir kapan saja, selalu ada tempat buat kamu.
              </p>
              <div className="mt-7 inline-flex items-center gap-3 rounded-xl border-[1.5px] border-ink bg-white px-4 py-3 shadow-craft-sm">
                <Leaf className="text-pandan" />
                <span className="text-xs font-bold">
                  Belanja lokal • Dukung usaha tetangga
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <img
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&q=85"
                alt="Suasana kedai kopi hangat"
                className="col-span-2 h-56 w-full rounded-2xl border-[1.5px] border-ink object-cover sm:h-72"
              />
              <div className="rounded-2xl border-[1.5px] border-ink bg-white p-4">
                <Wifi className="mb-3 text-pandan" />
                <b className="text-sm">Wi-Fi 100 Mbps</b>
                <p className="mt-1 text-xs text-muted">
                  Biar kerja dan nugas lancar.
                </p>
              </div>
              <div className="rounded-2xl border-[1.5px] border-ink bg-white p-4">
                <Plug className="mb-3 text-terra" />
                <b className="text-sm">Stopkontak Tiap Meja</b>
                <p className="mt-1 text-xs text-muted">
                  Baterai aman, ide jalan.
                </p>
              </div>
              <div className="rounded-2xl border-[1.5px] border-ink bg-white p-4">
                <Moon className="mb-3 text-pandan" />
                <b className="text-sm">Mushola Bersih</b>
                <p className="mt-1 text-xs text-muted">
                  Nyaman untuk beribadah.
                </p>
              </div>
              <div className="rounded-2xl border-[1.5px] border-ink bg-white p-4">
                <ParkingCircle className="mb-3 text-terra" />
                <b className="text-sm">Parkir Luas</b>
                <p className="mt-1 text-xs text-muted">
                  Bawa motor atau mobil.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 rounded-2xl border-[1.5px] border-ink bg-pandan p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-[#D9E7D1]">
                NGOPI JUGA BISA DARI RUMAH
              </p>
              <h3 className="display mt-2 text-2xl font-extrabold">
                Kami juga ada di aplikasi favoritmu.
              </h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-0">
              <a
                href="https://gofood.co.id/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/70 px-4 py-2 text-xs font-bold hover:bg-white hover:text-pandan"
              >
                GoFood ↗
              </a>
              <a
                href="https://food.grab.com/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/70 px-4 py-2 text-xs font-bold hover:bg-white hover:text-pandan"
              >
                GrabFood ↗
              </a>
              <a
                href="https://shopee.co.id/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/70 px-4 py-2 text-xs font-bold hover:bg-white hover:text-pandan"
              >
                ShopeeFood ↗
              </a>
            </div>
          </div>
        </section>

        <section
          id="lokasi"
          className="scroll-mt-24 border-t-[1.5px] border-ink bg-[#EDE4D5]"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
            <div>
              <p className="section-kicker">MAMPIR, YUK!</p>
              <SplitWordReveal
                text="Teras Kami Selalu Terbuka."
                className="display mt-3 text-3xl font-extrabold sm:text-4xl"
              />
              <div className="mt-7 space-y-5">
                <div className="flex gap-3">
                  <MapPin className="mt-1 shrink-0 text-terra" />
                  <div>
                    <b className="text-sm">Alamat Kedai</b>
                    <p className="mt-1 text-sm text-muted">
                      Jl. Contoh Raya No. 18, Jakarta Selatan, DKI Jakarta 12xxx
                    </p>
                    <a
                      className="mt-2 inline-block text-xs font-bold text-terra underline"
                      href="https://maps.google.com/?q=coffee+shop+Jakarta+Selatan"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Buka Google Maps ↗
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock3 className="mt-1 shrink-0 text-terra" />
                  <div>
                    <b className="text-sm">Jam Buka</b>
                    <p className="mt-1 font-mono text-xs text-muted">
                      SETIAP HARI • 07.30 – 22.00 WIB
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Instagram className="mt-1 shrink-0 text-terra" />
                  <div>
                    <b className="text-sm">Instagram</b>
                    <p className="mt-1 text-sm text-muted">@kopiterasrukun</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="craft-button rounded-xl bg-terra px-5 py-3 text-sm font-bold text-white"
                >
                  WhatsApp: +62 812-3456-7890 ↗
                </a>
                <button
                  onClick={copyPhone}
                  className="rounded-xl border-[1.5px] border-ink bg-white px-4 py-3 text-sm font-bold"
                >
                  <Copy className="mr-2 inline" size={15} />
                  Salin Nomor
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border-[1.5px] border-ink bg-white shadow-craft">
              <iframe
                title="Peta area Kopi Teras Rukun"
                src="https://www.google.com/maps?q=Jakarta%20Selatan&output=embed"
                width="100%"
                height="100%"
                style={{ minHeight: 340, border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t-[1.5px] border-ink bg-ink px-4 py-8 text-oat">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <b className="display text-lg font-extrabold">KOPI TERAS RUKUN</b>
            <p className="mt-1 text-xs text-oat/60">
              Kedai Kopi & Kudapan Lokal • Bikin hari lebih rukun.
            </p>
          </div>
          <p className="font-mono text-[10px] text-oat/60">
            © 2025 KOPI TERAS RUKUN. DIBUAT DENGAN HATI ☕
          </p>
        </div>
      </footer>
      {count > 0 && (
        <button
          onClick={() => setDrawerOpen(true)}
          className="craft-button fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between rounded-xl bg-terra px-5 py-4 font-bold text-white shadow-craft sm:hidden"
        >
          <span>
            <ShoppingBag className="mr-2 inline" size={17} />
            Lihat Keranjang ({count})
          </span>
          <span className="font-mono">
            {money(cart.reduce((n, l) => n + l.item.price * l.quantity, 0))}
          </span>
        </button>
      )}
      <OrderDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cart={cart}
        setCart={setCart}
      />
    </div>
  );
}
export default App;
