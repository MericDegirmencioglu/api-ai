export type Story = {
  id: string;
  username: string;
  avatarSeed: string;
  ringGradient: string;
};

export type Comment = {
  id: string;
  username: string;
  avatarSeed: string;
  text: string;
  timeAgo: string;
  likes: number;
};

export type FeedPost = {
  id: string;
  username: string;
  displayName: string;
  verified?: boolean;
  avatarSeed: string;
  followers: string;
  location?: string;
  timeAgo: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  posterUrl?: string;
  aspect?: "square" | "portrait";
  model: string;
  steps: number;
  seed: string;
  durationSec?: number;
  views: string;
  prompt: string;
  caption: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  remixes: number;
  liked?: boolean;
  saved?: boolean;
  recentComments: Comment[];
  relatedThumbs: string[];
};

export const stories: Story[] = [
  { id: "s1", username: "sen", avatarSeed: "you", ringGradient: "from-zinc-500 to-zinc-700" },
  { id: "s2", username: "elif.ai", avatarSeed: "elif", ringGradient: "from-violet-500 via-fuchsia-500 to-rose-500" },
  { id: "s3", username: "mert_render", avatarSeed: "mert", ringGradient: "from-amber-500 via-orange-500 to-rose-500" },
  { id: "s4", username: "studio.kuzey", avatarSeed: "kuzey", ringGradient: "from-emerald-500 via-teal-500 to-sky-500" },
  { id: "s5", username: "neon_atelier", avatarSeed: "neon", ringGradient: "from-pink-500 via-fuchsia-500 to-violet-500" },
  { id: "s6", username: "deniz.flux", avatarSeed: "deniz", ringGradient: "from-sky-500 via-cyan-500 to-emerald-500" },
  { id: "s7", username: "atlas_motion", avatarSeed: "atlas", ringGradient: "from-indigo-500 via-violet-500 to-fuchsia-500" },
  { id: "s8", username: "irem.veo", avatarSeed: "irem", ringGradient: "from-rose-500 via-pink-500 to-fuchsia-500" },
  { id: "s9", username: "anadolu.lab", avatarSeed: "anadolu", ringGradient: "from-amber-400 via-orange-500 to-rose-500" },
];

