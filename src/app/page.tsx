import Link from "next/link";

type Model = {
  name: string;
  author: string;
  description: string;
  category: string;
  runs: string;
  gradient: string;
  emoji: string;
};

const featured: Model[] = [
  {
    name: "flux-pro/1.1-ultra",
    author: "black-forest-labs",
    description:
      "Üst düzey foto-gerçekçi görsel üretimi. 4K çıktı, 1 sn'de render.",
    category: "text-to-image",
    runs: "12.4M",
    gradient: "from-violet-500/30 via-fuchsia-500/20 to-rose-500/30",
    emoji: "✨",
  },
  {
    name: "veo-3 / fast",
    author: "google",
    description:
      "Sinematik video üretimi, ses ile birlikte. 8 sn'lik HD klipler.",
    category: "text-to-video",
    runs: "3.2M",
    gradient: "from-sky-500/30 via-cyan-500/20 to-emerald-500/30",
    emoji: "🎬",
  },
  {
    name: "kling-video / v2.1",
    author: "kuaishou",
    description: "Hızlı, tutarlı görüntü-video dönüşümü ve hareket transferi.",
    category: "image-to-video",
    runs: "5.8M",
    gradient: "from-amber-500/30 via-orange-500/20 to-rose-500/30",
    emoji: "🎞️",
  },
  {
    name: "minimax/speech-02",
    author: "minimax",
    description:
      "Doğal duygu kontrollü ses sentezi. 30+ dil, 100+ ses karakteri.",
    category: "text-to-speech",
    runs: "1.9M",
    gradient: "from-emerald-500/30 via-teal-500/20 to-sky-500/30",
    emoji: "🎙️",
  },
  {
    name: "ideogram / v3",
    author: "ideogram",
    description: "Tipografi ve poster tasarımı için optimize, doğru metin.",
    category: "text-to-image",
    runs: "4.1M",
    gradient: "from-pink-500/30 via-rose-500/20 to-orange-500/30",
    emoji: "🖼️",
  },
  {
    name: "whisper-large / v3",
    author: "openai",
    description: "Çok dilli, gürültü dirençli konuşma tanıma. 100+ dil desteği.",
    category: "speech-to-text",
    runs: "8.6M",
    gradient: "from-indigo-500/30 via-violet-500/20 to-fuchsia-500/30",
    emoji: "🗣️",
  },
];

const categories = [
  { label: "Tümü", count: "640+" },
  { label: "text-to-image", count: "118" },
  { label: "image-to-video", count: "42" },
  { label: "text-to-video", count: "27" },
  { label: "text-to-speech", count: "31" },
  { label: "speech-to-text", count: "14" },
  { label: "image-to-image", count: "63" },
  { label: "training", count: "19" },
];

