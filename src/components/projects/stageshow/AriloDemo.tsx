"use client";

import { useMemo } from "react";
import { Check, Link2, Palette, Search, Type } from "lucide-react";
import type { Locale } from "@/config/locale";
import { Bar, Stage, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./arilo-demo.css";

type AriloPhase = "open" | "selected" | "pasted" | "closed";

type AriloState = {
  phase: AriloPhase;
  showBadges: boolean;
  freshPaste: boolean;
};

const INITIAL: AriloState = {
  phase: "open",
  showBadges: false,
  freshPaste: false,
};

const POSTER: AriloState = {
  phase: "selected",
  showBadges: true,
  freshPaste: false,
};

const REST = {
  wide: { x: 354, y: 88 },
  compact: { x: 290, y: 82 },
};

const COPY = {
  zh: {
    ariaLabel:
      "Arilo 原版交互演示：从屏幕底部呼出 macOS 剪贴板历史面板，横向浏览文本、颜色与链接卡片，按 ⌘1 快捷粘贴到当前笔记。",
    noteTitle: "发布笔记",
    notePrev: "v0.1.0 原生 Go + MyGo 构建",
    snippet: "Arilo — 原生 Go 编写的 macOS 剪贴板管理器",
    snippetShort: "Arilo — 原生 macOS 剪贴板",
    search: "搜索历史…",
    tabHistory: "剪贴板",
    tabPin: "Pinboard",
    cardText: "文本",
    cardColor: "颜色",
    cardLink: "链接",
    now: "现在",
    chars: "24 个字符",
    linkTitle: "egoist/mygo",
    linkHost: "github.com",
    pastedBadge: "已粘贴",
  },
  en: {
    ariaLabel:
      "Arilo authentic demo: summon the bottom macOS clipboard history dock, browse text, color, and link cards, and paste with Cmd+1.",
    noteTitle: "Release notes",
    notePrev: "v0.1.0 built with Go + MyGo",
    snippet: "Arilo — Native Go clipboard manager for macOS",
    snippetShort: "Arilo — Native macOS clipboard",
    search: "Search history…",
    tabHistory: "History",
    tabPin: "Pinboard",
    cardText: "Text",
    cardColor: "Color",
    cardLink: "Link",
    now: "Now",
    chars: "45 chars",
    linkTitle: "egoist/mygo",
    linkHost: "github.com",
    pastedBadge: "Pasted",
  },
} as const;

function makeScript() {
  return async function script(a: Act<AriloState>) {
    // Calm opening: blurred macOS desktop + note above, Arilo bottom panel docked below
    await a.wait(900);

    // 1. Move cursor onto the first Text card and select it + show Cmd+1..3 badges
    a.mark("select");
    await a.move({ at: "clip-text", x: 0.56, y: 0.56 });
    await a.wait(220);
    await a.click();
    await a.set({ phase: "selected", showBadges: true });
    await a.wait(900);

    // 2. Press Cmd+1 -> bottom panel slides away cleanly & text pastes into active note
    a.mark("paste");
    await a.key("cmd+1");
    await a.set({ phase: "pasted", showBadges: false, freshPaste: true });
    await a.move("rest");
    await a.wait(650);
    await a.set({ freshPaste: false });
    a.mark("payoff");
    await a.wait(1950);

    // 3. Caused reset: Cmd+Z undoes paste, Shift+Cmd+V summons Arilo bottom panel back
    a.mark("reset");
    await a.key("cmd+z");
    await a.set({ phase: "closed", freshPaste: false });
    await a.wait(420);
    await a.key("shift+cmd+v");
    await a.set(INITIAL);
    await a.wait(500);
  };
}

export function AriloDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);

  return (
    <div
      className="project-preview arilo-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<AriloState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={POSTER}
        script={script}
        theme={theme}
        accent="#2e72f6"
        cursor={{ at: REST, ripple: true }}
        keys="bottom-right"
        className="ar-demo"
      >
        {(s, _rect, layout) => {
          const compact = layout === "compact";
          const panelOpen = s.phase === "open" || s.phase === "selected";
          const selected = s.phase === "selected";
          const pasted = s.phase === "pasted";

          return (
            <div className="ar-stage">
              {/* Background macOS Target Note Surface */}
              <section className="ar-note">
                <div className="ar-note__head">
                  <Text className="ar-note__title">{c.noteTitle}</Text>
                  <span
                    className="ar-pasted-pill"
                    data-on={pasted || undefined}
                    aria-hidden={!pasted}
                  >
                    <Check size={10} strokeWidth={2.6} />
                    <Text>{c.pastedBadge}</Text>
                  </span>
                </div>

                <div className="ar-note__lines">
                  <div className="ar-note__prev">
                    <Text>{c.notePrev}</Text>
                  </div>
                  <div className="ar-note__live">
                    <span
                      className="ar-note__caret"
                      data-hide={pasted || undefined}
                      aria-hidden="true"
                    />
                    <span
                      className="ar-note__inserted"
                      data-on={pasted || undefined}
                      data-fresh={s.freshPaste || undefined}
                    >
                      <Text>{compact ? c.snippetShort : c.snippet}</Text>
                    </span>
                  </div>
                </div>

                <div className="ar-note__filler" aria-hidden="true">
                  <Bar w={compact ? 180 : 230} h={5} tone={2} />
                  <Bar w={compact ? 132 : 176} h={5} tone={1} />
                  <Bar w={compact ? 156 : 204} h={5} tone={1} />
                </div>
              </section>

              {/* Signature Arilo Frosted Bottom Clipboard Panel (matching assets/readme/panel.png!) */}
              <div
                className="ar-dock"
                data-open={panelOpen || undefined}
                aria-hidden={!panelOpen}
                data-crop
              >
                {/* Top toolbar inside bottom panel */}
                <div className="ar-toolbar">
                  <div className="ar-brand">
                    <img
                      src="/media/projects/arilo.png"
                      alt=""
                      width={14}
                      height={14}
                      className="ar-brand__icon"
                    />
                    <span className="ar-search">
                      <Search size={10} strokeWidth={2.2} />
                      <Text className="ar-search__text">{c.search}</Text>
                    </span>
                  </div>
                  <div className="ar-tabs">
                    <span className="ar-tab" data-active>
                      <Text>{c.tabHistory}</Text>
                    </span>
                    {!compact && (
                      <span className="ar-tab">
                        <Text>{c.tabPin}</Text>
                      </span>
                    )}
                  </div>
                </div>

                {/* Horizontal Card Strip: Text (selected) + Color (#0A84FF) + Link (github.com) */}
                <div className="ar-strip">
                  {/* Card 1: Text */}
                  <article
                    className="ar-card ar-card--text"
                    data-selected={selected || undefined}
                    data-target="clip-text"
                    data-cursor={panelOpen ? "hand" : undefined}
                    data-crop
                  >
                    <div className="ar-card__head">
                      <div className="ar-card__kind">
                        <Text className="ar-card__type">{c.cardText}</Text>
                        <Text className="ar-card__time">{c.now}</Text>
                      </div>
                      <span className="ar-card__app" aria-hidden="true">
                        <Type size={10} strokeWidth={2.2} />
                      </span>
                    </div>
                    <div className="ar-card__body ar-card__body--text">
                      <p className="ar-card__snippet">
                        {compact ? c.snippetShort : c.snippet}
                      </p>
                      <div className="ar-card__foot">
                        <Text className="ar-card__meta">{c.chars}</Text>
                        <span
                          className="ar-qbadge"
                          data-on={s.showBadges || undefined}
                        >
                          ⌘1
                        </span>
                      </div>
                    </div>
                  </article>

                  {/* Card 2: Full-bleed Cobalt Color Swatch (#0A84FF — verbatim from panel.png!) */}
                  <article className="ar-card ar-card--color" data-crop>
                    <div className="ar-card__head">
                      <div className="ar-card__kind">
                        <Text className="ar-card__type">{c.cardColor}</Text>
                        <Text className="ar-card__time">{c.now}</Text>
                      </div>
                      <span className="ar-card__app" aria-hidden="true">
                        <Palette size={10} strokeWidth={2.2} />
                      </span>
                    </div>
                    <div className="ar-card__body ar-card__body--swatch">
                      <span className="ar-swatch__hex">#0A84FF</span>
                      <span
                        className="ar-qbadge ar-qbadge--light"
                        data-on={s.showBadges || undefined}
                      >
                        ⌘2
                      </span>
                    </div>
                  </article>

                  {/* Card 3: Link Preview (egoist/mygo — peeking on wide) */}
                  {!compact && (
                    <article
                      className="ar-card ar-card--link"
                      data-crop
                      aria-hidden="true"
                    >
                      <div className="ar-card__head">
                        <div className="ar-card__kind">
                          <Text className="ar-card__type">{c.cardLink}</Text>
                          <Text className="ar-card__time">{c.now}</Text>
                        </div>
                        <span className="ar-card__app">
                          <Link2 size={10} strokeWidth={2.2} />
                        </span>
                      </div>
                      <div className="ar-card__body ar-card__body--link">
                        <span className="ar-link__repo">{c.linkTitle}</span>
                        <span className="ar-link__host">{c.linkHost}</span>
                      </div>
                    </article>
                  )}
                </div>
              </div>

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