export const feedPosts: FeedPost[] = [
  {
    id: "p1",
    username: "elif.ai",
    displayName: "Elif Yıldız",
    verified: true,
    avatarSeed: "elif",
    followers: "48.2K",
    location: "İstanbul, Türkiye",
    timeAgo: "2 sa",
    mediaType: "image",
    mediaUrl: "https://picsum.photos/seed/aurora-night/1080/1920",
    aspect: "portrait",
    model: "flux-pro/1.1-ultra",
    steps: 32,
    seed: "874512",
    views: "184K",
    prompt:
      "neon aydınlatılmış İstanbul sokağı, yağmur yansımaları, sinematik aydınlatma, 35mm, kontrastlı renk paleti, soğuk-sıcak karşıtlığı",
    caption:
      "Yağmurdan sonra şehir başka türlü güzel oluyor. Bu seferki seri tamamen api.ai üzerinden — flux-pro ile 8 farklı varyasyon, 14 saniyede.",
    tags: ["istanbul", "neon", "fluxpro", "fotoğrafçılık"],
    likes: 12483,
    comments: 218,
    shares: 412,
    remixes: 63,
    liked: true,
    recentComments: [
      { id: "c1", username: "deniz.flux", avatarSeed: "deniz", text: "Renk dengesi çok iyi olmuş 👏", timeAgo: "1 sa", likes: 42 },
      { id: "c2", username: "atlas_motion", avatarSeed: "atlas", text: "Prompt'u remix ediyorum, izninle.", timeAgo: "48 dk", likes: 18 },
      { id: "c3", username: "neon_atelier", avatarSeed: "neon", text: "Bu seriyi galeri olarak yapsana 🔥", timeAgo: "22 dk", likes: 7 },
    ],
    relatedThumbs: [
      "https://picsum.photos/seed/aurora-1/200",
      "https://picsum.photos/seed/aurora-2/200",
      "https://picsum.photos/seed/aurora-3/200",
      "https://picsum.photos/seed/aurora-4/200",
    ],
  },
  {
    id: "p2",
    username: "mert_render",
    displayName: "Mert Demir",
    avatarSeed: "mert",
    followers: "12.1K",
    location: "Berlin",
    timeAgo: "4 sa",
    mediaType: "video",
    mediaUrl:
      "https://cdn.coverr.co/videos/coverr-aerial-view-of-a-snow-covered-mountain-1572/1080p.mp4",
    posterUrl: "https://picsum.photos/seed/peak-frost/1080/1920",
    aspect: "portrait",
    model: "veo-3 / fast",
    steps: 24,
    seed: "330918",
    durationSec: 12,
    views: "92.4K",
    prompt:
      "drone shot, kar kaplı Alp dağları, gün doğumu, sinematik, ultra geniş açı, yumuşak hareket",
    caption:
      "İlk veo-3 denemem. 12 saniyelik kliplerle harika bir aday filmi sahnesi çıktı. Ses ayrı bir mucize.",
    tags: ["veo3", "sinematik", "drone"],
    likes: 8920,
    comments: 142,
    shares: 287,
    remixes: 41,
    recentComments: [
      { id: "c1", username: "studio.kuzey", avatarSeed: "kuzey", text: "Açıların geçişi inanılmaz tutarlı.", timeAgo: "3 sa", likes: 31 },
      { id: "c2", username: "irem.veo", avatarSeed: "irem", text: "Hangi steps ile aldın?", timeAgo: "2 sa", likes: 9 },
    ],
    relatedThumbs: [
      "https://picsum.photos/seed/peak-1/200",
      "https://picsum.photos/seed/peak-2/200",
      "https://picsum.photos/seed/peak-3/200",
      "https://picsum.photos/seed/peak-4/200",
    ],
  },
  {
    id: "p3",
    username: "studio.kuzey",
    displayName: "Stüdyo Kuzey",
    verified: true,
    avatarSeed: "kuzey",
    followers: "104K",
    location: "İzmir",
    timeAgo: "7 sa",
    mediaType: "image",
    mediaUrl: "https://picsum.photos/seed/atelier-poster/1080/1920",
    aspect: "portrait",
    model: "ideogram / v3",
    steps: 28,
    seed: "551203",
    views: "61.7K",
    prompt:
      "minimal poster tasarımı, retro İsviçre tipografisi, krem ve karbon siyahı, 'Bauhaus 100' başlığı, geniş kerning",
    caption:
      "Yeni sergi posterleri için ideogram v3 ile tipo testleri. Türkçe karakterler artık çok temiz.",
    tags: ["tipografi", "poster", "ideogram"],
    likes: 5621,
    comments: 89,
    shares: 153,
    remixes: 22,
    saved: true,
    recentComments: [
      { id: "c1", username: "elif.ai", avatarSeed: "elif", text: "Print'e gidecek mi? Görmek isterim.", timeAgo: "5 sa", likes: 14 },
      { id: "c2", username: "anadolu.lab", avatarSeed: "anadolu", text: "Karakter aralığı kusursuz.", timeAgo: "3 sa", likes: 8 },
    ],
    relatedThumbs: [
      "https://picsum.photos/seed/poster-1/200",
      "https://picsum.photos/seed/poster-2/200",
      "https://picsum.photos/seed/poster-3/200",
      "https://picsum.photos/seed/poster-4/200",
    ],
  },
  {
    id: "p4",
    username: "neon_atelier",
    displayName: "Neon Atölye",
    avatarSeed: "neon",
    followers: "27.5K",
    timeAgo: "9 sa",
    mediaType: "image",
    mediaUrl: "https://picsum.photos/seed/cyber-portrait/1080/1920",
    aspect: "portrait",
    model: "flux-pro/1.1-ultra",
    steps: 36,
    seed: "770042",
    views: "44.9K",
    prompt:
      "fütüristik portre, bakır ve magenta tonlar, holografik yansımalar, stüdyo aydınlatma, dramatik kontrast",
    caption:
      "Pazartesi serisinden bir kare. Bu hafta tema: bakır + magenta. Tüm seri profilde.",
    tags: ["portre", "neon", "fluxpro"],
    likes: 3204,
    comments: 56,
    shares: 78,
    remixes: 14,
    recentComments: [
      { id: "c1", username: "mert_render", avatarSeed: "mert", text: "Cilt detayı şahane.", timeAgo: "6 sa", likes: 11 },
    ],
    relatedThumbs: [
      "https://picsum.photos/seed/neon-1/200",
      "https://picsum.photos/seed/neon-2/200",
      "https://picsum.photos/seed/neon-3/200",
      "https://picsum.photos/seed/neon-4/200",
    ],
  },
  {
    id: "p5",
    username: "deniz.flux",
    displayName: "Deniz Aksoy",
    avatarSeed: "deniz",
    followers: "73.8K",
    location: "Antalya",
    timeAgo: "11 sa",
    mediaType: "video",
    mediaUrl:
      "https://cdn.coverr.co/videos/coverr-waves-crashing-on-rocks-7034/1080p.mp4",
    posterUrl: "https://picsum.photos/seed/wave-loop/1080/1920",
    aspect: "portrait",
    model: "kling-video / v2.1",
    steps: 30,
    seed: "200931",
    durationSec: 6,
    views: "212K",
    prompt:
      "yavaş çekim okyanus dalgaları, altın saat, hafif rüzgâr, döngülü plan, su damlaları detayı",
    caption: "Yaz hazır. Loop'u bozmadan 6 saniyelik versiyon. 🌊",
    tags: ["okyanus", "loop", "kling"],
    likes: 14982,
    comments: 311,
    shares: 502,
    remixes: 88,
    liked: true,
    recentComments: [
      { id: "c1", username: "atlas_motion", avatarSeed: "atlas", text: "Loop noktası mükemmel oturmuş.", timeAgo: "9 sa", likes: 56 },
      { id: "c2", username: "elif.ai", avatarSeed: "elif", text: "Kafamı dinlettim 5 dakika.", timeAgo: "7 sa", likes: 23 },
    ],
    relatedThumbs: [
      "https://picsum.photos/seed/wave-1/200",
      "https://picsum.photos/seed/wave-2/200",
      "https://picsum.photos/seed/wave-3/200",
      "https://picsum.photos/seed/wave-4/200",
    ],
  },
  {
    id: "p6",
    username: "atlas_motion",
    displayName: "Atlas Motion",
    avatarSeed: "atlas",
    followers: "31.4K",
    location: "Ankara",
    timeAgo: "1 g",
    mediaType: "image",
    mediaUrl: "https://picsum.photos/seed/architecture-light/1080/1920",
    aspect: "portrait",
    model: "flux-pro/1.1-ultra",
    steps: 40,
    seed: "612008",
    views: "57.3K",
    prompt:
      "brütalist mimari, sabah sisi, sıcak doğal ışık, mimari fotoğrafçılık, 50mm, geniş gölgeler",
    caption:
      "Brütalizm + sis = en sevdiğim kombinasyon. Yarın seri olarak tüm taslakları paylaşacağım.",
    tags: ["mimari", "brütalizm", "sis"],
    likes: 6712,
    comments: 124,
    shares: 199,
    remixes: 27,
    recentComments: [
      { id: "c1", username: "studio.kuzey", avatarSeed: "kuzey", text: "Işık aksı çok iyi düşünülmüş.", timeAgo: "20 sa", likes: 19 },
    ],
    relatedThumbs: [
      "https://picsum.photos/seed/arch-1/200",
      "https://picsum.photos/seed/arch-2/200",
      "https://picsum.photos/seed/arch-3/200",
      "https://picsum.photos/seed/arch-4/200",
    ],
  },
  {
    id: "p7",
    username: "irem.veo",
    displayName: "İrem Kara",
    verified: true,
    avatarSeed: "irem",
    followers: "58.9K",
    timeAgo: "1 g",
    mediaType: "image",
    mediaUrl: "https://picsum.photos/seed/foodart-table/1080/1920",
    aspect: "portrait",
    model: "flux-pro/1.1-ultra",
    steps: 32,
    seed: "104477",
    views: "38.2K",
    prompt:
      "üst açı yemek fotoğrafı, Anadolu mezeleri, doğal ışık, dökümlü keten masa örtüsü, sıcak tonlar",
    caption:
      "Menü görselleri için referans seri. api.ai'da batch 8 ile 30 sn'de bitti.",
    tags: ["yemek", "stilllife", "fluxpro"],
    likes: 4419,
    comments: 73,
    shares: 92,
    remixes: 11,
    recentComments: [
      { id: "c1", username: "anadolu.lab", avatarSeed: "anadolu", text: "Doku çok hoş. Hangi temperature?", timeAgo: "18 sa", likes: 12 },
    ],
    relatedThumbs: [
      "https://picsum.photos/seed/food-1/200",
      "https://picsum.photos/seed/food-2/200",
      "https://picsum.photos/seed/food-3/200",
      "https://picsum.photos/seed/food-4/200",
    ],
  },
];
