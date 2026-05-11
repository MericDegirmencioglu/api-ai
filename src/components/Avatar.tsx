function hashSeed(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

const palettes = [
  ["#a78bfa", "#f472b6"],
  ["#f59e0b", "#ef4444"],
  ["#10b981", "#06b6d4"],
  ["#6366f1", "#ec4899"],
  ["#22d3ee", "#a78bfa"],
  ["#fb7185", "#f59e0b"],
  ["#34d399", "#0ea5e9"],
  ["#f472b6", "#fb923c"],
];

export default function Avatar({
  seed,
  username,
  size = 32,
  className = "",
}: {
  seed: string;
  username?: string;
  size?: number;
  className?: string;
}) {
  const h = hashSeed(seed);
  const [a, b] = palettes[h % palettes.length];
  const initial = (username || seed).trim().charAt(0).toUpperCase();
  const px = Math.max(64, size * 2);
  const url = `https://i.pravatar.cc/${px}?u=${encodeURIComponent(seed)}`;

  return (
    <span
      className={`inline-block relative rounded-full overflow-hidden text-white font-semibold select-none ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${a}, ${b})`,
        fontSize: Math.max(11, Math.floor(size * 0.42)),
      }}
      aria-hidden
    >
      <span className="absolute inset-0 grid place-items-center">
        {initial}
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
    </span>
  );
}
