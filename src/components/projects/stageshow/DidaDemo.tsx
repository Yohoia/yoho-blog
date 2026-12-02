"use client";

import { useMemo } from "react";
import {
  Check,
  ChevronDown,
  Minimize2,
  Moon,
  Pin,
  Search,
} from "lucide-react";
import type { Locale } from "@/config/locale";
import { Collapse, Roll, Stage, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./dida-demo.css";

type DidaState = {
  checked: boolean;
  collapsed: boolean;
  minimized: boolean;
};

const INITIAL: DidaState = {
  checked: false,
  collapsed: false,
  minimized: false,
};

const POSTER: DidaState = {
  checked: true,
  collapsed: false,
  minimized: false,
};

const COPY = {
  zh: {
    ariaLabel:
      "DiDa 交互演示：在磨砂玻璃桌面待办清单中勾选完成一项任务，再将其收起为显示剩余两项任务的悬浮球。",
    tabs: ["待办", "暂缓", "已完成"] as const,
    group: "今天",
    tasks: ["整理项目笔记", "更新应用截图", "写一篇博客"] as const,
    orbSub: "剩余待办",
  },
  en: {
    ariaLabel:
      "DiDa demo: check off a task in the frosted-glass macOS desktop widget, then shrink it into a floating orb showing 2 tasks left.",
    tabs: ["To-do", "Later", "Done"] as const,
    group: "Today",
    tasks: [
      "Organize project notes",
      "Update app screenshots",
      "Write a blog post",
    ] as const,
    orbSub: "Tasks left",
  },
} as const;

const REST = {
  wide: { x: 344, y: 232 },
  compact: { x: 282, y: 222 },
};

function makeScript() {
  return async function script(a: Act<DidaState>) {
    // Calm opening: frosted-glass widget floating over alpine wallpaper
    await a.wait(900);

    // 1. Click checkbox on task 1 -> ticks & strikes through
    a.mark("check");
    await a.move({ at: "check-0", x: 0.5, y: 0.5 });
    await a.wait(220);
    await a.click();
    await a.set({ checked: true });
    await a.wait(620);

    // 2. Completed task collapses smoothly out of Today list (count 3 -> 2)
    a.mark("collapse");
    await a.set({ collapsed: true });
    await a.wait(560);

    // 3. Click Minimize -> frosted widget shrinks into translucent floating orb (2)
    a.mark("minimize");
    await a.move({ at: "minimize", x: 0.5, y: 0.5 });
    await a.wait(240);
    await a.click();
    await a.set({ minimized: true });
    await a.move("rest");
    a.mark("payoff");
    await a.wait(2200);

    // 4. Caused reset: Click floating orb to expand back into widget & restore list
    a.mark("restore");
    await a.move({ at: "orb", x: 0.5, y: 0.5 });
    await a.wait(240);
    await a.click();
    await a.set({ minimized: false });
    await a.move("rest");
    await a.wait(480);
    await a.set({ collapsed: false, checked: false });
    await a.wait(520);
  };
}

export function DidaDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);

  return (
    <div
      className="project-preview dida-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<DidaState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={POSTER}
        script={script}
        theme={theme}
        accent="#4a6382"
        cursor={{ at: REST, ripple: true }}
        className="dd-demo"
      >
        {(s, _rect, layout) => {
          const remaining = s.checked ? "2" : "3";

          return (
            <div className="dd-wallpaper">
              {/* Soft atmospheric wallpaper light shapes */}
              <span className="dd-glow dd-glow--a" aria-hidden="true" />
              <span className="dd-glow dd-glow--b" aria-hidden="true" />

              {/* Frosted-Glass Floating Desktop Widget */}
              <div
                className="dd-widget"
                data-minimized={s.minimized || undefined}
                aria-hidden={s.minimized}
                data-crop
              >
                <div className="dd-toolbar">
                  <div className="dd-tool-group">
                    <span className="dd-tool-ico">
                      <Pin size={12} strokeWidth={1.85} />
                    </span>
                    <span className="dd-tool-ico">
                      <Search size={12} strokeWidth={1.85} />
                    </span>
                  </div>
                  <span className="dd-wordmark">DiDa</span>
                  <div className="dd-tool-group">
                    <span
                      className="dd-tool-ico dd-tool-ico--action"
                      data-target="minimize"
                      data-cursor={!s.minimized ? "hand" : undefined}
                    >
                      <Minimize2 size={12} strokeWidth={1.9} />
                    </span>
                    <span className="dd-tool-ico">
                      <Moon size={12} strokeWidth={1.85} />
                    </span>
                  </div>
                </div>

                <div className="dd-tabs">
                  {c.tabs.map((tab, i) => (
                    <span
                      key={tab}
                      className="dd-tab"
                      data-active={i === 0 || undefined}
                    >
                      <Text>{tab}</Text>
                      {i === 0 && (
                        <span className="dd-tab-count">
                          <Roll variant="fade">{remaining}</Roll>
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="dd-group">
                  <ChevronDown size={12} strokeWidth={2} />
                  <Text className="dd-group__label">{c.group}</Text>
                </div>

                <div className="dd-list">
                  <Collapse open={!s.collapsed}>
                    <div className="dd-task dd-task--focus">
                      <span
                        className="dd-check"
                        data-checked={s.checked || undefined}
                        data-target="check-0"
                        data-cursor={!s.minimized ? "hand" : undefined}
                      >
                        <Check
                          size={10}
                          strokeWidth={2.8}
                          className="dd-check__tick"
                        />
                      </span>
                      <span
                        className="dd-task__label"
                        data-checked={s.checked || undefined}
                      >
                        <Text>{c.tasks[0]}</Text>
                      </span>
                    </div>
                  </Collapse>

                  {c.tasks.slice(1).map((task) => (
                    <div key={task} className="dd-task">
                      <span className="dd-check" aria-hidden="true" />
                      <span className="dd-task__label">
                        <Text>{task}</Text>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Translucent Frosted Floating Ball (minimized state) */}
              <div
                className="dd-orb-wrap"
                data-on={s.minimized || undefined}
                aria-hidden={!s.minimized}
              >
                <div
                  className="dd-orb"
                  data-target="orb"
                  data-cursor={s.minimized ? "hand" : undefined}
                >
                  <span className="dd-orb__num">2</span>
                </div>
                <span className="dd-orb__cap">
                  <Text>{c.orbSub}</Text>
                </span>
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
