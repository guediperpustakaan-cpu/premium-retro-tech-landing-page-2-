import { useEffect, useMemo, useRef, useState } from "react";

const PRODUCTS = [
  {
    id: "walkman",
    name: "REKAM 01",
    subtitle: "WALKMAN",
    price: "Rp 1.299.000",
    oldPrice: "Rp 1.599.000",
    desc: "Kaset comeback. Desain aluminium, pre-amp analog, Bluetooth untuk AirPods kamu. 40 jam muter nonstop.",
    colors: ["#0F0F0F", "#FF5A1F", "#F5F0E8"],
    specs: ["40H Battery", "BT 5.4 + Jack", "Type-C Fast"],
    accent: "from-[#FF5A1F] to-[#FF8A5B]",
  },
  {
    id: "snap",
    name: "REKAM 02",
    subtitle: "SNAP",
    price: "Rp 1.899.000",
    oldPrice: null,
    desc: "Kamera saku analog-digital. Cetak langsung atau simpen 200 foto. Tanpa filter, hasilnya jujur, warm, ikonik.",
    colors: ["#FFE871", "#0F0F0F", "#7BE0FF"],
    specs: ["Instant Print", "f/1.8 Lens", "Film Murah"],
    accent: "from-[#FFE871] to-[#FFB020]",
  },
  {
    id: "play",
    name: "REKAM 03",
    subtitle: "PLAY",
    price: "Rp 1.499.000",
    oldPrice: "Rp 1.799.000",
    desc: "Handheld 8-bit buat fokus. 100+ game bawaan, layar matte anti-glare, speaker yang nendang.",
    colors: ["#D9F366", "#5E5AFF", "#0F0F0F"],
    specs: ["100+ Game", "8H Main", "Share Screen"],
    accent: "from-[#D9F366] to-[#7BE0FF]",
  },
  {
    id: "ketik",
    name: "REKAM 04",
    subtitle: "KETIK",
    price: "Rp 1.149.000",
    oldPrice: null,
    desc: "Keyboard mekanik thocky, layout 65%. Ngetik skripsi atau chat jadi satisfying. Hot-swap, PBT dye-sub.",
    colors: ["#F5F0E8", "#FF5A1F", "#0F0F0F"],
    specs: ["Thocky Brown", "BT + Wired", "PBT Keycaps"],
    accent: "from-[#F5F0E8] to-[#D9CFC1]",
  },
];

const TESTIMONIALS = [
  {
    name: "Keisha, 19 — JKT",
    handle: "@keisha.wav",
    text: "Jujur ini bikin gue berhenti doomscrolling. Tiap sore cuma dengerin kaset sambil ngopi. Healing banget.",
    product: "REKAM 01",
    rating: 5,
  },
  {
    name: "Bimo, 21 — BDG",
    handle: "@bimoanalog",
    text: "SNAP hasilnya BEDA. Nggak kayak HP yang kelewat tajam. Warm, grain halus, kayak foto nyokap dulu.",
    product: "REKAM 02",
    rating: 5,
  },
  {
    name: "Sasky, 18 — SBY",
    handle: "@sasky.prt",
    text: "PLAY gue bawa ke kampus, semua ngeliatin. Akhirnya tongkrongan nggak semua nunduk liat HP lagi, pada rebutan main.",
    product: "REKAM 03",
    rating: 5,
  },
  {
    name: "Rio Satrio, 20",
    handle: "@rio.mk",
    text: "Keyboardnya... thock-nya terapi. Value untuk harga segini gokil. Solid, berat, nggak kopong.",
    product: "REKAM 04",
    rating: 5,
  },
  {
    name: "Michelle, 22",
    handle: "@chel.pics",
    text: "Estetikanya 1000/10. Meja belajar gue akhirnya nggak kayak gamer RGB alay. Minimal, cakep, timeless.",
    product: "REKAM 01 + 02",
    rating: 5,
  },
  {
    name: "Farrel, 19",
    handle: "@farrel_analog",
    text: "Packagingnya aja udah niat banget. Unboxing kayak iPhone jaman dulu. Berasa beli barang mahal, padahal pelajar-friendly.",
    product: "Bundle",
    rating: 5,
  },
];

