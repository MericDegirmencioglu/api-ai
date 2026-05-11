"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Avatar from "./Avatar";
import type { FeedPost, Story } from "@/lib/feed-data";

function formatCount(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".0", "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(".0", "") + "K";
  return n.toString();
}

/* ---------- Right detail panel (desktop) ---------- */

function DetailPanel({ post }: { post: FeedPost }) {
  const [tab, setTab] = useState<"yorumlar" | "detaylar">("yorumlar");
  const [copied, setCopied] = useState(false);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(post.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className="hidden lg:flex flex-col h-full w-[380px] xl:w-[420px] shrink-0 bg-[#0d0d10] border-l border-white/5">
      {/* Creator header */}
      <div className="px-5 pt-5 pb-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="p-[2px] rounded-full bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-rose-500">
            <span className="block rounded-full bg-[#0d0d10] p-[2px]">
              <Avatar
                seed={post.avatarSeed}
                username={post.username}
                size={44}
              />
            </span>
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-white truncate">
                {post.username}
              </span>
              {post.verified && (
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 text-sky-400 shrink-0"
                  aria-hidden
                >
                  <path
                    fill="currentColor"
                    d="M12 2l2.4 1.8 3-.3 1.2 2.7 2.7 1.2-.3 3L23 12l-1.8 2.4.3 3-2.7 1.2-1.2 2.7-3-.3L12 23l-2.4-1.8-3 .3-1.2-2.7-2.7-1.2.3-3L1 12l1.8-2.4-.3-3 2.7-1.2L6.4 2.7l3 .3L12 2z"
                  />
                  <path
                    d="M8.5 12.5l2.5 2.5 4.5-5"
                    stroke="#0a0a0a"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
            </div>
            <div className="text-xs text-zinc-400 truncate">
              {post.displayName} · {post.followers} takipçi
            </div>
          </div>
          <button className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-zinc-200">
            Takip et
          </button>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-zinc-200 max-h-24 overflow-y-auto slim-scroll pr-1">
          <span className="font-semibold mr-1.5">{post.username}</span>
          {post.caption}
        </p>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <span
              key={t}
              className="text-[11px] text-violet-300 hover:text-violet-200 cursor-pointer"
            >
              #{t}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3 text-[11px] text-zinc-500">
          <span className="inline-flex items-center gap-1">
            <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
              <path
                d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {post.views} görüntülenme
          </span>
          <span className="text-zinc-600">·</span>
          <span>{post.timeAgo} önce</span>
          {post.location && (
            <>
              <span className="text-zinc-600">·</span>
              <span className="truncate">{post.location}</span>
            </>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 pt-3 border-b border-white/5">
        <div className="flex gap-1">
          {(["yorumlar", "detaylar"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={[
                "px-3 py-2 text-xs font-semibold border-b-2 -mb-px transition-colors",
                tab === t
                  ? "border-violet-400 text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-300",
              ].join(" ")}
            >
              {t === "yorumlar"
                ? `Yorumlar · ${post.comments}`
                : "Üretim detayları"}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="flex-1 min-h-0 overflow-y-auto slim-scroll px-5 py-4">
        {tab === "yorumlar" ? (
          <ul className="space-y-4">
            {post.recentComments.map((c) => (
              <li key={c.id} className="flex gap-3">
                <Avatar seed={c.avatarSeed} username={c.username} size={32} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] text-zinc-200">
                    <span className="font-semibold mr-1.5">{c.username}</span>
                    {c.text}
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-zinc-500">
                    <span>{c.timeAgo}</span>
                    <button className="hover:text-zinc-300">
                      {c.likes} beğeni
                    </button>
                    <button className="hover:text-zinc-300">Yanıtla</button>
                  </div>
                </div>
                <button
                  aria-label="Beğen"
                  className="text-zinc-500 hover:text-rose-400"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="size-4">
                    <path
                      d="M12 21s-7-4.5-9.5-9C.8 8.6 2.6 4.8 6.2 4.2 8.6 3.8 10.6 5 12 7c1.4-2 3.4-3.2 5.8-2.8 3.6.6 5.4 4.4 3.7 7.8C19 16.5 12 21 12 21z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
            <li className="text-xs text-zinc-500 hover:text-zinc-300 cursor-pointer">
              Tüm {post.comments} yorumu gör →
            </li>
          </ul>
        ) : (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Prompt
                </span>
                <button
                  onClick={copyPrompt}
                  className="inline-flex items-center gap-1 text-[11px] text-violet-300 hover:text-violet-200"
                >
                  {copied ? (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" className="size-3">
                        <path
                          d="M5 12l5 5L20 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Kopyalandı
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" className="size-3">
                        <path
                          d="M9 9V5h11v11h-4M5 9h11v11H5z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Kopyala
                    </>
                  )}
                </button>
              </div>
              <p className="mt-1.5 rounded-md border border-white/10 bg-white/[0.03] p-3 text-[13px] leading-relaxed text-zinc-200">
                {post.prompt}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-2 text-xs">
              {[
                ["Model", post.model],
                ["Adım", String(post.steps)],
                ["Seed", post.seed],
                ["Tip", post.mediaType === "video" ? "Video" : "Görsel"],
                ...(post.durationSec
                  ? [["Süre", `${post.durationSec} sn`] as [string, string]]
                  : []),
                ["Görüntülenme", post.views],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-md border border-white/10 bg-white/[0.02] px-3 py-2"
                >
                  <dt className="text-[10px] uppercase tracking-wider text-zinc-500">
                    {k}
                  </dt>
                  <dd className="mt-0.5 font-medium text-zinc-100 truncate">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                Aynı modelden
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {post.relatedThumbs.map((src, i) => (
                  <div
                    key={src}
                    className="relative aspect-square rounded-md overflow-hidden ring-1 ring-white/5 hover:ring-violet-400/40 cursor-pointer"
                  >
                    <Image
                      src={src}
                      alt={`ilgili-${i}`}
                      fill
                      sizes="100px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full rounded-lg bg-gradient-to-r from-violet-500 to-pink-500 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95">
              Bu prompt&apos;u remix et
            </button>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="border-t border-white/5 px-4 py-3 flex items-center gap-2">
        <Avatar seed="you" username="sen" size={28} />
        <input
          placeholder="Yorum ekle..."
          className="flex-1 bg-transparent text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none"
        />
        <button className="text-sm font-semibold text-violet-300 hover:text-violet-200">
          Paylaş
        </button>
      </div>
    </div>
  );
}

/* ---------- Side action button ---------- */

function SideAction({
  label,
  count,
  active,
  activeClass,
  onClick,
  children,
}: {
  label: string;
  count?: string;
  active?: boolean;
  activeClass?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex flex-col items-center gap-1 group"
    >
      <span
        className={[
          "size-11 grid place-items-center rounded-full bg-black/40 backdrop-blur ring-1 ring-white/10 transition-all group-hover:bg-black/60 group-active:scale-90",
          active ? activeClass : "text-white",
        ].join(" ")}
      >
        {children}
      </span>
      {count && (
        <span className="text-[11px] font-medium text-white/90 drop-shadow">
          {count}
        </span>
      )}
    </button>
  );
}

/* ---------- Reel card ---------- */

function ReelCard({
  post,
  active,
}: {
  post: FeedPost;
  active: boolean;
}) {
  const [liked, setLiked] = useState(!!post.liked);
  const [saved, setSaved] = useState(!!post.saved);
  const [likes, setLikes] = useState(post.likes);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active && playing) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active, playing]);

  const toggleLike = () =>
    setLiked((v) => {
      setLikes((l) => l + (v ? -1 : 1));
      return !v;
    });

  const togglePlay = () => {
    if (post.mediaType !== "video") return;
    setPlaying((p) => !p);
  };

  return (
    <section
      className="relative h-full w-full snap-start snap-always overflow-hidden bg-black"
      aria-label={`${post.username} - ${post.model}`}
    >
      <div className="absolute inset-0" onClick={togglePlay}>
        {post.mediaType === "video" ? (
          <video
            ref={videoRef}
            src={post.mediaUrl}
            poster={post.posterUrl}
            muted={muted}
            loop
            playsInline
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <Image
            src={post.mediaUrl}
            alt={post.prompt}
            fill
            sizes="(max-width: 768px) 100vw, 540px"
            className="object-cover"
            unoptimized
          />
        )}
      </div>

      {/* Top + bottom gradients */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      {/* Top: model badge + mute */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur px-3 py-1.5 text-[11px] text-zinc-100 ring-1 ring-white/15">
          <span className="size-1.5 rounded-full bg-violet-400" />
          <span className="font-medium">{post.model}</span>
          <span className="text-zinc-500">·</span>
          <span className="text-zinc-300">{post.steps} adım</span>
        </div>
        {post.mediaType === "video" && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMuted((v) => !v);
            }}
            aria-label={muted ? "Sesi aç" : "Sesi kapat"}
            className="size-9 grid place-items-center rounded-full bg-black/55 backdrop-blur ring-1 ring-white/15 text-white"
          >
            {muted ? (
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" />
                <path
                  d="M16 9l5 6M21 9l-5 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" />
                <path
                  d="M16 8a5 5 0 010 8M19 5a9 9 0 010 14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        )}
      </div>

      {/* Center play indicator when paused */}
      {post.mediaType === "video" && !playing && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="size-16 rounded-full bg-black/50 backdrop-blur ring-1 ring-white/20 grid place-items-center">
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-white translate-x-0.5">
              <path d="M8 5l11 7-11 7V5z" />
            </svg>
          </div>
        </div>
      )}

      {/* Right action column */}
      <div className="absolute right-3 bottom-32 z-10 flex flex-col items-center gap-3.5">
        <SideAction
          label="Beğen"
          count={formatCount(likes)}
          active={liked}
          activeClass="text-rose-500"
          onClick={(e?: unknown) => {
            (e as React.MouseEvent | undefined)?.stopPropagation?.();
            toggleLike();
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={liked ? "currentColor" : "none"}
            className="size-5"
          >
            <path
              d="M12 21s-7-4.5-9.5-9C.8 8.6 2.6 4.8 6.2 4.2 8.6 3.8 10.6 5 12 7c1.4-2 3.4-3.2 5.8-2.8 3.6.6 5.4 4.4 3.7 7.8C19 16.5 12 21 12 21z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </SideAction>

        <SideAction label="Yorum yap" count={formatCount(post.comments)}>
          <svg viewBox="0 0 24 24" fill="none" className="size-5">
            <path
              d="M21 12c0 4.4-4 8-9 8-1.4 0-2.7-.3-3.9-.8L3 21l1.6-4.7C3.6 15 3 13.6 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </SideAction>

        <SideAction label="Paylaş" count={formatCount(post.shares)}>
          <svg viewBox="0 0 24 24" fill="none" className="size-5">
            <path
              d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </SideAction>

        <SideAction label="Remix" count={formatCount(post.remixes)}>
          <svg viewBox="0 0 24 24" fill="none" className="size-5">
            <path
              d="M4 7h11l-3-3m3 3l-3 3M20 17H9l3-3m-3 3l3 3"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </SideAction>

        <SideAction
          label={saved ? "Kaydetmekten vazgeç" : "Kaydet"}
          active={saved}
          activeClass="text-amber-300"
          onClick={(e?: unknown) => {
            (e as React.MouseEvent | undefined)?.stopPropagation?.();
            setSaved((v) => !v);
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={saved ? "currentColor" : "none"}
            className="size-5"
          >
            <path
              d="M6 4h12v17l-6-4-6 4V4z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </SideAction>

        <button
          aria-label="Daha fazla"
          className="size-11 grid place-items-center text-white"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
            <circle cx="12" cy="5" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="12" cy="19" r="1.6" />
          </svg>
        </button>

        <span className="mt-1 block size-10 rounded-md ring-2 ring-white/80 overflow-hidden bg-gradient-to-br from-violet-500 to-pink-500 grid place-items-center text-white text-sm font-bold">
          {post.model.charAt(0).toUpperCase()}
        </span>
      </div>

      {/* Bottom info */}
      <div className="absolute left-0 right-16 bottom-0 px-4 pb-5 text-white">
        <div className="flex items-center gap-2">
          <span className="p-[1.5px] rounded-full bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-rose-500">
            <span className="block rounded-full bg-black p-[1.5px]">
              <Avatar
                seed={post.avatarSeed}
                username={post.username}
                size={30}
              />
            </span>
          </span>
          <span className="text-sm font-semibold drop-shadow">
            {post.username}
          </span>
          {post.verified && (
            <svg viewBox="0 0 24 24" className="size-4 text-sky-400" aria-hidden>
              <path
                fill="currentColor"
                d="M12 2l2.4 1.8 3-.3 1.2 2.7 2.7 1.2-.3 3L23 12l-1.8 2.4.3 3-2.7 1.2-1.2 2.7-3-.3L12 23l-2.4-1.8-3 .3-1.2-2.7-2.7-1.2.3-3L1 12l1.8-2.4-.3-3 2.7-1.2L6.4 2.7l3 .3L12 2z"
              />
              <path
                d="M8.5 12.5l2.5 2.5 4.5-5"
                stroke="#0a0a0a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          )}
          <button className="ml-1 rounded-md border border-white/70 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-white/10">
            Takip et
          </button>
          <span className="text-xs text-zinc-300">· {post.timeAgo}</span>
        </div>

        <p className="mt-2 text-[13px] leading-snug text-zinc-100 max-w-md drop-shadow line-clamp-2">
          {post.caption}
        </p>

        <div className="mt-2 flex items-start gap-2 rounded-lg bg-white/[0.06] backdrop-blur px-3 py-2 text-[12px] text-zinc-100 ring-1 ring-white/10 max-w-md">
          <span className="rounded bg-violet-500/30 text-violet-100 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide ring-1 ring-violet-300/30 shrink-0">
            prompt
          </span>
          <span className="leading-snug line-clamp-2">{post.prompt}</span>
        </div>

        <div className="mt-2 flex items-center gap-3 text-[11px] text-zinc-300/90">
          <span className="inline-flex items-center gap-1">
            <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
              <path
                d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {post.views}
          </span>
          {post.location && (
            <>
              <span className="text-white/40">·</span>
              <span className="inline-flex items-center gap-1">
                <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
                  <path
                    d="M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                {post.location}
              </span>
            </>
          )}
          {post.durationSec && (
            <>
              <span className="text-white/40">·</span>
              <span>{post.durationSec} sn</span>
            </>
          )}
        </div>
      </div>

      {/* Bottom progress for video */}
      {post.mediaType === "video" && (
        <VideoProgress videoRef={videoRef} active={active} />
      )}
    </section>
  );
}

function VideoProgress({
  videoRef,
  active,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  active: boolean;
}) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !active) return;
    const tick = () => {
      if (v.duration) setProgress((v.currentTime / v.duration) * 100);
    };
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [videoRef, active]);
  return (
    <div className="absolute left-0 right-0 bottom-0 h-0.5 bg-white/10">
      <div
        className="h-full bg-white/80 transition-[width] duration-200"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* ---------- Story rail ---------- */

function StoryRail({ stories }: { stories: Story[] }) {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 py-3">
      {stories.map((s, i) => (
        <button
          key={s.id}
          className="flex flex-col items-center gap-1 shrink-0"
        >
          <span
            className={`p-[2px] rounded-full bg-gradient-to-tr ${
              i === 0 ? "from-zinc-700 to-zinc-700" : s.ringGradient
            }`}
          >
            <span className="block rounded-full bg-background p-[2px]">
              <Avatar seed={s.avatarSeed} username={s.username} size={44} />
            </span>
          </span>
          <span className="text-[10px] text-zinc-300 max-w-[60px] truncate">
            {s.username}
          </span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Trending creators (left rail) ---------- */

function TrendingPanel({ posts }: { posts: FeedPost[] }) {
  const top = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 5);
  return (
    <aside className="hidden 2xl:flex flex-col w-72 shrink-0 px-5 py-6 gap-6 border-r border-white/5 bg-[#0b0b0d]">
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
          Şu an trend
        </div>
        <ul className="space-y-3">
          {top.map((p, i) => (
            <li key={p.id} className="flex items-center gap-3">
              <span className="text-base font-semibold text-zinc-500 w-4 text-right">
                {i + 1}
              </span>
              <Avatar seed={p.avatarSeed} username={p.username} size={36} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">
                  {p.username}
                </div>
                <div className="text-[11px] text-zinc-500 truncate">
                  {formatCount(p.likes)} beğeni · {p.model.split("/")[0]}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-rose-500/15 p-4">
        <div className="text-sm font-semibold text-white">Akışına ekle</div>
        <p className="mt-1 text-xs text-zinc-300">
          Kendi üretimlerini paylaş, prompt&apos;unu remix&apos;e aç.
        </p>
        <button className="mt-3 w-full rounded-md bg-white px-3 py-2 text-xs font-semibold text-black hover:bg-zinc-200">
          Reel oluştur
        </button>
      </div>

      <div className="text-[10px] leading-relaxed text-zinc-600">
        © {new Date().getFullYear()} api.ai · Topluluk Akışı
      </div>
    </aside>
  );
}

/* ---------- Page ---------- */

export default function FeedClient({
  posts,
  stories,
}: {
  posts: FeedPost[];
  stories: Story[];
}) {
  const [tab, setTab] = useState<"sana" | "takip" | "popüler">("sana");
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef(false);
  const dragStartY = useRef(0);
  const dragLastY = useRef(0);
  const dragStartScrollTop = useRef(0);
  const dragPointerId = useRef<number | null>(null);

  const gotoIndex = (i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const next = Math.min(Math.max(i, 0), posts.length - 1);
    setActiveIndex(next);
    el.scrollTo({ top: next * el.clientHeight, behavior: "smooth" });
  };

  const goto = (dir: -1 | 1) => gotoIndex(activeIndex + dir);

  // Keep activeIndex in sync if user scrolls via trackpad / native scroll
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const handler = () => {
      if (dragging) return;
      const i = Math.round(el.scrollTop / el.clientHeight);
      setActiveIndex((prev) => (prev === i ? prev : i));
    };
    el.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => el.removeEventListener("scroll", handler);
  }, [dragging]);

  // Mouse wheel: 1 tick = 1 reel (throttled)
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      e.preventDefault();
      if (wheelLockRef.current) return;
      wheelLockRef.current = true;
      goto(e.deltaY > 0 ? 1 : -1);
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 480);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, posts.length]);

  // Pointer drag (mouse + touch) → swipe to next/prev via scrollTop
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("button, a, input, textarea, video[controls]")) return;
    const el = scrollerRef.current;
    if (!el) return;
    dragPointerId.current = e.pointerId;
    dragStartY.current = e.clientY;
    dragLastY.current = e.clientY;
    dragStartScrollTop.current = el.scrollTop;
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== e.pointerId) return;
    const el = scrollerRef.current;
    if (!el) return;
    dragLastY.current = e.clientY;
    const delta = e.clientY - dragStartY.current;
    el.scrollTop = dragStartScrollTop.current - delta;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== e.pointerId) return;
    const el = scrollerRef.current;
    if (!el) {
      dragPointerId.current = null;
      setDragging(false);
      return;
    }
    const delta = dragLastY.current - dragStartY.current;
    const threshold = Math.min(el.clientHeight * 0.18, 110);
    dragPointerId.current = null;
    setDragging(false);
    let nextIndex = activeIndex;
    if (delta <= -threshold) nextIndex = activeIndex + 1;
    else if (delta >= threshold) nextIndex = activeIndex - 1;
    else nextIndex = Math.round(el.scrollTop / el.clientHeight);
    gotoIndex(nextIndex);
  };

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowDown" || e.key === "j" || e.key === " ") {
        e.preventDefault();
        goto(1);
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        goto(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, posts.length]);

  const activePost = posts[activeIndex] ?? posts[0];

  return (
    <div className="pt-14 md:pt-0 h-screen flex flex-col">
      {/* Top bar */}
      <header className="shrink-0 border-b border-white/5 bg-background/85 backdrop-blur z-20">
        <div className="flex h-14 items-center justify-between gap-3 px-4 md:px-6">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-semibold tracking-tight">Akış</h1>
            <span className="hidden sm:inline text-[11px] text-zinc-500">
              · {posts.length} reel · canlı
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1 text-xs">
            {(["sana", "takip", "popüler"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={[
                  "rounded-md px-3 py-1 capitalize transition-colors",
                  tab === t
                    ? "bg-white/[0.1] text-white"
                    : "text-zinc-400 hover:text-zinc-200",
                ].join(" ")}
              >
                {t === "sana" ? "Sana özel" : t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              aria-label="Filtre"
              className="size-9 grid place-items-center rounded-md border border-white/10 text-zinc-300 hover:text-white"
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="M4 6h16M7 12h10M10 18h4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-zinc-200">
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Yeni reel
            </button>
          </div>
        </div>
        <div className="border-t border-white/5">
          <StoryRail stories={stories} />
        </div>
      </header>

      {/* Body: trending | reel | details */}
      <div className="flex-1 min-h-0 flex bg-black">
        <TrendingPanel posts={posts} />

        {/* Reel viewport */}
        <div className="relative flex-1 min-w-0 grid place-items-center">
          {/* Up / down nav (desktop) */}
          <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 flex-col gap-3">
            <button
              onClick={() => goto(-1)}
              aria-label="Önceki reel"
              disabled={activeIndex === 0}
              className="size-10 grid place-items-center rounded-full bg-white/[0.06] hover:bg-white/[0.12] ring-1 ring-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-5">
                <path
                  d="M6 15l6-6 6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => goto(1)}
              aria-label="Sonraki reel"
              disabled={activeIndex >= posts.length - 1}
              className="size-10 grid place-items-center rounded-full bg-white/[0.06] hover:bg-white/[0.12] ring-1 ring-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-5">
                <path
                  d="M6 9l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Position indicator */}
          <div className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 flex-col gap-1.5">
            {posts.map((_, i) => (
              <span
                key={i}
                className={[
                  "block w-1 rounded-full transition-all",
                  i === activeIndex
                    ? "h-6 bg-white"
                    : "h-2 bg-white/30 hover:bg-white/50",
                ].join(" ")}
              />
            ))}
          </div>

          <div
            ref={scrollerRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            style={{
              cursor: dragging ? "grabbing" : "grab",
              touchAction: "pan-y",
              scrollSnapType: dragging ? "none" : "y mandatory",
            }}
            className="h-full w-full md:w-[min(440px,calc((100vh-7rem)*9/16))] md:my-4 md:max-h-[calc(100vh-7rem)] md:rounded-2xl md:overflow-hidden md:ring-1 md:ring-white/10 overflow-y-scroll no-scrollbar bg-black select-none"
          >
            {posts.map((post, i) => (
              <div
                key={post.id}
                className="h-full w-full snap-start snap-always"
              >
                <ReelCard post={post} active={i === activeIndex} />
              </div>
            ))}
          </div>
        </div>

        <DetailPanel key={activePost.id} post={activePost} />
      </div>
    </div>
  );
}