const pillars = [
  {
    title: "Geliştir",
    desc: "Hazır model API'leri ile dakikalar içinde prototipten üretime. Tek istemci, tek faturalandırma.",
    bullet: ["640+ optimize edilmiş model", "REST + WebSocket + SSE", "Türkçe ve EN belgeler"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5 text-violet-300">
        <path
          d="M9 7l-5 5 5 5M15 7l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Yayına Al",
    desc: "Sunucusuz GPU üzerinde otomatik ölçeklendirme. Trafik 0'dan 10K rps'ye akışkan.",
    bullet: ["p50 120 ms gecikme", "Bölgesel yönlendirme", "Sıfır soğuk başlangıç"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5 text-fuchsia-300">
        <path
          d="M3 12h6l2-6 4 12 2-6h4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Eğit",
    desc: "Kendi LoRA ve fine-tune'larını birkaç tıkla; özel kümeler veya rezerve GPU'lar.",
    bullet: ["Tek tıkla LoRA", "H100 / B200 kümeleri", "Versiyon ve A/B testi"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5 text-rose-300">
        <path
          d="M12 3v18M3 12h18M5 5l14 14M19 5L5 19"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const whyFeatures = [
  {
    label: "Hız",
    title: "Donanıma yakın inference",
    desc: "Özel CUDA çekirdekleri ve dikey ölçekli optimizasyonlarla rakip platformlardan 3-5× daha hızlı yanıt.",
    metric: "120ms",
    metricLabel: "ortalama p50 gecikme",
  },
  {
    label: "Esneklik",
    title: "Tek API, yüzlerce model",
    desc: "Görsel, video, ses, metin — hepsi aynı SDK ile. Modeller arası geçiş tek satır kod.",
    metric: "640+",
    metricLabel: "üretime hazır model",
  },
  {
    label: "Maliyet",
    title: "Çağrı başına şeffaf fiyat",
    desc: "Saatlik GPU kirası yok. Yalnızca işlenen istek başına ödeme, kotalar dakikalık.",
    metric: "%70",
    metricLabel: "tipik tasarruf oranı",
  },
  {
    label: "Geliştirici",
    title: "Bir akşamda canlıya",
    desc: "Tek satırlık SDK kurulumu, otomatik tip üretimi, OpenAPI uyumu, canlı playground.",
    metric: "5 dk",
    metricLabel: "ilk istekten yanıta",
  },
];

const enterpriseFeatures = [
  {
    title: "SOC 2 Tip II",
    desc: "Bağımsız denetim raporu, sürekli izleme, olay müdahale planı.",
  },
  {
    title: "SSO + SCIM",
    desc: "Okta, Azure AD, Google Workspace ile takım yönetimi otomatik.",
  },
  {
    title: "Özel uç noktalar",
    desc: "VPC içinde tek kiracılı GPU dağıtımı, müşteri verisi platformdan dışarı çıkmaz.",
  },
  {
    title: "Bölge yerleştirme",
    desc: "AB, ABD ve Asya-Pasifik bölgelerinde veri ikametgâhı garantisi.",
  },
  {
    title: "Denetim günlükleri",
    desc: "Her API çağrısı için değiştirilemez kayıt, SIEM'lere webhook ile akış.",
  },
  {
    title: "Kurumsal SLA",
    desc: "%99.99 uptime taahhüdü, 24/7 nöbet, atanmış çözüm ortağı.",
  },
];

const testimonials = [
  {
    quote:
      "Görsel üretim altyapımızı api.ai'a taşıdığımızdan beri kullanıcı bekleme süresi yarıdan aza indi. Aynı dönemde GPU faturamız üçte bir.",
    name: "Selin Tezcan",
    role: "CTO, Lumen Studio",
    avatar: "selin",
  },
  {
    quote:
      "Tek bir SDK üzerinden onlarca modeli A/B test ediyoruz. Yeni model çıktığı gün üretimde olabiliyoruz, bu rakipsiz bir hız.",
    name: "Onur Akın",
    role: "Co-founder, Karbon",
    avatar: "onur",
  },
  {
    quote:
      "Topluluk Akışı sayesinde ekibimiz başkalarının prompt'larından öğreniyor. Saatlerce süren brainstorm artık 10 dakika.",
    name: "Ece Bayrak",
    role: "Tasarım Lideri, Pixelforge",
    avatar: "ece",
  },
];

const useCases = [
  {
    title: "Yaratıcı stüdyolar",
    desc: "Kampanya görselleri, storyboard, sinematik kliplerin saniyeler içinde üretimi.",
    emoji: "🎨",
  },
  {
    title: "E-ticaret",
    desc: "Ürün fotoğrafları, varyant üretimi, model değişimi ve arka plan rötuşu.",
    emoji: "🛍️",
  },
  {
    title: "Oyun & XR",
    desc: "Konsept sanatı, doku üretimi, NPC sesi, prosedürel asset jenerasyonu.",
    emoji: "🎮",
  },
  {
    title: "Eğitim",
    desc: "Kişiselleştirilmiş içerik, dublajlı dersler, çoklu dil senaryoları.",
    emoji: "🎓",
  },
];

export default function Home() {
  return (
    <div className="pt-14 md:pt-0">
      {/* Top bar */}
      <header className="sticky top-0 z-10 border-b border-white/5 bg-background/70 backdrop-blur">
        <div className="flex h-16 items-center gap-3 px-5 md:px-8">
          <div className="relative flex-1 max-w-2xl">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
            >
              <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M20 20l-4.5-4.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              placeholder="Model, kategori veya yazar ara..."
              className="w-full h-10 rounded-lg border border-white/10 bg-white/[0.03] pl-9 pr-16 text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/40 focus:bg-white/[0.05]"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-zinc-400">
              ⌘K
            </kbd>
          </div>
          <div className="hidden lg:flex items-center gap-1 text-sm text-zinc-400">
            <Link
              href="/docs"
              className="px-3 py-2 hover:text-white rounded-md hover:bg-white/[0.04]"
            >
              Belgeler
            </Link>
            <Link
              href="/pricing"
              className="px-3 py-2 hover:text-white rounded-md hover:bg-white/[0.04]"
            >
              Fiyatlar
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div
          className="absolute inset-0 -z-10 opacity-60"
          style={{
            background:
              "radial-gradient(60% 60% at 30% 20%, rgba(167,139,250,0.18), transparent 60%), radial-gradient(50% 50% at 80% 30%, rgba(244,114,182,0.16), transparent 60%)",
          }}
        />
        <div className="px-5 md:px-8 pt-12 pb-14 md:pt-20 md:pb-20 max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Yeni: Akış sekmesi yayında
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
            Üretken AI&apos;ı{" "}
            <span className="gradient-text">saniyeler içinde</span>
            <br className="hidden md:block" /> üretime alın.
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-zinc-400">
            api.ai, görüntü, video, ses ve metin üretimi için optimize edilmiş
            yüzlerce modele tek bir API üzerinden erişim sağlar. Düşük
            gecikme, açık fiyat, gerçek ölçek.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/playground"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-zinc-200"
            >
              Playground&apos;u dene
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 hover:bg-white/[0.06]"
            >
              API belgeleri
            </Link>
            <Link
              href="/akis"
              className="inline-flex items-center gap-2 rounded-lg border border-violet-400/30 bg-violet-500/10 px-4 py-2.5 text-sm text-violet-200 hover:bg-violet-500/15"
            >
              Akışı keşfet
              <span className="rounded-full bg-violet-400/20 px-1.5 py-0.5 text-[10px] uppercase tracking-wide">
                Yeni
              </span>
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              ["640+", "model"],
              ["120 ms", "p50 gecikme"],
              ["99.99%", "uptime"],
              ["18M+", "günlük çağrı"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="text-2xl font-semibold tracking-tight text-white">
                  {value}
                </dt>
                <dd className="text-xs uppercase tracking-wider text-zinc-500 mt-1">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Categories */}
      <section className="px-5 md:px-8 pt-12">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-medium tracking-tight">Öne çıkan modeller</h2>
          <Link
            href="/models"
            className="text-sm text-zinc-400 hover:text-white"
          >
            Tümünü gör →
          </Link>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((c, i) => (
            <button
              key={c.label}
              className={[
                "shrink-0 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                i === 0
                  ? "bg-white text-black"
                  : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.06]",
              ].join(" ")}
            >
              {c.label}
              <span className="text-zinc-500 text-xs">{c.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Model grid */}
      <section className="px-5 md:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((m) => (
            <article
              key={m.name}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-card hover:border-white/20 transition-colors"
            >
              <div className={`relative h-44 bg-gradient-to-br ${m.gradient}`}>
                <div className="absolute inset-0 grid place-items-center text-5xl opacity-90">
                  <span>{m.emoji}</span>
                </div>
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur px-2 py-1 text-[11px] text-zinc-200 ring-1 ring-white/10">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  hazır
                </div>
                <div className="absolute top-3 right-3 rounded-full bg-black/40 backdrop-blur px-2 py-1 text-[11px] text-zinc-200 ring-1 ring-white/10">
                  {m.category}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs text-zinc-500 truncate">
                      {m.author}
                    </div>
                    <div className="font-medium text-zinc-100 truncate">
                      {m.name}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-zinc-500">çalıştırma</div>
                    <div className="text-sm font-medium text-zinc-200">
                      {m.runs}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-zinc-400 line-clamp-2">
                  {m.description}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <Link
                    href="/playground"
                    className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 px-2.5 py-1.5 text-xs text-zinc-200"
                  >
                    Dene
                  </Link>
                  <Link
                    href="/docs"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-white/[0.05]"
                  >
                    API
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Three pillars */}
      <section className="border-t border-white/5 px-5 md:px-8 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-violet-300/80">
            Platform
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Geliştir, yayına al, eğit — hepsi tek yerde.
          </h2>
          <p className="mt-3 text-zinc-400">
            api.ai üç katmandan oluşur: hazır model API'leri, sunucusuz GPU
            çalıştırması ve özel eğitim altyapısı. Aynı SDK ile hepsi.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-white/10 bg-card p-6 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="size-9 grid place-items-center rounded-md bg-white/[0.04] ring-1 ring-white/10">
                  {p.icon}
                </span>
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              </div>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {p.desc}
              </p>
              <ul className="mt-4 space-y-2">
                {p.bullet.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-sm text-zinc-300"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="size-4 mt-0.5 text-violet-300 shrink-0"
                    >
                      <path
                        d="M5 12l5 5L20 7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Why api.ai */}
      <section className="border-t border-white/5 px-5 md:px-8 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-fuchsia-300/80">
            Neden api.ai?
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Hız, esneklik, maliyet ve geliştirici deneyimi —{" "}
            <span className="gradient-text">tek platformda</span>.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {whyFeatures.map((f) => (
            <article
              key={f.title}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-6 md:p-8 hover:border-white/20 transition-colors"
            >
              <span className="text-[11px] uppercase tracking-[0.16em] text-violet-300/80">
                {f.label}
              </span>
              <h3 className="mt-2 text-xl md:text-2xl font-semibold tracking-tight text-white">
                {f.title}
              </h3>
              <p className="mt-3 text-sm md:text-base text-zinc-400 leading-relaxed max-w-md">
                {f.desc}
              </p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl md:text-4xl font-semibold gradient-text">
                  {f.metric}
                </span>
                <span className="text-xs text-zinc-500">{f.metricLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Code example */}
      <section className="border-t border-white/5 px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-emerald-300/80">
              Geliştirici deneyimi
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              Bir satır kurulum, beş satır üretim.
            </h2>
            <p className="mt-3 text-zinc-400 max-w-md">
              Resmi SDK'ler TypeScript, Python ve Go için tip güvenli, tüm
              modeller için otomatik üretiliyor. Akış (streaming), batch ve
              webhook tek API.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
              {["TypeScript", "Python", "Go", "Swift", "Kotlin"].map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-zinc-300"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-zinc-200"
              >
                Hızlı başlangıç
              </Link>
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 hover:bg-white/[0.06]"
              >
                Playground
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-rose-500/20 blur-2xl -z-10" />
            <div className="rounded-xl border border-white/10 bg-[#0c0c10] overflow-hidden shadow-2xl shadow-black/40">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
                <span className="size-2.5 rounded-full bg-rose-500/70" />
                <span className="size-2.5 rounded-full bg-amber-400/70" />
                <span className="size-2.5 rounded-full bg-emerald-500/70" />
                <span className="ml-2 text-[11px] text-zinc-500">
                  app/route.ts
                </span>
                <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-zinc-400">
                  TypeScript
                </span>
              </div>
              <pre className="px-5 py-4 text-[13px] leading-relaxed font-mono text-zinc-200 overflow-x-auto no-scrollbar">
                <code>
                  <span className="text-violet-300">import</span>{" "}
                  <span className="text-zinc-200">{"{ apiAi }"}</span>{" "}
                  <span className="text-violet-300">from</span>{" "}
                  <span className="text-emerald-300">&quot;@api.ai/sdk&quot;</span>;
                  {"\n\n"}
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-sky-300">result</span>{" "}
                  <span className="text-zinc-500">=</span>{" "}
                  <span className="text-violet-300">await</span>{" "}
                  <span className="text-sky-300">apiAi</span>.
                  <span className="text-amber-300">run</span>({"{"}
                  {"\n  "}
                  <span className="text-zinc-300">model</span>:{" "}
                  <span className="text-emerald-300">
                    &quot;flux-pro/1.1-ultra&quot;
                  </span>
                  ,{"\n  "}
                  <span className="text-zinc-300">input</span>: {"{"}
                  {"\n    "}
                  <span className="text-zinc-300">prompt</span>:{" "}
                  <span className="text-emerald-300">
                    &quot;İstanbul gece, neon yansımalar, sinematik 35mm&quot;
                  </span>
                  ,{"\n    "}
                  <span className="text-zinc-300">aspect_ratio</span>:{" "}
                  <span className="text-emerald-300">&quot;9:16&quot;</span>
                  ,{"\n  "}
                  {"}"},{"\n"}
                  {"}"});
                  {"\n\n"}
                  <span className="text-zinc-500">// → result.images[0].url</span>
                </code>
              </pre>
              <div className="flex items-center justify-between gap-3 border-t border-white/5 px-4 py-2.5 bg-white/[0.02] text-[11px] text-zinc-500">
                <span>Yanıt süresi: ~840 ms</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  hazır
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="border-t border-white/5 px-5 md:px-8 py-16 md:py-20">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.18em] text-amber-300/80">
              Kullanım alanları
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              Stüdyolardan e-ticarete, oyundan eğitime.
            </h2>
          </div>
          <Link
            href="/research"
            className="text-sm text-zinc-400 hover:text-white"
          >
            Araştırma & örnek olaylar →
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {useCases.map((u) => (
            <div
              key={u.title}
              className="group rounded-xl border border-white/10 bg-card p-5 hover:border-violet-400/30 hover:bg-white/[0.03] transition-colors"
            >
              <div className="size-10 rounded-lg bg-white/[0.04] grid place-items-center text-xl">
                {u.emoji}
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {u.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                {u.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Enterprise */}
      <section className="border-t border-white/5 px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.18em] text-sky-300/80">
              Kurumsal
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              Üretime hazır güvenlik ve uyumluluk.
            </h2>
            <p className="mt-3 text-zinc-400">
              Güvenlik ve uyumluluk en baştan tasarımda. Yasal ve mühendislik
              ekipleriniz aynı belgeyi okur.
            </p>
            <Link
              href="/enterprise"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-zinc-200"
            >
              Satışla görüş
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {enterpriseFeatures.map((e) => (
              <div
                key={e.title}
                className="rounded-lg border border-white/10 bg-white/[0.02] p-4"
              >
                <div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="size-4 text-emerald-300"
                  >
                    <path
                      d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 12l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h3 className="text-sm font-semibold text-white">
                    {e.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-white/5 px-5 md:px-8 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-rose-300/80">
            Referanslar
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Ekipler api.ai ile ne diyor?
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="rounded-xl border border-white/10 bg-card p-6 flex flex-col"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-6 text-violet-300/60"
                fill="currentColor"
              >
                <path d="M7 7h4v4H8c0 2 1 3 3 4v2c-3-1-5-3-5-7V7zm9 0h4v4h-3c0 2 1 3 3 4v2c-3-1-5-3-5-7V7z" />
              </svg>
              <blockquote className="mt-4 text-zinc-200 leading-relaxed flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span
                  className="size-9 rounded-full bg-gradient-to-br grid place-items-center text-sm font-semibold text-white"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #a78bfa, #f472b6)",
                  }}
                >
                  {t.name.charAt(0)}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-zinc-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA bar */}
      <section className="px-5 md:px-8 pt-2 pb-16">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-rose-500/15 p-8 md:p-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              background:
                "radial-gradient(40% 60% at 80% 0%, rgba(244,114,182,0.25), transparent 60%)",
            }}
          />
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Topluluğun ürettiklerini keşfedin
              </h3>
              <p className="mt-2 max-w-xl text-zinc-300">
                Akış sekmesinde diğer kullanıcıların api.ai ile ürettiği görsel
                ve videoları görün, ilham alın, kendi prompt&apos;larınızı
                paylaşın.
              </p>
            </div>
            <Link
              href="/akis"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-zinc-200"
            >
              Akışa git
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-5 md:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-md bg-gradient-to-br from-violet-500 to-pink-500">
                <svg viewBox="0 0 24 24" fill="none" className="size-4 text-white">
                  <path
                    d="M5 18L12 4l7 14M8 14h8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-semibold tracking-tight">
                api<span className="text-violet-400">.</span>ai
              </span>
            </div>
            <p className="mt-3 max-w-xs text-zinc-500">
              Üretken AI altyapısı — geliştir, yayına al, eğit.
            </p>
          </div>
          {[
            {
              title: "Ürün",
              links: ["Modeller", "Playground", "Workflows", "Akış"],
            },
            {
              title: "Şirket",
              links: ["Hakkımızda", "Kariyer", "Basın", "İletişim"],
            },
            {
              title: "Kaynaklar",
              links: ["Belgeler", "Blog", "Durum", "Topluluk"],
            },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {col.title}
              </div>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="text-zinc-300 hover:text-white text-sm"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 border-t border-white/5 pt-6">
          <div>© {new Date().getFullYear()} api.ai — Tüm hakları saklıdır.</div>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-zinc-300">
              Gizlilik
            </Link>
            <Link href="#" className="hover:text-zinc-300">
              Şartlar
            </Link>
            <Link href="#" className="hover:text-zinc-300">
              Çerezler
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