const FAQS = [
  {
    q: "Kasetnya masih harus beli terpisah?",
    a: "Setiap REKAM 01 dapet 1 mixtape kosong + 1 kompilasi eksklusif 'Suara Senja' dari musisi indie lokal. Kaset kosong 60 menit cuma Rp 35rb di store kita — jauh lebih murah dari vinyl.",
  },
  {
    q: "Bisa connect ke AirPods / TWS?",
    a: "Bisa! Ada Bluetooth 5.4 transmit + jack 3.5mm kalau kamu mau experience analog full. Latency rendah, jadi nonton film tetep sinkron.",
  },
  {
    q: "Garansi gimana?",
    a: "Garansi 2 tahun full + 30 hari trial. Kalau dalam 30 hari nggak jatuh cinta, balikin aja. Kita ongkirin balik. No drama.",
  },
  {
    q: "Kenapa remaja harus beli teknologi retro?",
    a: "Karena kamu butuh jeda. Teknologi retro bikin kamu lebih intentional — dengerin album full, foto lebih mikir, main game tanpa notifikasi. Fokus balik, kreativitas naik. Plus, estetikanya nggak pasaran.",
  },
  {
    q: "Kapan pre-order Batch 3 dikirim?",
    a: "Batch 3 dikirim 12-18 Desember. Slot terbatas 800 unit. Batch 1 & 2 sold out dalam 48 jam. Kalau lewat, nunggu 3 bulan lagi.",
  },
  {
    q: "Bisa cicilan?",
    a: "Bisa cicilan 0% 12x via Gopay, Shoppeepay, Kredivo. Mulai Rp 108rb/bulan. Pelajar bisa pakai Paylater teman juga.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isIn, setIsIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setIsIn(true);
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, isIn] as const;
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [donateOpen, setDonateOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const [featRef, featIn] = useInView(0.1);
  const [prodRef, prodIn] = useInView(0.1);
  const [benefitRef, benefitIn] = useInView(0.1);
  const [testiRef, testiIn] = useInView(0.05);

  const addToCart = () => {
    setCart((c) => c + 1);
    const btn = document.getElementById("cart-bounce");
    if (btn) {
      btn.classList.add("animate-[ping_0.4s_ease]");
      setTimeout(() => btn.classList.remove("animate-[ping_0.4s_ease]"), 400);
    }
  };

  const DONATION_AMOUNTS = [6000, 12000, 18000, 24000, 36000, 60000];

  const formatIdr = (n: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(n);

  const DonateQR = useMemo(() => {
    const cells: boolean[][] = [];
    for (let r = 0; r < 25; r++) {
      cells[r] = [];
      for (let c = 0; c < 25; c++) {
        const inFinder =
          (r < 7 && c < 7) || (r < 7 && c > 17) || (r > 17 && c < 7);
        const inInner =
          (r > 1 && r < 5 && c > 1 && c < 5) ||
          (r > 1 && r < 5 && c > 19 && c < 23) ||
          (r > 19 && r < 23 && c > 1 && c < 5);
        if (inFinder) {
          cells[r][c] = !inInner;
        } else {
          cells[r][c] = ((r * 31 + c * 17 + (selectedAmount || 0)) % 3) !== 0;
        }
      }
    }
    return (
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {cells.map((row, r) =>
          row.map((filled, c) =>
            filled ? (
              <rect
                key={`${r}-${c}`}
                x={c * 8}
                y={r * 8}
                width="7"
                height="7"
                fill="#141413"
              />
            ) : null
          )
        )}
      </svg>
    );
  }, [selectedAmount]);

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#141413] selection:bg-[#FF5A1F] selection:text-white overflow-x-clip">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,ital,wght:9..144,0..1,600;9..144,1,600&family=Space+Grotesk:wght@400;500;700&display=swap');
        html { scroll-behavior: smooth; }
        body { font-family: "Space Grotesk", "Inter", sans-serif; }
        .display { font-family: "Fraunces", serif; }
        @keyframes float1 { 0%,100% { transform: translate(0,0) rotate(0deg); } 50% { transform: translate(-20px, -30px) rotate(2deg); } }
        @keyframes float2 { 0%,100% { transform: translate(0,0) rotate(0deg); } 50% { transform: translate(20px, -20px) rotate(-2deg); } }
        @keyframes reel { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes tape-move { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes widget-in { from { opacity: 0; transform: translateY(12px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .widget-panel { animation: widget-in 0.2s ease-out; }
      `}</style>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/[0.06] backdrop-blur-[18px] bg-[#FFFCF5]/80">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-[9px] bg-[#141413] text-[#FFFCF5] grid place-items-center font-bold tracking-[-0.02em]">R</div>
              <span className="text-[17px] font-bold tracking-[-0.03em]">REKAM.</span>
              <span className="ml-2 hidden rounded-full bg-[#141413] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white md:inline">Since 1984 — Again</span>
            </div>
            <nav className="hidden items-center gap-7 text-[13px] font-medium tracking-[-0.01em] lg:flex">
              <a href="#produk" className="opacity-70 hover:opacity-100 transition">Produk</a>
              <a href="#filosofi" className="opacity-70 hover:opacity-100 transition">Filosofi</a>
              <a href="#testimoni" className="opacity-70 hover:opacity-100 transition">Testimoni</a>
              <a href="#faq" className="opacity-70 hover:opacity-100 transition">FAQ</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative hidden h-9 w-9 place-items-center rounded-full border border-black/10 bg-white md:grid">
              <span className="text-[13px]">◐</span>
              <span id="cart-bounce" className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[#FF5A1F] text-[11px] font-bold text-white">{cart}</span>
            </button>
            <a href="#pricing" className="hidden rounded-full bg-[#141413] px-5 py-[10px] text-[13px] font-semibold tracking-[-0.01em] text-white transition hover:bg-black md:inline-flex">Dapatkan REKAM</a>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="grid h-9 w-9 place-items-center rounded-full bg-[#141413] text-white lg:hidden">
              <span className="text-lg">{mobileMenu ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="border-t border-black/10 bg-[#FFFCF5] px-6 py-6 lg:hidden">
            <nav className="flex flex-col gap-4 text-[15px] font-medium">
              <a onClick={()=>setMobileMenu(false)} href="#produk">Produk</a>
              <a onClick={()=>setMobileMenu(false)} href="#filosofi">Filosofi</a>
              <a onClick={()=>setMobileMenu(false)} href="#testimoni">Testimoni</a>
              <a onClick={()=>setMobileMenu(false)} href="#faq">FAQ</a>
            </nav>
            <a href="#pricing" className="mt-6 flex w-full justify-center rounded-full bg-[#141413] py-3 text-sm font-semibold text-white">Dapatkan REKAM — Rp 1.299k</a>
          </div>
        )}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#FF5A1F]/20 to-transparent" />
      </header>

      {/* HERO */}
      <section ref={heroRef} className="relative mx-auto max-w-[1280px] px-6 pt-10 lg:px-8 lg:pt-16">
        <div className="absolute left-0 top-[-120px] h-[500px] w-[600px] rounded-full bg-gradient-to-br from-[#FFE871]/60 to-[#FF5A1F]/40 blur-[80px] pointer-events-none" style={{ animation: "float1 9s ease-in-out infinite" }} />
        <div className="absolute right-0 top-[20px] h-[400px] w-[500px] rounded-full bg-gradient-to-br from-[#7BE0FF]/40 to-[#D9F366]/50 blur-[70px] pointer-events-none" style={{ animation: "float2 11s ease-in-out infinite" }} />

        <div className="grid grid-cols-12 gap-8 lg:gap-6">
          {/* LEFT */}
          <div className="col-span-12 lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5A1F]" />
              <span className="text-[11px] font-semibold tracking-widest uppercase">Drop Batch 3 • 214 unit lagi</span>
              <span className="ml-1 hidden rounded-full bg-[#141413] px-2 py-0.5 text-[10px] text-white md:inline">Live — 12 orang checkout</span>
            </div>

            <h1 className="display mt-6 text-[46px] font-[600] leading-[0.88] tracking-[-0.04em] sm:text-[64px] lg:text-[84px]">
              <span className="block">Rasanya</span>
              <span className="block font-[600] italic opacity-90">dulu.</span>
              <span className="block">Kualitasnya</span>
              <span className="block relative">
                <span className="relative z-10">masa depan.</span>
                <span className="absolute bottom-[0.15em] left-0 z-0 h-[0.35em] w-full bg-[#FFE871] -rotate-[1deg]" />
              </span>
            </h1>

            <p className="mt-6 max-w-[48ch] text-[16px] leading-[1.6] text-[#6B6762] lg:text-[18px]">
              REKAM menghidupkan lagi <span className="font-semibold text-[#141413]">walkman, kamera analog, & game handheld</span> — tanpa ribet. Dibuat buat remaja yang bosen sama yang gitu-gitu aja. Lebih fokus, lebih estetik, lebih kamu.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#produk" className="group inline-flex items-center gap-3 rounded-full bg-[#141413] px-7 py-[14px] text-[14px] font-semibold text-white transition hover:bg-black">
                Lihat Koleksi
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-black transition group-hover:translate-x-0.5">↗</span>
              </a>
              <button className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-[13px] text-[14px] font-medium shadow-sm transition hover:bg-black hover:text-white">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#141413] text-white">▶</span> Tonton 40 detik
              </button>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="" className="h-8 w-8 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <div className="text-[13px] leading-tight">
                <div className="flex items-center gap-1 font-semibold"><span>★★★★★</span> <span>4.9/5</span></div>
                <div className="text-[#6B6762]">dari 2.847 remaja di 21 kota</div>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="col-span-12 lg:col-span-6 xl:col-span-6 relative">
            <div className="relative mx-auto aspect-[4/4.6] w-full max-w-[520px] lg:ml-auto">
              {/* Base glow */}
              <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-white to-[#F4EFE6] shadow-[0_30px_80px_rgba(0,0,0,0.12)]" />

              {/* Walkman Device */}
              <div
                className="absolute left-[52%] top-[52%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[28px] bg-[#151515] p-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_20px_50px_rgba(0,0,0,0.35)] transition-transform duration-700"
                style={{ transform: `translate(-50%, -50%) perspective(800px) rotateY(${mousePos.x * 0.15}deg) rotateX(${mousePos.y * -0.15}deg)` }}
              >
                <div className="rounded-[18px] bg-[#1E1E1E] p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-bold tracking-[0.2em] text-white/40">REKAM 01 — MK II</div>
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
                      <span className="h-2 w-2 rounded-full bg-[#FFE871]" />
                      <span className="h-2 w-2 rounded-full bg-[#7BE0FF]" />
                    </div>
                  </div>

                  {/* Cassette window */}
                  <div className="relative mt-4 overflow-hidden rounded-[12px] bg-[#F5F0E8] p-4">
                    <div className="flex justify-between">
                      <div className="text-[9px] font-bold tracking-widest text-black/40">A • 60MIN • MIX</div>
                      <div className="text-[9px] font-bold">REKAM™</div>
                    </div>

                    <div className="mt-3 flex items-center justify-center gap-6">
                      <div className="relative h-[62px] w-[62px] rounded-full bg-[#0F0F0F] p-1 shadow-inner">
                        <div className="h-full w-full rounded-full bg-[#F5F0E8] grid place-items-center">
                          <div className="h-8 w-8 rounded-full bg-[#0F0F0F] grid place-items-center" style={{ animation: "reel 2.2s linear infinite" }}>
                            <div className="h-1 w-5 bg-[#F5F0E8] rounded-full rotate-45" />
                          </div>
                        </div>
                        <div className="pointer-events-none absolute inset-0 rounded-full border border-black/10" />
                      </div>
                      <div className="h-[18px] w-[36px] rounded-[4px] bg-[#0F0F0F]/10 overflow-hidden relative">
                        <div className="absolute inset-y-0 w-1 bg-[#FF5A1F]" style={{ animation: "tape-move 1.2s linear infinite" }} />
                      </div>
                      <div className="relative h-[62px] w-[62px] rounded-full bg-[#0F0F0F] p-1 shadow-inner">
                        <div className="h-full w-full rounded-full bg-[#F5F0E8] grid place-items-center">
                          <div className="h-8 w-8 rounded-full bg-[#0F0F0F] grid place-items-center" style={{ animation: "reel 2.2s linear infinite" }}>
                            <div className="h-1 w-5 bg-[#F5F0E8] rounded-full" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <div className="h-[6px] flex-1 rounded-full bg-black/10" />
                      <div className="h-[6px] flex-1 rounded-full bg-[#FF5A1F]" />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-5 gap-2">
                    <div className="col-span-3 flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                      <div className="h-6 w-6 rounded-full bg-[#FF5A1F] grid place-items-center text-[10px] text-white">❚❚</div>
                      <div className="text-[10px] leading-tight text-white">
                        <div className="opacity-60">Now Playing</div>
                        <div className="font-semibold">Hindia — Secukupnya</div>
                      </div>
                    </div>
                    <div className="col-span-2 rounded-full bg-[#FFE871] grid place-items-center text-[12px] font-bold tracking-tight">VOL 7 — 40H</div>
                  </div>
                </div>

                <div className="mt-3 flex justify-center gap-2">
                  <div className="h-1.5 w-8 rounded-full bg-[#2A2A2A]" />
                  <div className="h-1.5 w-1.5 rounded-full bg-[#2A2A2A]" />
                  <div className="h-1.5 w-1.5 rounded-full bg-[#2A2A2A]" />
                </div>
              </div>

              {/* Glass cards */}
              <div className="absolute left-[-8px] top-[18%] rounded-[16px] border border-white/60 bg-white/70 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.08)]" style={{ transform: `translate3d(${mousePos.x * -0.3}px, ${mousePos.y * -0.2}px, 0)` }}>
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#141413] text-[12px] text-white">🔋</span>
                  <div className="text-[12px] leading-tight">
                    <div className="font-bold tracking-tight">40 Jam Nonstop</div>
                    <div className="text-[11px] text-[#6B6762]">Cas seminggu sekali</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-[12%] right-[-10px] rounded-[16px] border border-white/60 bg-white/80 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.08)]" style={{ transform: `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.3}px, 0)` }}>
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-[10px] bg-[#FF5A1F] grid place-items-center text-white">♫</div>
                  <div className="text-[12px] leading-tight">
                    <div className="font-bold">No Algoritma.</div>
                    <div className="text-[11px] text-[#6B6762]">Dengerin album full</div>
                  </div>
                </div>
                <div className="mt-2 flex gap-[2px]">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div key={i} className="h-3 w-[3px] rounded-full bg-[#141413]" style={{ height: `${4 + Math.sin(i) * 6 + 8}px`, opacity: 0.15 + i * 0.04 }} />
                  ))}
                </div>
              </div>

              <div className="absolute left-1/2 top-[-8px] -translate-x-1/2 rounded-full bg-[#141413] px-4 py-1.5 text-[11px] font-semibold tracking-widest text-white">LIMITED — BATCH 3</div>
            </div>

            <div className="mx-auto mt-6 flex max-w-[420px] items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] shadow-sm border border-black/5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-medium">47 orang lagi liat produk ini</span>
              <span className="opacity-40">•</span>
              <span className="text-[#6B6762]">Gratis ongkir hari ini</span>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="mt-14 border-y border-black/10 bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-4 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-[12px]">
          <span className="font-semibold tracking-widest uppercase opacity-50">Muncul di</span>
          <div className="flex flex-wrap items-center gap-6 opacity-70">
            <span className="font-black tracking-[-0.02em] text-[16px]">TIKTOK SHOP #1</span>
            <span className="font-bold text-[15px]">POPBELLE •</span>
            <span className="font-medium">GADGETIN •</span>
            <span className="font-medium">USS FEED •</span>
            <span className="font-medium">CXO MEDIA</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-[11px]">
            <span className="rounded-full bg-[#FFE871] px-2.5 py-1 font-bold">2.8M views</span>
            <span className="rounded-full bg-[#141413] px-2.5 py-1 font-semibold text-white">12k+ terjual</span>
          </div>
        </div>
        <div className="relative overflow-hidden border-t border-black/5 bg-[#FFFCF5]">
          <div className="flex animate-[marquee_28s_linear_infinite] whitespace-nowrap py-2 text-[11px] tracking-widest uppercase font-medium opacity-60">
            <span className="mx-6">✦ Fokus Tanpa Notifikasi ✦ Estetika Nggak Pasaran ✦ No Doomscrolling ✦ Koleksi, Bukan Konsumsi ✦ Analog Soul, Digital Brain ✦ Dibuat Untuk Remaja ✦</span>
            <span className="mx-6">✦ Fokus Tanpa Notifikasi ✦ Estetika Nggak Pasaran ✦ No Doomscrolling ✦ Koleksi, Bukan Konsumsi ✦ Analog Soul, Digital Brain ✦ Dibuat Untuk Remaja ✦</span>
          </div>
        </div>
      </section>

      {/* FEATURES / FILOSOFI */}
      <section id="filosofi" ref={featRef as any} className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-12 gap-6">
          <div className={`col-span-12 lg:col-span-5 transition-all duration-700 ${featIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
            <div className="inline-flex rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-bold tracking-widest uppercase">Filosofi REKAM</div>
            <h2 className="display mt-4 text-[40px] leading-[0.95] tracking-[-0.03em] lg:text-[54px]">
              Teknologi yang <span className="italic font-[600]">nggak nyuruh</span> kamu terus online.
            </h2>
            <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.6] text-[#6B6762]">Kita desain REKAM kayak barang jaman nyokap bokap dulu — tapi dalemnya modern. No ads. No algorithm. Cuma kamu sama karya.</p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-[13px]">
              <div className="rounded-[16px] bg-white p-4 border border-black/5">
                <div className="text-2xl font-bold tracking-tight">40H+</div>
                <div className="text-[#6B6762]">Baterai rata-rata — ngecas seminggu sekali</div>
              </div>
              <div className="rounded-[16px] bg-[#141413] p-4 text-white">
                <div className="text-2xl font-bold tracking-tight">0</div>
                <div className="opacity-70">Notifikasi. Beneran nol.</div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-12 gap-4">
            {[
              { title: "Analog Soul", desc: "Pre-amp analog, speaker kertas, motor kaset beneran. Hangat, nggak digital-dead.", icon: "◐", color: "bg-[#FFE871]" },
              { title: "Digital Brain", desc: "Bluetooth 5.4, USB-C, storage 32GB, app companion cuma buat transfer — tanpa login.", icon: "◎", color: "bg-[#7BE0FF]" },
              { title: "Timeless Flex", desc: "Aluminium bead-blast, warna matte yang dipilih 847 remaja. Makin lama makin berkarakter.", icon: "⬙", color: "bg-[#FF5A1F] text-white" },
            ].map((f, i) => (
              <div
                key={f.title}
                className={`col-span-12 md:col-span-6 lg:col-span-12 xl:col-span-6 rounded-[24px] border border-black/5 bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.04)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] ${featIn ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}
                style={{ transitionDelay: `${150 + i * 120}ms` }}
              >
                <div className={`grid h-10 w-10 place-items-center rounded-full ${f.color} text-[18px] font-bold`}>{f.icon}</div>
                <h3 className="mt-4 text-[18px] font-bold tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#6B6762]">{f.desc}</p>
                <div className="mt-5 flex items-center gap-2 text-[12px] font-semibold">
                  <span className="h-6 w-6 grid place-items-center rounded-full bg-[#141413] text-white">→</span> Explore
                </div>
              </div>
            ))}

            <div className={`col-span-12 rounded-[24px] bg-[#141413] p-6 text-white relative overflow-hidden transition-all duration-700 ${featIn ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`} style={{ transitionDelay: "500ms" }}>
              <div className="absolute right-0 top-0 h-[180px] w-[260px] rounded-full bg-gradient-to-br from-[#FF5A1F]/40 to-[#FFE871]/20 blur-[30px]" />
              <div className="relative flex items-start justify-between gap-6">
                <div>
                  <div className="text-[13px] font-bold tracking-widest uppercase opacity-60">Sound Lab</div>
                  <h4 className="display mt-2 text-[24px] leading-[1.05]">Nge-mix tape kayak dulu, tapi drag-drop di HP.</h4>
                  <p className="mt-2 text-[13px] opacity-70 max-w-[32ch]">App REKAM (tanpa akun) buat bikin kompilasi, kasih judul tulisan tangan digital, share ke temen lewat NFC tap.</p>
                </div>
                <div className="hidden md:grid h-16 w-16 place-items-center rounded-[16px] bg-white text-[#141413] text-2xl">♪</div>
              </div>
              <div className="mt-6 flex gap-2">
                <div className="h-1 flex-1 rounded-full bg-white/20" />
                <div className="h-1 w-12 rounded-full bg-[#FF5A1F]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section id="produk" ref={prodRef as any} className="bg-white border-y border-black/5">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className={`transition-all duration-700 ${prodIn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-white"><span>●</span> Koleksi 2025</div>
              <h2 className="display mt-4 text-[34px] leading-[0.95] tracking-[-0.03em] lg:text-[52px]">Pilih dunia <span className="italic">lo.</span></h2>
            </div>
            <p className="max-w-[42ch] text-[14px] leading-[1.6] text-[#6B6762]">Semua REKAM bisa mix & match. Beli satu, atau bundle buat meja setup yang langsung jadi pusat tongkrongan.</p>
          </div>

          <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
            {PRODUCTS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setSelectedProduct(idx)}
                className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-[13px] font-semibold tracking-tight transition ${selectedProduct === idx ? "border-[#141413] bg-[#141413] text-white" : "border-black/10 bg-white hover:bg-black/5"}`}
              >
                {p.name} — {p.subtitle} {idx === 0 && "• Best Seller"}
              </button>
            ))}
          </div>

          <div className={`mt-8 grid grid-cols-12 gap-6 rounded-[28px] border border-black/5 bg-[#FFFCF5] p-4 lg:p-8 transition-all duration-700 ${prodIn ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
            {/* Visual */}
            <div className="col-span-12 lg:col-span-6 xl:col-span-7">
              <div className="relative h-full min-h-[420px] overflow-hidden rounded-[20px] bg-[#141413] p-6 lg:min-h-[540px]">
                <div className={`absolute inset-0 bg-gradient-to-br ${PRODUCTS[selectedProduct].accent} opacity-40`} />
                <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "16px 16px" }} />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center justify-between text-white">
                    <div className="text-[11px] font-bold tracking-[0.2em] opacity-60">{PRODUCTS[selectedProduct].name} • {PRODUCTS[selectedProduct].subtitle}</div>
                    <div className="rounded-full bg-white/10 px-3 py-1 text-[11px] backdrop-blur">Edition {selectedProduct + 1}/4</div>
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <div className="relative">
                      <div className="h-[280px] w-[220px] rounded-[20px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.4)] p-3 lg:h-[360px] lg:w-[280px]">
                        <div className="h-full w-full rounded-[14px] bg-[#0F0F0F] p-4 flex flex-col">
                          <div className="flex justify-between text-[10px] text-white/50">
                            <span>REKAM</span><span>● ● ●</span>
                          </div>
                          <div className="mt-6 flex-1 rounded-[10px] bg-[#F5F0E8] p-3 grid place-items-center">
                            <div className="text-center">
                              <div className="mx-auto h-16 w-16 rounded-full bg-[#0F0F0F] grid place-items-center text-white text-xl">
                                {selectedProduct === 0 ? "◐" : selectedProduct === 1 ? "◎" : selectedProduct === 2 ? "◰" : "⌨"}
                              </div>
                              <div className="mt-3 text-[11px] font-bold tracking-widest uppercase">{PRODUCTS[selectedProduct].subtitle}</div>
                              <div className="mt-1 h-1 w-16 mx-auto rounded-full bg-black/10 overflow-hidden">
                                <div className="h-full w-2/3 bg-[#FF5A1F]" />
                              </div>
                            </div>
                          </div>
                          <div className="mt-3 flex gap-2">
                            <div className="h-6 flex-1 rounded-full bg-white/10" />
                            <div className="h-6 w-6 rounded-full bg-[#FFE871]" />
                          </div>
                        </div>
                      </div>
                      <div className="absolute -right-8 -top-6 rotate-3 rounded-[12px] bg-white px-3 py-2 text-[11px] font-bold shadow-xl">{PRODUCTS[selectedProduct].specs[0]}</div>
                      <div className="absolute -left-10 bottom-8 -rotate-2 rounded-[12px] bg-[#141413] px-3 py-2 text-[11px] font-bold text-white shadow-xl">{PRODUCTS[selectedProduct].specs[1]}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {PRODUCTS[selectedProduct].colors.map((c, i) => (
                        <div key={i} className="h-7 w-7 rounded-full border-2 border-white/20" style={{ background: c }} />
                      ))}
                    </div>
                    <div className="text-[11px] text-white/60">3 warna • Aluminium</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="col-span-12 lg:col-span-6 xl:col-span-5 flex flex-col justify-between p-2 lg:p-4">
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-[22px] font-bold tracking-[-0.02em]">{PRODUCTS[selectedProduct].name} <span className="text-[#6B6762] font-medium">{PRODUCTS[selectedProduct].subtitle}</span></h3>
                    <p className="mt-3 max-w-[36ch] text-[14px] leading-[1.6] text-[#6B6762]">{PRODUCTS[selectedProduct].desc}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-bold tracking-widest uppercase opacity-50">Harga</div>
                    <div className="text-[22px] font-bold tracking-[-0.02em]">{PRODUCTS[selectedProduct].price}</div>
                    {PRODUCTS[selectedProduct].oldPrice && <div className="text-[12px] line-through opacity-40">{PRODUCTS[selectedProduct].oldPrice}</div>}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {PRODUCTS[selectedProduct].specs.map(s => (
                    <div key={s} className="rounded-[12px] border border-black/5 bg-white px-3 py-2.5 text-[12px] font-medium">{s}</div>
                  ))}
                </div>

                <div className="mt-6 rounded-[16px] bg-white border border-black/5 p-4">
                  <div className="text-[11px] font-bold tracking-widest uppercase opacity-50 mb-3">Kenapa remaja suka ini</div>
                  <ul className="space-y-2 text-[13px]">
                    <li className="flex gap-2"><span className="text-[#FF5A1F]">✓</span> Nggak bikin mata capek — layar matte anti-glare</li>
                    <li className="flex gap-2"><span className="text-[#FF5A1F]">✓</span> Bikin feeds Instagram / TikTok kamu beda sendiri</li>
                    <li className="flex gap-2"><span className="text-[#FF5A1F]">✓</span> Bisa dipakai 5+ tahun, bukan fast-tech sekali pakai</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button onClick={addToCart} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141413] py-4 text-[14px] font-semibold text-white transition hover:bg-black">
                  Tambah ke Keranjang — {PRODUCTS[selectedProduct].price}
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-black">→</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] text-[#6B6762]">
                  <span>✓ Garansi 2 tahun</span><span>•</span><span>✓ Gratis ongkir</span><span>•</span><span>✓ Balik 30 hari</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section ref={benefitRef as any} className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-12 lg:col-span-6">
            <h2 className={`display text-[36px] leading-[0.95] tracking-[-0.03em] lg:text-[58px] transition-all duration-700 ${benefitIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
              Bukan nostalgia.<br /> Ini <span className="italic">cara baru</span><br /> buat fokus.
            </h2>

            <div className="mt-10 space-y-6">
              {[
                { n: "01", t: "Fokus tanpa dopamine trap", d: "REKAM nggak ada feed. Lo milih mau dengerin apa, motret apa, main apa. Otak istirahat dari endless scroll. Banyak yang bilang nilai naik, ide konten lebih banyak." },
                { n: "02", t: "Jadi pusat perhatian (good way)", d: "Di kafe, kampus, kelas — semua nanya 'itu apa?' Setup REKAM itu conversation starter. Lo beda tanpa harus teriak." },
                { n: "03", t: "Koleksi, bukan konsumsi", d: "Barang fast-tech setahun rusak. REKAM dibikin buat 10 tahun. Aluminium solid, spare part ready, nilai jual second tinggi. Invest, bukan buang duit." },
              ].map((b, i) => (
                <div key={b.n} className={`flex gap-5 border-t border-black/10 pt-6 transition-all duration-700 ${benefitIn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: `${i * 120}ms` }}>
                  <div className="text-[13px] font-bold tracking-widest opacity-40">{b.n}</div>
                  <div>
                    <h4 className="text-[18px] font-bold tracking-[-0.02em]">{b.t}</h4>
                    <p className="mt-2 max-w-[40ch] text-[14px] leading-[1.6] text-[#6B6762]">{b.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className={`col-span-7 rounded-[24px] bg-[#FFE871] p-5 lg:p-7 transition-all duration-700 ${benefitIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} delay-100`}>
                <div className="text-[11px] font-bold tracking-widest uppercase">Tanpa Distraksi</div>
                <div className="mt-6 text-[48px] font-bold tracking-[-0.04em] leading-none">-73%</div>
                <div className="mt-2 text-[13px] leading-tight font-medium">Screen time turun rata-rata setelah 2 minggu pakai REKAM (survey 542 user).</div>
                <div className="mt-6 h-2 w-full rounded-full bg-black/10"><div className="h-full w-[73%] rounded-full bg-[#141413]" /></div>
              </div>
              <div className={`col-span-5 rounded-[24px] bg-[#141413] p-5 text-white transition-all duration-700 ${benefitIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} delay-200`}>
                <div className="grid h-10 w-10 place-items-center rounded-full bg-white/10">♡</div>
                <div className="mt-10 text-[22px] font-bold leading-[1.1]">Buat kreator, bukan scroller.</div>
                <div className="mt-2 text-[12px] opacity-60">Direkomendasi 120+ kreator TikTok</div>
              </div>
              <div className={`col-span-12 rounded-[24px] border border-black/5 bg-white p-6 shadow-[0_16px_40px_rgba(0,0,0,0.06)] flex gap-6 items-center transition-all duration-700 ${benefitIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} delay-300`}>
                <img src="https://i.pravatar.cc/200?img=15" alt="" className="h-20 w-20 rounded-[16px] object-cover" />
                <div>
                  <div className="text-[13px] font-bold">"Akhirnya ada brand yang ngerti remaja butuh jeda, bukan tambahan notif"</div>
                  <div className="mt-2 text-[12px] text-[#6B6762]">— Aiko, 20, Mahasiswi Desain — pakai REKAM 01 + 02</div>
                  <div className="mt-3 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => <span key={i} className="text-[12px] text-[#FF5A1F]">★</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimoni" ref={testiRef as any} className="bg-[#141413] text-[#FFFCF5] rounded-[32px] mx-3 lg:mx-6">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={`display text-[32px] leading-[0.95] tracking-[-0.03em] lg:text-[48px] transition-all duration-700 ${testiIn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>Remaja lain udah switch.<br /> Kata mereka?</h2>
            <div className="flex items-center gap-3 text-[12px]">
              <span className="rounded-full bg-white/10 px-3 py-1.5 backdrop-blur">★ 4.9/5 dari 2.847 ulasan</span>
              <span className="hidden md:inline opacity-60">Autentik • Tanpa filter • Tanpa endorse palsu</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-12 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className={`col-span-12 md:col-span-6 lg:col-span-4 rounded-[20px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl transition-all duration-700 hover:bg-white/[0.09] hover:-translate-y-1 ${testiIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="" className="h-9 w-9 rounded-full object-cover" />
                    <div className="leading-tight">
                      <div className="text-[13px] font-bold tracking-tight">{t.name}</div>
                      <div className="text-[11px] opacity-60">{t.handle}</div>
                    </div>
                  </div>
                  <div className="text-[10px] rounded-full bg-white/10 px-2 py-1">{t.product}</div>
                </div>
                <p className="mt-4 text-[14px] leading-[1.5] opacity-90">“{t.text}”</p>
                <div className="mt-4 flex gap-1 text-[#FFE871] text-[12px]">{"★★★★★".slice(0, t.rating)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex rounded-full bg-[#141413] px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-white">Harga Pelajar-Friendly</div>
          <h2 className="display mt-4 text-[36px] leading-[0.9] tracking-[-0.03em] lg:text-[52px]">Mulai dari kaset.<br /> Koleksi pelan-pelan.</h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[14px] leading-[1.6] text-[#6B6762]">Nggak harus langsung semua. Mulai dari satu yang paling kamu butuhin. Upgrade kapan aja — semua compatible.</p>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-5 items-stretch">
          {/* Basic */}
          <div className="col-span-12 lg:col-span-4 rounded-[24px] border border-black/10 bg-white p-7">
            <div className="text-[12px] font-bold tracking-widest uppercase opacity-40">Starter</div>
            <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em]">Satu REKAM pilihanmu</h3>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-[34px] font-bold tracking-[-0.03em]">Rp 1.149k</span>
              <span className="mb-2 text-[12px] opacity-50">cicilan 108k/bulan</span>
            </div>
            <ul className="mt-6 space-y-3 text-[13px]">
              <li className="flex gap-2"><span>✓</span> 1 device (pilih 01-04)</li>
              <li className="flex gap-2"><span>✓</span> Kabel + aksesori basic</li>
              <li className="flex gap-2"><span>✓</span> Garansi 2 tahun</li>
              <li className="flex gap-2 opacity-40"><span>✕</span> Tanpa mixtape eksklusif</li>
            </ul>
            <a href="#" className="mt-8 flex w-full justify-center rounded-full border border-black/10 py-3 text-[14px] font-semibold hover:bg-black hover:text-white transition">Pilih Starter</a>
          </div>

          {/* Popular */}
          <div className="col-span-12 lg:col-span-4 rounded-[24px] bg-[#141413] p-[1.5px] shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
            <div className="rounded-[22.5px] bg-[#141413] p-7 text-white h-full flex flex-col">
              <div className="flex items-center justify-between">
                <div className="text-[12px] font-bold tracking-widest uppercase opacity-60">Paling Laku</div>
                <span className="rounded-full bg-[#FF5A1F] px-3 py-1 text-[11px] font-bold text-white">HEMAT 500K</span>
              </div>
              <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em]">Duo Focus Kit</h3>
              <p className="mt-2 text-[13px] opacity-70">Walkman + salah satu (Snap/Play/Ketik). Kombinasi paling dipilih pelajar.</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="text-[34px] font-bold tracking-[-0.03em]">Rp 2.199k</span>
                <span className="mb-2 text-[12px] line-through opacity-40">Rp 2.7jt</span>
              </div>
              <div className="mt-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px]">🔥 312 orang beli minggu ini</div>
              <ul className="mt-6 space-y-3 text-[13px]">
                <li className="flex gap-2"><span className="text-[#FFE871]">✓</span> 2 device + matching colors</li>
                <li className="flex gap-2"><span className="text-[#FFE871]">✓</span> 2 mixtape eksklusif + pouch canvas</li>
                <li className="flex gap-2"><span className="text-[#FFE871]">✓</span> Priority support via DM</li>
                <li className="flex gap-2"><span className="text-[#FFE871]">✓</span> Free workshop analog (online)</li>
              </ul>
              <button onClick={addToCart} className="mt-auto pt-8 flex w-full justify-center rounded-full bg-white py-3.5 text-[14px] font-bold text-black hover:bg-[#FFE871] transition">Ambil Duo — Hemat 500k</button>
              <div className="mt-3 text-center text-[11px] opacity-50">Sisa 46 slot batch 3</div>
            </div>
          </div>

          {/* Archive */}
          <div className="col-span-12 lg:col-span-4 rounded-[24px] border border-[#FF5A1F]/20 bg-[#FFFBF0] p-7">
            <div className="text-[12px] font-bold tracking-widest uppercase text-[#FF5A1F]">Full Setup</div>
            <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em]">Archive Bundle</h3>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-[34px] font-bold tracking-[-0.03em]">Rp 4.299k</span>
              <span className="mb-2 text-[12px] line-through opacity-40">Rp 5.5jt</span>
            </div>
            <ul className="mt-6 space-y-3 text-[13px]">
              <li className="flex gap-2"><span>✓</span> Semua 4 REKAM + display rack kayu</li>
              <li className="flex gap-2"><span>✓</span> 10 mixtape + film 20x</li>
              <li className="flex gap-2"><span>✓</span> Lifetime service + undangan launch</li>
              <li className="flex gap-2"><span>✓</span> Nama kamu di web REKAM Hall of Fame</li>
            </ul>
            <a href="#" className="mt-8 flex w-full justify-center rounded-full bg-[#141413] py-3 text-[14px] font-semibold text-white hover:bg-black transition">Koleksi Lengkap</a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 text-[12px] text-[#6B6762]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/5 px-3 py-1"><span className="h-4 w-4 rounded-full bg-black text-white grid place-items-center text-[10px]">✓</span> Cicilan 0% 12x</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/5 px-3 py-1"><span className="h-4 w-4 rounded-full bg-black text-white grid place-items-center text-[10px]">✓</span> COD s/d kosan</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/5 px-3 py-1"><span className="h-4 w-4 rounded-full bg-black text-white grid place-items-center text-[10px]">✓</span> Gratis retur 30 hari</span>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-black/5 bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8 lg:py-24 grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <div className="inline-flex rounded-full border border-black/10 bg-[#FFFCF5] px-3 py-1 text-[11px] font-bold tracking-widest uppercase">FAQ</div>
            <h2 className="display mt-4 text-[32px] leading-[0.95] tracking-[-0.03em] lg:text-[44px]">Pertanyaan yang sering ditanyain anak tongkrongan.</h2>
            <div className="mt-6 rounded-[16px] bg-[#FFFCF5] p-4 border border-black/5 flex gap-3">
              <img src="https://i.pravatar.cc/100?img=12" alt="" className="h-10 w-10 rounded-full" />
              <div className="text-[13px] leading-[1.4]">
                <div className="font-bold">Tanya langsung ke tim REKAM?</div>
                <div className="text-[#6B6762]">DM Instagram @rekam.id — balesnya cepet, biasanya <span className="font-semibold text-black">under 10 menit</span>.</div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="divide-y divide-black/10 rounded-[20px] border border-black/10 bg-[#FFFCF5] overflow-hidden">
              {FAQS.map((f, i) => (
                <button
                  key={i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full text-left p-6 lg:p-7 flex justify-between gap-6 hover:bg-white transition"
                >
                  <div className="flex-1">
                    <div className="text-[15px] font-bold tracking-[-0.01em] lg:text-[16px]">{f.q}</div>
                    <div className={`grid transition-all duration-300 ${openFaq === i ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <p className="text-[13px] leading-[1.6] text-[#6B6762] pr-6">{f.a}</p>
                      </div>
                    </div>
                  </div>
                  <span className={`grid h-8 w-8 place-items-center rounded-full border transition ${openFaq === i ? "bg-[#141413] text-white border-[#141413] rotate-45" : "bg-white border-black/10"}`}>+</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-3 py-6 lg:px-6">
          <div className="relative overflow-hidden rounded-[28px] bg-[#141413] px-6 py-12 lg:px-16 lg:py-20">
            <div className="absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full bg-[#FF5A1F] blur-[80px] opacity-40" />
            <div className="absolute -left-20 -bottom-40 h-[500px] w-[500px] rounded-full bg-[#FFE871] blur-[90px] opacity-30" />
            <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-white/10 to-transparent blur-[50px]" />

            <div className="relative grid grid-cols-12 gap-10 items-center">
              <div className="col-span-12 lg:col-span-7">
                <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-white">Batch 3 — Dikirim Desember</div>
                <h2 className="display mt-5 text-[38px] font-[600] leading-[0.9] tracking-[-0.04em] text-white lg:text-[64px]">
                  Siap balik ke<br /> masa <span className="italic font-[600] text-[#FFE871]">depan?</span>
                </h2>
                <p className="mt-5 max-w-[44ch] text-[14px] leading-[1.6] text-white/70 lg:text-[16px]">Join 12 ribu remaja yang udah switch. Tanpa algoritma. Tanpa distraksi. Cuma lo, musik, foto, dan rasa puas bikin sesuatu yang nyata.</p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#pricing" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-bold text-black transition hover:bg-[#FFE871]">
                    Dapatkan REKAM Sekarang
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-black text-white">↗</span>
                  </a>
                  <div className="flex items-center gap-2 text-[12px] text-white/60">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> 214 unit lagi • Gratis ongkir hari ini
                  </div>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-5">
                <div className="rounded-[20px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                  <div className="flex items-center justify-between text-white">
                    <div className="text-[12px] font-bold tracking-widest uppercase opacity-60">Checkout Kilat</div>
                    <div className="text-[11px] rounded-full bg-white/10 px-2 py-1">SSL Secure</div>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="rounded-[12px] bg-white p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-[10px] bg-[#141413] grid place-items-center text-white">◐</div>
                        <div className="leading-tight">
                          <div className="text-[13px] font-bold">REKAM 01 — WALKMAN</div>
                          <div className="text-[11px] opacity-60">Orange Matte • Free Pouch</div>
                        </div>
                      </div>
                      <div className="text-[13px] font-bold">Rp 1.299k</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input placeholder="Email kamu" className="rounded-full bg-white/10 px-4 py-3 text-[13px] text-white placeholder:text-white/40 outline-none border border-white/10 focus:border-white/30" />
                      <input placeholder="No WA" className="rounded-full bg-white/10 px-4 py-3 text-[13px] text-white placeholder:text-white/40 outline-none border border-white/10 focus:border-white/30" />
                    </div>
                    <button onClick={addToCart} className="w-full rounded-full bg-[#FF5A1F] py-3.5 text-[14px] font-bold text-white hover:bg-[#ff6a33] transition">Pesan Sekarang — 2 Menit Beres</button>
                    <div className="text-center text-[11px] text-white/50">Bayar nanti bisa COD • Garansi 2 tahun • Balik 30 hari</div>
                  </div>
                  <div className="mt-5 flex justify-center gap-2 opacity-60">
                    <div className="h-5 w-8 rounded-[4px] bg-white/20" />
                    <div className="h-5 w-8 rounded-[4px] bg-white/20" />
                    <div className="h-5 w-8 rounded-[4px] bg-white/20" />
                    <div className="h-5 w-8 rounded-[4px] bg-white/20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/5 bg-[#FFFCF5]">
        <div className="mx-auto max-w-[1280px] px-6 py-12 lg:px-8 lg:py-16">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 lg:col-span-5">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-[9px] bg-[#141413] text-[#FFFCF5] grid place-items-center font-bold">R</div>
                <span className="text-[17px] font-bold tracking-[-0.03em]">REKAM.</span>
              </div>
              <p className="mt-4 max-w-[32ch] text-[13px] leading-[1.6] text-[#6B6762]">Teknologi retro buat remaja yang pengen fokus, estetik, dan nggak ikut arus. Dibuat di Bandung, dipakai di seluruh Indonesia.</p>
              <div className="mt-6 flex gap-2">
                <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-[14px]">IG</a>
                <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-[14px]">TT</a>
                <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-[14px]">YT</a>
              </div>
            </div>
            <div className="col-span-6 lg:col-span-2">
              <div className="text-[11px] font-bold tracking-widest uppercase opacity-40">Produk</div>
              <ul className="mt-4 space-y-2.5 text-[13px] font-medium">
                <li><a className="hover:opacity-60" href="#">REKAM 01 Walkman</a></li>
                <li><a className="hover:opacity-60" href="#">REKAM 02 Snap</a></li>
                <li><a className="hover:opacity-60" href="#">REKAM 03 Play</a></li>
                <li><a className="hover:opacity-60" href="#">REKAM 04 Ketik</a></li>
                <li><a className="hover:opacity-60" href="#">Aksesoris & Kaset</a></li>
              </ul>
            </div>
            <div className="col-span-6 lg:col-span-2">
              <div className="text-[11px] font-bold tracking-widest uppercase opacity-40">Bantuan</div>
              <ul className="mt-4 space-y-2.5 text-[13px] font-medium">
                <li><a className="hover:opacity-60" href="#">Pengiriman & Retur</a></li>
                <li><a className="hover:opacity-60" href="#">Garansi</a></li>
                <li><a className="hover:opacity-60" href="#">FAQ</a></li>
                <li><a className="hover:opacity-60" href="#">Kontak</a></li>
                <li><a className="hover:opacity-60" href="#">Status Order</a></li>
              </ul>
            </div>
            <div className="col-span-12 lg:col-span-3">
              <div className="rounded-[16px] bg-white p-4 border border-black/5">
                <div className="text-[12px] font-bold tracking-tight">Dapet mixtape tiap bulan?</div>
                <p className="mt-1 text-[12px] text-[#6B6762] leading-[1.4]">Join list. Kita kirim kurasi lagu + tips analog. No spam, janji.</p>
                <div className="mt-3 flex gap-2">
                  <input placeholder="email kamu" className="flex-1 rounded-full border border-black/10 bg-[#FFFCF5] px-4 py-2 text-[12px] outline-none focus:border-black/30" />
                  <button className="rounded-full bg-[#141413] px-4 py-2 text-[12px] font-semibold text-white">Join</button>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-black/5 pt-6 text-[11px] text-[#6B6762] md:flex-row md:items-center md:justify-between">
            <div>© 2025 REKAM LABS • PT Suara Masa Depan • Bandung, Indonesia • Dibuat dengan rindu sama 90s.</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-black">Privacy</a>
              <a href="#" className="hover:text-black">Syarat</a>
              <a href="#" className="hover:text-black">Karir — we're hiring</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating mobile CTA */}
      <div className="fixed bottom-4 left-1/2 z-40 w-[92%] max-w-[420px] -translate-x-1/2 rounded-full border border-black/10 bg-[#141413] p-2 shadow-[0_20px_40px_rgba(0,0,0,0.25)] md:hidden flex items-center justify-between">
        <div className="pl-4 text-white">
          <div className="text-[12px] font-bold leading-none">REKAM mulai Rp 1.149k</div>
          <div className="text-[11px] opacity-60">214 unit lagi — free ongkir</div>
        </div>
        <a href="#pricing" className="rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-black">Beli</a>
      </div>

      {/* Trakteer-style Floating Widget */}
      <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6 flex flex-col items-end">
        {donateOpen && (
          <div className="mb-3 w-[320px] max-w-[calc(100vw-40px)] rounded-2xl border border-black/10 bg-white p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)] widget-panel">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-[14px] font-bold">Dukung REKAM</h4>
                <p className="text-[11px] leading-tight text-[#6B6762] mt-1">
                  Web app ini gratis &amp; bebas iklan. Kopi kecil, server tetap jalan.
                </p>
              </div>
              <button
                onClick={() => {
                  setDonateOpen(false);
                  setSelectedAmount(null);
                }}
                className="h-7 w-7 shrink-0 rounded-full border border-black/10 flex items-center justify-center text-[12px] hover:bg-black/5 transition"
              >
                ✕
              </button>
            </div>

            <div className="mt-4">
              <div className="text-[10px] font-bold tracking-widest uppercase opacity-40 mb-2">
                Pilih Nominal
              </div>
              <div className="grid grid-cols-3 gap-2">
                {DONATION_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setSelectedAmount(amt)}
                    className={`rounded-full border py-2 text-[12px] font-semibold transition ${
                      selectedAmount === amt
                        ? "border-[#141413] bg-[#141413] text-white"
                        : "border-black/10 bg-white hover:bg-black/5"
                    }`}
                  >
                    {formatIdr(amt)}
                  </button>
                ))}
              </div>
            </div>

            {selectedAmount && (
              <div className="mt-4 pt-4 border-t border-black/5 flex flex-col items-center gap-3">
                <div className="text-[11px] font-medium text-[#6B6762]">
                  Scan QR untuk traktir
                </div>
                <div className="w-36 h-36 bg-[#FFFCF5] border border-black/5 rounded-xl p-2">
                  {DonateQR}
                </div>
                <div className="text-center">
                  <div className="text-[13px] font-bold">
                    {formatIdr(selectedAmount)}
                  </div>
                  <div className="text-[10px] text-[#6B6762]">
                    Atau klik tombol di bawah
                  </div>
                </div>
                <a
                  href={`https://trakteer.id/perpus_opera/donate?amount=${selectedAmount}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-full bg-[#FF5A1F] py-2.5 text-[13px] font-bold text-white text-center hover:bg-[#ff6a33] transition"
                >
                  Traktir via Trakteer
                </a>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
              <a
                href="https://github.com/guediperpustakaan-cpu/premium-retro-tech-landing-page-2-"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-[#6B6762] hover:text-black underline underline-offset-2"
              >
                Download Source Code
              </a>
              <span className="text-[10px] text-[#6B6762]">
                Open Source by MZF — 2026
              </span>
            </div>
          </div>
        )}

        <button
          onClick={() => setDonateOpen(!donateOpen)}
          className="h-14 w-14 rounded-full bg-[#141413] text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center justify-center hover:scale-105 transition-transform"
          title="Kopi untuk REKAM"
        >
          <span className="text-2xl">☕</span>
        </button>
      </div>
    </div>
  );
}
