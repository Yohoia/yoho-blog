"use client";

import { useMemo } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MonitorPlay,
  Play,
  VolumeX,
} from "lucide-react";
import type { Locale } from "@/config/locale";
import { Roll, Stage, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./rimo-demo.css";

type PressDir = "none" | "right" | "left";

type RimoState = {
  slide: 0 | 1;
  pressed: PressDir;
  signal: PressDir;
};

const INITIAL: RimoState = {
  slide: 0,
  pressed: "none",
  signal: "none",
};

const COPY = {
  zh: {
    ariaLabel:
      "Rimo 交互演示：按下 Apple TV Siri Remote 的方向键，实时触发 Keynote 幻灯片翻页映射。",
    profile: "Keynote",
    status: "已连接",
    mapping: {
      idle: { trigger: "右方向 · 单击", action: "下一张" },
      right: { trigger: "右方向 · 单击", action: "下一张" },
      left: { trigger: "左方向 · 单击", action: "上一张" },
    },
    slides: [
      {
        index: "01 / 02",
        kicker: "Rimo · 演示模式",
        title: "项目介绍",
        sub: "用 Siri Remote 控制你的 Mac",
        footLeft: "蓝牙直连",
        footRight: "自动切配置",
      },
      {
        index: "02 / 02",
        kicker: "Rimo · 手势映射",
        title: "设计方案",
        sub: "按前台应用自动切换快捷键",
        footLeft: "单击 · 翻页",
        footRight: "长按 · 快捷指令",
      },
    ] as const,
  },
  en: {
    ariaLabel:
      "Rimo demo: click Right or Left on the Apple TV Siri Remote to drive Keynote slides via mapped shortcuts.",
    profile: "Keynote",
    status: "Connected",
    mapping: {
      idle: { trigger: "Right · click", action: "Next slide" },
      right: { trigger: "Right · click", action: "Next slide" },
      left: { trigger: "Left · click", action: "Prev slide" },
    },
    slides: [
      {
        index: "01 / 02",
        kicker: "Rimo · Deck profile",
        title: "Introduction",
        sub: "Control your Mac with Siri Remote",
        footLeft: "Bluetooth HID",
        footRight: "Auto profile",
      },
      {
        index: "02 / 02",
        kicker: "Rimo · Key mapping",
        title: "Design proposal",
        sub: "Shortcuts follow the active app",
        footLeft: "Click · Next",
        footRight: "Hold · Shortcut",
      },
    ] as const,
  },
} as const;

function makeScript() {
  return async function script(a: Act<RimoState>) {
    // Calm opening on Slide 01
    await a.wait(1100);

    // 1. Physical Right clickpad press -> mapping triggers -> Slide 02 fades in
    a.mark("press-right");
    await a.set({ pressed: "right", signal: "right" });
    await a.wait(220);
    await a.set({ slide: 1 });
    await a.wait(240);
    await a.set({ pressed: "none" });
    await a.wait(360);

    // Hold Slide 02 settled with active mapping readout (payoff frame)
    a.mark("payoff");
    await a.wait(2200);

    // 2. Caused reset: Left clickpad press -> Slide 01 returns
    a.mark("press-left");
    await a.set({ pressed: "left", signal: "left" });
    await a.wait(220);
    await a.set({ slide: 0 });
    await a.wait(240);
    await a.set({ pressed: "none" });
    await a.wait(420);
    await a.set({ signal: "none" });
    await a.wait(500);
  };
}

function SiriRemote({ pressed }: { pressed: PressDir }) {
  return (
    <div
      className="rm-remote"
      data-pressed={pressed !== "none" ? pressed : undefined}
      aria-hidden="true"
    >
      <span className="rm-remote__power" />

      {/* Circular Clickpad Ring */}
      <div
        className="rm-pad"
        data-pressed={pressed !== "none" ? pressed : undefined}
      >
        <span className="rm-pad__dot rm-pad__dot--up" />
        <span className="rm-pad__dot rm-pad__dot--down" />
        <span
          className="rm-pad__dir rm-pad__dir--left"
          data-active={pressed === "left" || undefined}
        >
          <ChevronLeft size={10} strokeWidth={2.4} />
        </span>
        <span
          className="rm-pad__dir rm-pad__dir--right"
          data-active={pressed === "right" || undefined}
        >
          <ChevronRight size={10} strokeWidth={2.4} />
        </span>
        <span className="rm-pad__center" />
      </div>

      {/* Physical Lower Buttons */}
      <div className="rm-keys">
        <span className="rm-key rm-key--round">‹</span>
        <span className="rm-key rm-key--round rm-key--tv">TV</span>
        <div className="rm-keys__left">
          <span className="rm-key rm-key--round">
            <Play size={8} strokeWidth={2.2} fill="currentColor" />
          </span>
          <span className="rm-key rm-key--round">
            <VolumeX size={8} strokeWidth={2.2} />
          </span>
        </div>
        <div className="rm-key rm-key--rocker">
          <span>+</span>
          <span className="rm-rocker__sep" />
          <span>−</span>
        </div>
      </div>
    </div>
  );
}

export function RimoDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);
  const poster = useMemo<RimoState>(
    () => ({
      slide: 1,
      pressed: "none",
      signal: "right",
    }),
    [],
  );

  return (
    <div
      className="project-preview rimo-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<RimoState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={poster}
        script={script}
        theme={theme}
        accent="#58a6ff"
        className="rm-demo"
      >
        {(s) => {
          const mapInfo =
            s.signal === "left"
              ? c.mapping.left
              : s.signal === "right"
                ? c.mapping.right
                : c.mapping.idle;

          return (
            <div className="rm-scene">
              {/* Left: Sculpted Physical Apple TV Siri Remote */}
              <div className="rm-hardware">
                <SiriRemote pressed={s.pressed} />
              </div>

              {/* Right: Active Profile Header + Mapping Pill + Slide Canvas */}
              <div className="rm-deck-col">
                <div className="rm-profile-row">
                  <span className="rm-app-chip">
                    <MonitorPlay size={12} strokeWidth={2} />
                    <Text className="rm-app-chip__name">{c.profile}</Text>
                  </span>
                  <span className="rm-bt-badge">
                    <span className="rm-bt-dot" aria-hidden="true" />
                    <Text className="rm-bt-label">{c.status}</Text>
                  </span>
                </div>

                <div
                  className="rm-map-bar"
                  data-pulse={s.pressed !== "none" || undefined}
                >
                  <span className="rm-map-trigger">
                    <Roll variant="fade">{mapInfo.trigger}</Roll>
                  </span>
                  <ArrowRight
                    size={12}
                    strokeWidth={2}
                    className="rm-map-arrow"
                  />
                  <span className="rm-map-action">
                    <Roll variant="fade">{mapInfo.action}</Roll>
                  </span>
                </div>

                {/* Keynote Slide Stage */}
                <div className="rm-viewport" data-crop>
                  {c.slides.map((slide, idx) => (
                    <section
                      key={slide.index}
                      className={`rm-slide rm-slide--${idx}`}
                      data-active={s.slide === idx || undefined}
                      aria-hidden={s.slide !== idx}
                    >
                      <div className="rm-slide__top">
                        <Text className="rm-slide__kicker">{slide.kicker}</Text>
                        <span className="rm-slide__num">{slide.index}</span>
                      </div>
                      <div className="rm-slide__body">
                        <Text className="rm-slide__title">{slide.title}</Text>
                        <Text className="rm-slide__sub">{slide.sub}</Text>
                      </div>
                      <div className="rm-slide__foot">
                        <Text className="rm-slide__meta">{slide.footLeft}</Text>
                        <span className="rm-slide__sep" aria-hidden="true">
                          ·
                        </span>
                        <Text className="rm-slide__meta">
                          {slide.footRight}
                        </Text>
                      </div>
                    </section>
                  ))}
                  <span className="rm-dots" aria-hidden="true">
                    <span
                      className="rm-dot"
                      data-on={s.slide === 0 || undefined}
                    />
                    <span
                      className="rm-dot"
                      data-on={s.slide === 1 || undefined}
                    />
                  </span>
                </div>
              </div>
            </div>
          );
        }}
      </Stage>
    </div>
  );
}
