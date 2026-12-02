"use client";

import { useMemo } from "react";
import {
  ArrowRight,
  Bookmark,
  Camera,
  Check,
  FileText,
  Folder,
  TextSelect,
} from "lucide-react";
import type { Locale } from "@/config/locale";
import { Bar, Stage, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./clipper-demo.css";

type ClipMode = "article" | "selection" | "screenshot";

type ClipperState = {
  mode: ClipMode;
  highlighted: boolean;
  saved: boolean;
};

const INITIAL: ClipperState = {
  mode: "article",
  highlighted: false,
  saved: false,
};

const POSTER: ClipperState = {
  mode: "article",
  highlighted: true,
  saved: true,
};

const COPY = {
  zh: {
    ariaLabel:
      "拾页 PageHush Clipper 演示：在网页右侧打开剪藏面板，识别文章正文并一键保存为页息 Markdown 草稿。",
    url: "notes.dev/ml-intro",
    articleTitle: "机器学习概述",
    articleLead: "模型总结数据的内在规律，用数学语言描述参数系统。",
    brand: "拾页",
    clipBtn: "剪藏",
    modes: [
      { id: "article", label: "网页正文" },
      { id: "selection", label: "选中内容" },
      { id: "screenshot", label: "屏幕截图" },
    ] as const,
    folder: "学习",
    savedTitle: "已经留住了。",
    savedMeta: "已保存为草稿 · 学习",
    openBtn: "在页息中打开",
    backBtn: "返回剪藏",
  },
  en: {
    ariaLabel:
      "PageHush Clipper demo: extract a clean web article in the docked extension drawer and save it as a Markdown draft.",
    url: "notes.dev/ml-intro",
    articleTitle: "ML Fundamentals",
    articleLead: "A model captures patterns in data with learned parameters.",
    brand: "Clipper",
    clipBtn: "Clip",
    modes: [
      { id: "article", label: "Article" },
      { id: "selection", label: "Selection" },
      { id: "screenshot", label: "Screenshot" },
    ] as const,
    folder: "Study",
    savedTitle: "Clipped & saved.",
    savedMeta: "Saved as draft · Study",
    openBtn: "Open in PageHush",
    backBtn: "Back",
  },
} as const;

const REST = {
  wide: { x: 46, y: 242 },
  compact: { x: 26, y: 228 },
};

function makeScript() {
  return async function script(a: Act<ClipperState>) {
    // Calm opening: web article on left, docked 拾页 extension panel on right
    await a.wait(850);

    // 1. Click Article mode -> highlights extracted body cleanly on the web page
    a.mark("extract");
    await a.move({ at: "mode-article", x: 0.52, y: 0.5 });
    await a.wait(220);
    await a.click();
    await a.set({ mode: "article", highlighted: true });
    await a.wait(620);

    // 2. Click deep-moss Clip button -> transitions to folded-paper success state
    a.mark("clip");
    await a.move({ at: "clip-btn", x: 0.52, y: 0.5 });
    await a.wait(240);
    await a.click();
    await a.set({ saved: true });
    await a.move("rest");
    a.mark("payoff");
    await a.wait(2300);

    // 3. Caused reset: click Back inside success view to return to clip drawer
    a.mark("reset");
    await a.move({ at: "back-btn", x: 0.82, y: 0.55 });
    await a.wait(220);
    await a.click();
    await a.set({ saved: false, highlighted: false });
    await a.move("rest");
    await a.wait(500);
  };
}

export function ClipperDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);

  return (
    <div
      className="project-preview clipper-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<ClipperState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={POSTER}
        script={script}
        theme={theme}
        accent="#466048"
        cursor={{ at: REST, ripple: true }}
        className="cl-demo"
      >
        {(s, _rect, layout) => {
          const compact = layout === "compact";
          const modeIcons = {
            article: FileText,
            selection: TextSelect,
            screenshot: Camera,
          } as const;

          return (
            <div className="cl-scene">
              {/* Background Web Page Canvas (bleeding cleanly off left & bottom) */}
              <div className="cl-webpage" data-crop aria-hidden="true">
                <div className="cl-webbar">
                  <span className="cl-webbar__pill">
                    <Text>{c.url}</Text>
                  </span>
                </div>
                <div className="cl-article">
                  <div
                    className="cl-extract-box"
                    data-on={s.highlighted || undefined}
                  >
                    <div className="cl-article__title">
                      <Text>{c.articleTitle}</Text>
                    </div>
                    <p className="cl-article__lead">{c.articleLead}</p>
                  </div>
                  <div className="cl-article__noise">
                    <Bar w={compact ? 82 : 124} h={5} tone={2} />
                    <Bar w={compact ? 64 : 96} h={5} tone={1} />
                    <Bar w={compact ? 74 : 110} h={5} tone={1} />
                  </div>
                </div>
              </div>

              {/* Right-Docked 拾页 Chrome Extension Drawer */}
              <aside className="cl-drawer" data-crop>
                {/* View 1: Clip Controls */}
                <div
                  className="cl-view cl-view--clip"
                  data-active={!s.saved || undefined}
                  aria-hidden={s.saved}
                >
                  <div className="cl-head">
                    <div className="cl-brand">
                      <img
                        src="/media/projects/web-clipper-logo.png"
                        alt=""
                        width={16}
                        height={16}
                        className="cl-brand__logo"
                      />
                      <Text className="cl-brand__name">{c.brand}</Text>
                    </div>
                    <span className="cl-folder-chip">
                      <Folder size={10} strokeWidth={2} />
                      <Text>{c.folder}</Text>
                    </span>
                  </div>

                  <div
                    className="cl-clip-btn"
                    data-target="clip-btn"
                    data-cursor={!s.saved ? "hand" : undefined}
                  >
                    <Bookmark size={12} strokeWidth={2} />
                    <Text className="cl-clip-btn__label">{c.clipBtn}</Text>
                    <span className="cl-clip-btn__kbd">⌘↵</span>
                  </div>

                  <div className="cl-modes">
                    {c.modes.map((m) => {
                      const Icon = modeIcons[m.id];
                      const active = s.mode === m.id;
                      return (
                        <div
                          key={m.id}
                          className="cl-mode-row"
                          data-active={active || undefined}
                          data-target={
                            m.id === "article" ? "mode-article" : undefined
                          }
                          data-cursor={
                            !s.saved && m.id === "article" ? "hand" : undefined
                          }
                        >
                          <span className="cl-mode-ico">
                            <Icon size={12} strokeWidth={1.85} />
                          </span>
                          <Text className="cl-mode-label">{m.label}</Text>
                          {active && (
                            <span className="cl-mode-check">
                              <Check size={12} strokeWidth={2.4} />
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* View 2: Authentic Folded-Corner Paper Success State */}
                <div
                  className="cl-view cl-view--saved"
                  data-active={s.saved || undefined}
                  aria-hidden={!s.saved}
                >
                  <div className="cl-paper-mark" aria-hidden="true">
                    <span className="cl-paper-mark__fold" />
                    <Check size={16} strokeWidth={2.4} />
                  </div>
                  <div className="cl-saved__copy">
                    <Text className="cl-saved__title">{c.savedTitle}</Text>
                    <Text className="cl-saved__meta">{c.savedMeta}</Text>
                  </div>
                  <div className="cl-saved__actions">
                    <span className="cl-open-btn">
                      <Text>{c.openBtn}</Text>
                      <ArrowRight size={12} strokeWidth={2} />
                    </span>
                    <span
                      className="cl-back-btn"
                      data-target="back-btn"
                      data-cursor={s.saved ? "hand" : undefined}
                    >
                      <Text>{c.backBtn}</Text>
                    </span>
                  </div>
                </div>
              </aside>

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
