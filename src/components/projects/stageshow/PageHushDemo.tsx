"use client";

import { useMemo } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bold,
  Check,
  Heading2,
  Italic,
  PenLine,
  Quote,
  Save,
  Undo2,
} from "lucide-react";
import type { Locale } from "@/config/locale";
import {
  Bar,
  Roll,
  Stage,
  States,
  Text,
  Toast,
  type Act,
  type Layout,
} from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./pagehush-demo.css";

type PageHushState = {
  view: "card" | "editor";
  typed: string;
  focused: boolean;
  typing: boolean;
  saved: boolean;
  status: "draft" | "published";
  btnState: "publish" | "confirmed" | "undo";
  toast: boolean;
};

const INITIAL: PageHushState = {
  view: "card",
  typed: "",
  focused: false,
  typing: false,
  saved: false,
  status: "draft",
  btnState: "publish",
  toast: false,
};

const POSTER: PageHushState = {
  view: "card",
  typed: "",
  focused: false,
  typing: false,
  saved: true,
  status: "published",
  btnState: "confirmed",
  toast: true,
};

const COPY = {
  zh: {
    ariaLabel:
      "PageHush 交互演示：打开文章草稿，在安静的纸面编辑器里补完句子并保存，随后一键发布文章。",
    brand: "页息",
    topic: "随笔",
    draft: "草稿",
    published: "已发布",
    title: "一个人走路时",
    excerpt: "独处时，世界会悄悄变得温柔。",
    tags: ["#独处", "#散步"] as const,
    date: "03-08",
    editLabel: "编辑",
    editorPrefix: "在独处的行走中，",
    editorTyped: "世界会悄悄变得温柔。",
    typeInterval: 86,
    toastPublished: "文章当前已发布",
  },
  en: {
    ariaLabel:
      "PageHush demo: open a draft manuscript, finish a sentence in the paper editor, save, and publish.",
    brand: "PageHush",
    topic: "Essay",
    draft: "Draft",
    published: "Published",
    title: "Walking Alone",
    excerpt: "A quiet walk where the city slows.",
    tags: ["#solo", "#walk"] as const,
    date: "Mar 08",
    editLabel: "Edit",
    editorPrefix: "On a quiet walk, ",
    editorTyped: "the city grows gentle.",
    typeInterval: 48,
    toastPublished: "Article published",
  },
} as const;

const REST = {
  wide: { x: 356, y: 244 },
  compact: { x: 294, y: 232 },
};

function makeScript(locale: Locale) {
  const c = COPY[locale];
  return async function script(a: Act<PageHushState>) {
    // Calm opening: editorial manuscript sheet on warm linen desk
    await a.wait(850);

    // 1. Click Edit pill to enter distraction-free paper editor
    a.mark("open");
    await a.move({ at: "edit-btn", x: 0.52, y: 0.5 });
    await a.wait(260);
    await a.click();
    await a.set({ view: "editor" });
    await a.wait(580);

    // 2. Click onto prose line, type closing sentence, save
    a.mark("write");
    await a.click({ at: "editor-line", x: 0.56, y: 0.45 });
    await a.set({ focused: true, typing: true });
    await a.type("typed", c.editorTyped, { interval: c.typeInterval });
    await a.set({ typing: false });
    await a.wait(340);

    a.mark("save");
    await a.move({ at: "save", x: 0.5, y: 0.5 });
    await a.wait(200);
    await a.click();
    await a.set({ saved: true, focused: false });
    await a.wait(560);

    // 3. Return to editorial card & publish with one click
    a.mark("back");
    await a.click({ at: "back", x: 0.5, y: 0.5 });
    await a.set({ view: "card" });
    await a.wait(560);

    a.mark("publish");
    await a.move({ at: "publish", x: 0.5, y: 0.5 });
    await a.wait(260);
    await a.click();
    await a.set({
      status: "published",
      btnState: "confirmed",
      toast: true,
    });
    await a.move("rest");
    a.mark("payoff");
    await a.wait(2200);

    // 4. Toast clears, button settles to Undo, click reverts cleanly to Draft
    await a.set({ toast: false, btnState: "undo" });
    await a.wait(480);
    a.mark("revert");
    await a.move({ at: "publish", x: 0.5, y: 0.5 });
    await a.wait(220);
    await a.click();
    await a.set({ status: "draft", btnState: "publish" });
    await a.move("rest");
    await a.wait(440);

    await a.snap({
      typed: "",
      saved: false,
      focused: false,
      typing: false,
    });
    await a.wait(360);
  };
}

