"use client";

import { useMemo, type CSSProperties } from "react";
import {
  AudioLines,
  ChevronDown,
  ListMusic,
  Pause,
  SkipBack,
  SkipForward,
} from "lucide-react";
import type { Locale } from "@/config/locale";
import { Roll, Stage, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./yoho-music-demo.css";

type TrackId = "coast" | "rain";

type YohoMusicState = {
  track: TrackId;
  lyricIdx: number;
  notchOpen: boolean;
  progress: number;
  elapsed: string;
};

const INITIAL: YohoMusicState = {
  track: "coast",
  lyricIdx: 0,
  notchOpen: false,
  progress: 34,
  elapsed: "1:14",
};

const COPY = {
  zh: {
    ariaLabel:
      "Yoho Music 原版交互演示：正在播放界面同步高亮歌词，展开顶部黑色 Mac 刘海播放器切换同一队列中的本地曲库与插件音源。",
    nowPlaying: "正在播放",
    lyricsPill: "歌词",
    queuePill: "播放队列",
    tracks: {
      coast: {
        title: "海边的蓝调",
        artist: "林屿",
        source: "本地 · FLAC",
        shortSource: "本地曲库",
        duration: "3:42",
        lyrics: [
          "晚风把云吹向岸边",
          "灯塔沿着潮声亮起",
          "我们慢慢走回家",
        ] as const,
      },
      rain: {
        title: "雨夜电台",
        artist: "午夜拾音",
        source: "插件音源",
        shortSource: "插件音源",
        duration: "4:15",
        lyrics: [
          "雨滴落在旧唱机旁",
          "频率穿过半座城市",
          "把夜色轻轻调慢",
        ] as const,
      },
    },
  },
  en: {
    ariaLabel:
      "Yoho Music authentic demo: synced LRC lyrics in the Now Playing view, driven by the top MacBook notch player across local and plugin queue sources.",
    nowPlaying: "Now Playing",
    lyricsPill: "Lyrics",
    queuePill: "Queue",
    tracks: {
      coast: {
        title: "Blue by the Sea",
        artist: "Lin Yu",
        source: "Local · FLAC",
        shortSource: "Local library",
        duration: "3:42",
        lyrics: [
          "Wind carries clouds ashore",
          "A lighthouse wakes with tide",
          "We take the long way home",
        ] as const,
      },
      rain: {
        title: "Rainy Night FM",
        artist: "Midnight Tape",
        source: "Plugin source",
        shortSource: "Plugin source",
        duration: "4:15",
        lyrics: [
          "Rain taps the vinyl deck",
          "A signal crosses the city",
          "Slowing down the night air",
        ] as const,
      },
    },
  },
} as const;

const REST = {
  wide: { x: 356, y: 244 },
  compact: { x: 292, y: 232 },
};

const EQ_HEIGHTS = [7, 13, 9, 12] as const;

function makeScript() {
  return async function script(a: Act<YohoMusicState>) {
    // Calm opening: Now Playing lyrics stage + compact crimson-bar Notch at top
    await a.wait(900);

    // 1. Word-level LRC lyrics advance to line 2
    a.mark("lyric");
    await a.set({ lyricIdx: 1, progress: 44, elapsed: "1:18" });
    await a.wait(1000);

    // 2. Move cursor up to MacBook Notch -> expands cleanly with playback controls
    a.mark("notch");
    await a.move({ at: "notch", x: 0.54, y: 0.55 });
    await a.wait(180);
    await a.set({ notchOpen: true });
    await a.wait(560);

    // 3. Click Next inside expanded Notch -> switches unified queue to Plugin source
    a.mark("skip");
    await a.move({ at: "notch-next", x: 0.5, y: 0.5 });
    await a.wait(240);
    await a.click();
    await a.set({
      track: "rain",
      lyricIdx: 0,
      progress: 14,
      elapsed: "0:24",
    });
    await a.move("rest");
    await a.wait(700);

    // Track 2 synced lyrics advance to line 2 (payoff)
    await a.set({ lyricIdx: 1, progress: 24, elapsed: "0:31" });
    a.mark("payoff");
    await a.wait(2100);

    // 4. Caused reset: click Prev inside Notch to return to Track 1, then fold Notch
    a.mark("back");
    await a.move({ at: "notch-prev", x: 0.5, y: 0.5 });
    await a.wait(220);
    await a.click();
    await a.set({
      track: "coast",
      lyricIdx: 0,
      progress: 34,
      elapsed: "1:14",
    });
    await a.move("rest");
    await a.wait(420);
    await a.set({ notchOpen: false });
    await a.wait(520);
  };
}

function AlbumArt({
  track,
  size = "lg",
}: {
  track: TrackId;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <div className={`ym-art ym-art--${size}`} data-track={track} data-crop>
      <div
        className="ym-art__layer ym-art__coast"
        data-on={track === "coast" || undefined}
      >
        <span className="ym-coast__sun" />
        <span className="ym-coast__wave" />
      </div>
      <div
        className="ym-art__layer ym-art__rain"
        data-on={track === "rain" || undefined}
      >
        <span className="ym-rain__glow" />
        <span className="ym-rain__disc" />
      </div>
    </div>
  );
}

function EqBars({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <span className={`ym-eq ym-eq--${size}`} aria-hidden="true">
      {EQ_HEIGHTS.map((h, i) => (
        <span
          key={i}
          className="ym-eq__bar"
          style={
            {
              "--ym-h": `${size === "sm" ? Math.round(h * 0.72) : h}px`,
              "--ym-delay": `${i * 110}ms`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

export function YohoMusicDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);
  const poster = useMemo<YohoMusicState>(
    () => ({
      track: "coast",
      lyricIdx: 1,
      notchOpen: true,
      progress: 44,
      elapsed: "1:18",
    }),
    [],
  );

  return (
    <div
      className="project-preview yohomusic-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<YohoMusicState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={poster}
        script={script}
        theme={theme}
        accent="#c8284b"
        cursor={{ at: REST, ripple: true }}
        className="ym-demo"
      >
        {(s, _rect, layout) => {
          const compact = layout === "compact";
          const current = c.tracks[s.track];

          return (
            <div className="ym-stage">
              {/* Top: Matte-Black MacBook Dynamic Notch with Yoho Music crimson EQ bars */}
              <div className="ym-notch-host">
                <div
                  className="ym-notch"
                  data-open={s.notchOpen || undefined}
                  data-target="notch"
                  data-cursor={!s.notchOpen ? "hand" : undefined}
                  data-crop
                >
                  <div
                    className="ym-notch__layer ym-notch__compact"
                    data-on={!s.notchOpen || undefined}
                  >
                    <AlbumArt track={s.track} size="sm" />
                    <EqBars size="sm" />
                  </div>

                  <div
                    className="ym-notch__layer ym-notch__expanded"
                    data-on={s.notchOpen || undefined}
                  >
                    <div className="ym-notch__info">
                      <AlbumArt track={s.track} size="md" />
                      <div className="ym-notch__text">
                        <div className="ym-notch__title">
                          <Roll variant="fade">{current.title}</Roll>
                        </div>
                        <div className="ym-notch__sub">
                          <Roll variant="fade">{current.shortSource}</Roll>
                        </div>
                      </div>
                    </div>
                    <div className="ym-notch__ctrls">
                      <span
                        className="ym-nbtn"
                        data-target="notch-prev"
                        data-cursor={s.notchOpen ? "hand" : undefined}
                      >
                        <SkipBack size={12} strokeWidth={2} />
                      </span>
                      <span className="ym-nbtn ym-nbtn--play">
                        <Pause size={12} strokeWidth={2.2} />
                      </span>
                      <span
                        className="ym-nbtn"
                        data-target="notch-next"
                        data-cursor={s.notchOpen ? "hand" : undefined}
                      >
                        <SkipForward size={12} strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Authentic Yoho Music Now Playing / Lyrics Surface (matching showcase.png!) */}
              <section className="ym-panel" data-crop>
                {/* Header: ⌄ 正在播放  +  crimson [歌词] [播放队列] pills */}
                <div className="ym-panel__head">
                  <span className="ym-now-label">
                    <ChevronDown size={12} strokeWidth={2} />
                    <Text className="ym-now-text">{c.nowPlaying}</Text>
                  </span>
                  <div className="ym-pills">
                    <span className="ym-pill ym-pill--crimson">
                      <AudioLines size={10} strokeWidth={2.2} />
                      <Text>{c.lyricsPill}</Text>
                    </span>
                    {!compact && (
                      <span className="ym-pill ym-pill--soft">
                        <ListMusic size={10} strokeWidth={2} />
                        <Text>{c.queuePill}</Text>
                      </span>
                    )}
                  </div>
                </div>

                {/* Split Lyrics Stage: Left square cover + title; Right synced LRC lines */}
                <div className="ym-split">
                  <div className="ym-cover-col">
                    <AlbumArt track={s.track} size={compact ? "md" : "lg"} />
                    <div className="ym-cover-meta">
                      <div className="ym-cover-title">
                        <Roll variant="fade">{current.title}</Roll>
                      </div>
                      <span className="ym-source-tag">
                        <Roll variant="fade">{current.source}</Roll>
                      </span>
                    </div>
                  </div>

                  <div className="ym-lyrics-stage">
                    {(["coast", "rain"] as const).map((tid) => {
                      const on = s.track === tid;
                      return (
                        <div
                          key={tid}
                          className="ym-lyrics"
                          data-on={on || undefined}
                          aria-hidden={!on}
                        >
                          {c.tracks[tid].lyrics.map((line, i) => (
                            <div
                              key={i}
                              className="ym-lyric-line"
                              data-active={
                                (on && i === s.lyricIdx) || undefined
                              }
                              data-past={(on && i < s.lyricIdx) || undefined}
                            >
                              <Text>{line}</Text>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Playback Bar (matching showcase.png footer) */}
                <div className="ym-footer">
                  <div className="ym-scrubber">
                    <span className="ym-time">{s.elapsed}</span>
                    <div className="ym-progress-track">
                      <span
                        className="ym-progress-fill"
                        style={{ transform: `scaleX(${s.progress / 100})` }}
                      />
                    </div>
                    <span className="ym-time">{current.duration}</span>
                  </div>
                </div>
              </section>

              <span
                data-target="rest"
                style={{
                  position: "absolute",
                  left: REST[layout].x,
                  top: REST[layout].y,
                  width: 1,
                  height: 1,
                }}
              />
            </div>
          );
        }}
      </Stage>
    </div>
  );
}
