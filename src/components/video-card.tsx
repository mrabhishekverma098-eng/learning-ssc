"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import type { Video } from "@/lib/types";
import { embedUrl, thumbnailUrl, watchUrl } from "@/lib/youtube";
import { LanguageBadge } from "./badges";
import { BookmarkButton } from "./bookmark-button";

/** Click-to-load YouTube player: shows a thumbnail first so pages stay fast. */
export function VideoPlayer({ video }: { video: Pick<Video, "youtube_id" | "kind" | "title"> }) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const thumb = thumbnailUrl(video.youtube_id, video.kind);

  if (playing) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`${embedUrl(video.youtube_id, video.kind)}${video.kind === "playlist" ? "&" : "?"}autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className="group relative block aspect-video w-full overflow-hidden rounded-lg bg-slate-800" aria-label={fmt(t.videos.play, { t: video.title })}>
      {thumb ? (
        // eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail, no optimisation needed
        <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-800 to-slate-900 text-sm font-medium text-white/80">{t.common.playlist}</div>
      )}
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-red-600 text-white shadow-lg transition group-hover:scale-105">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
        </span>
      </span>
    </button>
  );
}

export interface VideoCardData extends Video {
  subjectName?: string;
  topicName?: string;
}

export function VideoCard({ video, compact = false }: { video: VideoCardData; compact?: boolean }) {
  const { t } = useI18n();
  const diff = (t.common as Record<string, string>)[video.difficulty] ?? video.difficulty;
  return (
    <article id={`v-${video.id}`} className="scroll-mt-20 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <VideoPlayer video={video} />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug text-slate-900">{video.title}</h3>
          <BookmarkButton item={{ key: `video:${video.id}`, title: video.title, href: `/videos#v-${video.id}`, type: "video" }} compact />
        </div>
        <p className="mt-1 text-xs text-slate-500">
          {video.channel}
          {video.duration && ` · ${video.duration}`}
          {video.kind === "playlist" && ` · ${t.common.playlist}`}
          {video.subjectName && ` · ${video.subjectName}`}
        </p>
        {!compact && <p className="mt-2 text-sm text-slate-600">{video.description}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <LanguageBadge language={video.language} />
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{diff}</span>
          {video.topicName && <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-800">{video.topicName}</span>}
          <a href={watchUrl(video.youtube_id, video.kind)} target="_blank" rel="noreferrer" className="ml-auto text-brand-700 hover:underline">{t.common.openOnYouTube}</a>
        </div>
        {(video.license || video.last_verified) && (
          <p className="mt-2 text-[11px] text-slate-400">
            {video.license && `${t.common.licence}: ${video.license}`}
            {video.license && video.last_verified && " · "}
            {video.last_verified && fmt(t.common.lastVerified, { d: video.last_verified })}
          </p>
        )}
      </div>
    </article>
  );
}