export function PageHushDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(locale), [locale]);

  return (
    <div
      className="project-preview pagehush-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<PageHushState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={POSTER}
        script={script}
        theme={theme}
        accent="#607152"
        cursor={{ at: REST, ripple: true }}
        className="ph-demo"
      >
        {(s, _rect, layout: Layout) => {
          const compact = layout === "compact";
          const isCard = s.view === "card";
          const statusLabel = s.status === "published" ? c.published : c.draft;

          return (
            <div className="ph-desk">
              {/* Stacked archival back page edge for editorial depth */}
              <div className="ph-folio-back" aria-hidden="true" />

              {/* Main Frameless Warm Rice-Paper Editorial Sheet */}
              <article className="ph-folio" data-crop>
                {/* View 1: Editorial Article Card */}
                <div
                  className="ph-view ph-view--card"
                  data-active={isCard || undefined}
                  aria-hidden={!isCard}
                >
                  <div className="ph-head">
                    <div className="ph-brand">
                      <img
                        src="/media/projects/pagehush.png"
                        alt=""
                        width={16}
                        height={16}
                        className="ph-brand__mark"
                      />
                      <Text className="ph-brand__name">{c.brand}</Text>
                      <span className="ph-head__sep" aria-hidden="true">
                        /
                      </span>
                      <Text className="ph-head__topic">{c.topic}</Text>
                    </div>
                    <span className="ph-status" data-status={s.status}>
                      <span className="ph-status__dot" />
                      <Roll variant="fade" align="end">
                        {statusLabel}
                      </Roll>
                    </span>
                  </div>

                  {/* Wide editorial photograph */}
                  <div className="ph-hero-photo" data-crop>
                    <img
                      src="/media/projects/pagehush-cover.jpg"
                      alt=""
                      width={312}
                      height={104}
                      className="ph-hero-photo__img"
                    />
                  </div>

                  {/* Serif Title & Excerpt */}
                  <div className="ph-copy">
                    <Text className="ph-copy__title">{c.title}</Text>
                    <Text className="ph-copy__excerpt">{c.excerpt}</Text>
                  </div>

                  {/* Footer Actions */}
                  <div className="ph-foot">
                    <div className="ph-tags">
                      {c.tags.map((tag) => (
                        <Text key={tag} className="ph-tag">
                          {tag}
                        </Text>
                      ))}
                    </div>
                    <div className="ph-actions">
                      <span
                        className="ph-edit-pill"
                        data-target="edit-btn"
                        data-cursor={isCard ? "hand" : undefined}
                      >
                        <PenLine size={11} strokeWidth={2} />
                        <Text>{c.editLabel}</Text>
                      </span>
                      <span
                        className="ph-pub-btn"
                        data-target="publish"
                        data-cursor={isCard ? "hand" : undefined}
                        data-state={s.btnState}
                      >
                        <States
                          value={s.btnState}
                          states={{
                            publish: (
                              <span className="ph-ico-box">
                                <ArrowUpRight size={12} strokeWidth={2.1} />
                              </span>
                            ),
                            confirmed: (
                              <span className="ph-ico-box">
                                <Check size={12} strokeWidth={2.5} />
                              </span>
                            ),
                            undo: (
                              <span className="ph-ico-box">
                                <Undo2 size={12} strokeWidth={2.1} />
                              </span>
                            ),
                          }}
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* View 2: Distraction-Free Paper Editor */}
                <div
                  className="ph-view ph-view--editor"
                  data-active={!isCard || undefined}
                  aria-hidden={isCard}
                >
                  <div className="ph-ed-bar">
                    <span
                      className="ph-ico-btn"
                      data-target="back"
                      data-cursor={!isCard ? "hand" : undefined}
                    >
                      <ArrowLeft size={12} strokeWidth={2} />
                    </span>

                    <div className="ph-ed-tools" aria-hidden="true">
                      <span className="ph-ed-tool">
                        <Heading2 size={12} strokeWidth={1.85} />
                      </span>
                      <span className="ph-ed-tool">
                        <Bold size={12} strokeWidth={1.85} />
                      </span>
                      <span className="ph-ed-tool">
                        <Italic size={12} strokeWidth={1.85} />
                      </span>
                      <span className="ph-ed-tool">
                        <Quote size={12} strokeWidth={1.85} />
                      </span>
                    </div>

                    <span
                      className="ph-ico-btn ph-save-btn"
                      data-target="save"
                      data-cursor={!isCard ? "hand" : undefined}
                      data-saved={s.saved || undefined}
                    >
                      <States
                        value={s.saved ? "saved" : "save"}
                        states={{
                          save: (
                            <span className="ph-ico-box">
                              <Save size={12} strokeWidth={1.9} />
                            </span>
                          ),
                          saved: (
                            <span className="ph-ico-box">
                              <Check size={12} strokeWidth={2.5} />
                            </span>
                          ),
                        }}
                      />
                    </span>
                  </div>

                  <div className="ph-ed-meta">
                    <Text className="ph-ed-title">{c.title}</Text>
                    <Text className="ph-ed-date">{`${c.topic} · ${c.date}`}</Text>
                  </div>

                  <div
                    className="ph-ed-canvas"
                    data-cursor={!isCard ? "ibeam" : undefined}
                  >
                    <div className="ph-ed-line" data-target="editor-line">
                      <span>{c.editorPrefix}</span>
                      <span className="ph-ed-typed" data-typing>
                        {s.typed}
                      </span>
                      <span
                        className="ph-caret"
                        data-show={s.focused || undefined}
                        data-typing={s.typing || undefined}
                      />
                    </div>
                    <div className="ph-ed-filler">
                      <Bar w={compact ? 196 : 244} h={6} tone={2} />
                      <Bar w={compact ? 148 : 186} h={6} tone={1} />
                    </div>
                  </div>
                </div>
              </article>

              <div className="ph-toast-slot">
                <Toast
                  show={s.toast}
                  className="ph-toast"
                  icon={<Check size={12} strokeWidth={2.4} />}
                >
                  {c.toastPublished}
                </Toast>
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
