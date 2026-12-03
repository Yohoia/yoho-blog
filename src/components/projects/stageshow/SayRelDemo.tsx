"use client";

import { useMemo, type CSSProperties } from "react";
import { Check, X } from "lucide-react";
import type { Locale } from "@/config/locale";
import { Stage, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./sayrel-demo.css";

type Phase = "idle" | "recording" | "refining" | "inserted";

type SayRelState = {
  phase: Phase;
  fnLit: boolean;
  chunkCount: number;
  freshInsert: boolean;
};

const INITIAL: SayRelState = {
  phase: "idle",
  fnLit: false,
  chunkCount: 0,
  freshInsert: false,
};

const COPY = {
  zh: {
    ariaLabel:
      "SayRel 原版交互演示：按下 Fn 启动黑色悬浮声波胶囊与深色实时字幕，点击白色确认键完成润写并插入当前文档。",
    modes: [
      { id: "dictate", label: "口述", keys: ["Fn"], accent: "none" },
      { id: "translate", label: "翻译", keys: ["Fn", "Shift"], accent: "blue" },
      { id: "ask", label: "提问", keys: ["Fn", "Space"], accent: "teal" },
    ] as const,
    docName: "会议纪要",
    line1: "周三完成接口联调与回归测试",
    chunks: [
      "呃，那个",
      "周四前",
      "我把更新",
      "发给大家吧",
    ] as readonly string[],
    polished: "周四前我会把更新发给大家。",
    thinking: "润写中",
  },
  en: {
    ariaLabel:
      "SayRel authentic demo: press Fn to launch the black floating waveform capsule and live transcript, click the white check to polish and insert into the active app.",
    modes: [
      { id: "dictate", label: "Dictate", keys: ["Fn"], accent: "none" },
      {
        id: "translate",
        label: "Translate",
        keys: ["Fn", "Shift"],
        accent: "blue",
      },
      { id: "ask", label: "Ask", keys: ["Fn", "Space"], accent: "teal" },
    ] as const,
    docName: "Meeting notes",
    line1: "Wrap up API QA on Wednesday",
    chunks: [
      "Uh,",
      "I’ll",
      "send",
      "the",
      "update",
      "by",
      "Thursday",
    ] as readonly string[],
    polished: "I’ll send everyone the update by Thursday.",
    thinking: "Thinking",
  },
} as const;

const REST = {
  wide: { x: 350, y: 242 },
  compact: { x: 288, y: 230 },
};

// 10 white waveform bars matching SayRel/Typeless floating bar
const WAVE_HEIGHTS = [5, 11, 16, 9, 18, 13, 8, 17, 11, 6] as const;

function makeScript(chunkTotal: number) {
  return async function script(a: Act<SayRelState>) {
    // Calm opening: SayRel architectural dot-grid stage + 3 shortcut modes + target note
    await a.wait(850);

    // 1. Press Fn -> authentic black 116×34 hands-free capsule rises
    a.mark("fn");
    await a.set({ fnLit: true });
    await a.wait(220);
    await a.set({ phase: "recording" });
    await a.wait(340);

    // 2. Real-time ASR live transcript streams inside #1D1A1A bubble above capsule
    a.mark("speak");
    for (let i = 1; i <= chunkTotal; i++) {
      await a.set({ chunkCount: i });
      await a.wait(240);
    }
    await a.wait(360);

    // 3. Click authentic white Finish button -> capsule morphs 116px -> 92px refining
    a.mark("finish");
    await a.move({ at: "finish", x: 0.5, y: 0.5 });
    await a.wait(220);
    await a.click();
    await a.set({ phase: "refining", fnLit: false });
    await a.move("rest");
    await a.wait(940);

    // 4. Polished prose drops into target document at cursor with royal-blue highlight wash
    a.mark("payoff");
    await a.set({ phase: "inserted", freshInsert: true, chunkCount: 0 });
    await a.wait(720);
    await a.set({ freshInsert: false });
    await a.wait(1900);

    // 5. Caused reset: Cmd+Z undoes the inserted line cleanly
    a.mark("undo");
    await a.key("cmd+z");
    await a.set({ phase: "idle", freshInsert: false, chunkCount: 0 });
    await a.wait(520);
  };
}

export function SayRelDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(c.chunks.length), [c.chunks.length]);
  const poster = useMemo<SayRelState>(
    () => ({
      phase: "recording",
      fnLit: true,
      chunkCount: c.chunks.length,
      freshInsert: false,
    }),
    [c.chunks.length],
  );

  return (
    <div
      className="project-preview sayrel-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<SayRelState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={poster}
        script={script}
        theme={theme}
        accent="#1f5df2"
        cursor={{ at: REST, ripple: true }}
        keys="bottom-right"
        className="sr-demo"
      >
        {(s, _rect, layout) => {
          const compact = layout === "compact";
          const recording = s.phase === "recording";
          const refining = s.phase === "refining";
          const inserted = s.phase === "inserted";
          const hudOpen = recording || refining;
          const showTranscript = recording && s.chunkCount > 0;
          const space = locale === "en" ? " " : "";
          const visibleModes = compact ? c.modes.slice(0, 2) : c.modes;

          return (
            <div className="sr-canvas">
              {/* Top: SayRel signature shortcut mode strip (Fn · Fn+Shift blue · Fn+Space teal) */}
              <div className="sr-modes-bar">
                <div className="sr-brand">
                  <img
                    src="/media/projects/sayrel.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="sr-brand__svg"
                  />
                  <Text className="sr-brand__name">sayrel</Text>
                </div>

                <div className="sr-shortcut-row">
                  {visibleModes.map((m) => {
                    const active = m.id === "dictate" && s.fnLit;
                    return (
                      <div
                        key={m.id}
                        className="sr-mode-item"
                        data-active={active || undefined}
                      >
                        <Text className="sr-mode-item__label">{m.label}</Text>
                        <span className="sr-caps">
                          {m.keys.map((k) => (
                            <span
                              key={k}
                              className="sr-cap"
                              data-accent={m.accent}
                              data-lit={active || undefined}
                              data-crop
                            >
                              {m.accent !== "none" && (
                                <span
                                  className="sr-cap__ribbon"
                                  data-accent={m.accent}
                                  aria-hidden="true"
                                />
                              )}
                              <span className="sr-cap__text">{k}</span>
                            </span>
                          ))}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Middle: Clean Target App Surface (white card light / #242121 dark) */}
              <section className="sr-doc">
                <div className="sr-doc__head">
                  <Text className="sr-doc__title">{c.docName}</Text>
                  <span className="sr-doc__badge">
                    <span className="sr-doc__dot" aria-hidden="true" />
                    <Text>Fn</Text>
                  </span>
                </div>

                <div className="sr-doc__lines">
                  <div className="sr-line sr-line--dim">
                    <span className="sr-bullet-slot" aria-hidden="true">
                      <span className="sr-bullet" />
                    </span>
                    <Text>{c.line1}</Text>
                  </div>
                  <div className="sr-line sr-line--live">
                    <span className="sr-bullet-slot" aria-hidden="true">
                      <span className="sr-bullet sr-bullet--accent" />
                    </span>
                    <span className="sr-live-slot">
                      <span
                        className="sr-caret"
                        data-hide={inserted || undefined}
                        aria-hidden="true"
                      />
                      <span
                        className="sr-inserted"
                        data-on={inserted || undefined}
                        data-fresh={s.freshInsert || undefined}
                      >
                        <Text>{c.polished}</Text>
                      </span>
                    </span>
                  </div>
                </div>
              </section>

              {/* Bottom Floating Overlay: Verbatim #1D1A1A Live Transcript + #000000 SayRel Capsule */}
              <div className="sr-float-zone">
                <div
                  className="sr-transcript"
                  data-on={showTranscript || undefined}
                  aria-hidden={!showTranscript}
                >
                  {c.chunks.map((chunk, i) => (
                    <span
                      key={i}
                      className="sr-chunk"
                      data-on={i < s.chunkCount || undefined}
                    >
                      {i > 0 ? space : ""}
                      {chunk}
                    </span>
                  ))}
                </div>

                <div
                  className="sr-capsule"
                  data-open={hudOpen || undefined}
                  data-mode={refining ? "refining" : "recording"}
                  data-crop
                >
                  {/* Hands-free recording: #424242 cancel X, white 10-bar waveform, pure white Finish check */}
                  <div
                    className="sr-cap-layer sr-cap-rec"
                    data-on={recording || undefined}
                  >
                    <span className="sr-cap-btn sr-cap-btn--cancel">
                      <X size={10} strokeWidth={2.4} />
                    </span>
                    <span className="sr-wave" aria-hidden="true">
                      {WAVE_HEIGHTS.map((h, i) => (
                        <span
                          key={i}
                          className="sr-wave__bar"
                          style={
                            {
                              "--sr-h": `${h}px`,
                              "--sr-d": `${i * 80}ms`,
                            } as CSSProperties
                          }
                        />
                      ))}
                    </span>
                    <span
                      className="sr-cap-btn sr-cap-btn--finish"
                      data-target="finish"
                      data-cursor={recording ? "hand" : undefined}
                    >
                      <Check size={10} strokeWidth={2.8} />
                    </span>
                  </div>

                  {/* Refining: 92×34 pure black pill + rgba(242,241,240,0.25) sweep + shimmer label */}
                  <div
                    className="sr-cap-layer sr-cap-ref"
                    data-on={refining || undefined}
                  >
                    <span
                      className="sr-ref-fill"
                      data-run={refining || undefined}
                    />
                    <Text className="sr-ref-label">{c.thinking}</Text>
                  </div>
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
