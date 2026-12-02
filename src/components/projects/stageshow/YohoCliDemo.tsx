"use client";

import { useMemo } from "react";
import type { Locale } from "@/config/locale";
import { Caret, Prompt, Stage, Window, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./yoho-cli-demo.css";

type CliPhase = "idle" | "typing" | "fetching" | "installing" | "done";

type YohoCliState = {
  typed: string;
  phase: CliPhase;
};

const COMMAND = "yoho skill install speckit --target codex";

const INITIAL: YohoCliState = {
  typed: "",
  phase: "idle",
};

const COPY = {
  zh: {
    ariaLabel:
      "Yoho CLI 终端演示：列出 Codeup 远端 Skill，并输入命令将 speckit 安装到 Codex 目录。",
    tagline: "Articles & Agent Skills",
    listCmd: "yoho skill list --remote",
    listItems: [
      { name: "speckit", ver: "v0.1.2", desc: "Codeup · 规范驱动开发" },
      { name: "clipper", ver: "v0.4.0", desc: "Codeup · 网页剪藏归档" },
    ] as const,
    fetching: "正在从 Codeup 拉取 speckit@0.1.2…",
    installed: "已安装 speckit → Codex",
    path: ".codex/skills/speckit/SKILL.md",
    ready: "就绪 · 已同步 1 个 Skill (0.4s)",
  },
  en: {
    ariaLabel:
      "Yoho CLI terminal demo: list remote Codeup skills, then install speckit into Codex.",
    tagline: "Articles & Agent Skills",
    listCmd: "yoho skill list --remote",
    listItems: [
      { name: "speckit", ver: "v0.1.2", desc: "Codeup · Spec-driven flow" },
      { name: "clipper", ver: "v0.4.0", desc: "Codeup · Web archive skill" },
    ] as const,
    fetching: "Fetching speckit@0.1.2 from Codeup…",
    installed: "Installed speckit → Codex",
    path: ".codex/skills/speckit/SKILL.md",
    ready: "Ready · 1 skill synced (0.4s)",
  },
} as const;

function makeScript() {
  return async function script(a: Act<YohoCliState>) {
    // Calm opening: remote skill list already shown, prompt ready below
    await a.wait(800);

    // 1. Type the full install command
    a.mark("type");
    await a.set({ phase: "typing" });
    await a.type("typed", COMMAND, { interval: 30 });
    await a.wait(280);

    // 2. Press Enter -> print fetch log line
    a.mark("enter");
    await a.key("enter");
    await a.set({ phase: "fetching" });
    await a.wait(680);

    // 3. Print installed confirmation line
    a.mark("install");
    await a.set({ phase: "installing" });
    await a.wait(420);

    // 4. Print destination path & summary (payoff / poster state)
    await a.set({ phase: "done" });
    a.mark("payoff");
    await a.wait(2400);

    // 5. Caused reset: Cmd+K resets the install block cleanly
    a.mark("clear");
    await a.key("cmd+k");
    await a.set({ typed: "", phase: "idle" });
    await a.wait(560);
  };
}

export function YohoCliDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);
  const poster = useMemo<YohoCliState>(
    () => ({
      typed: COMMAND,
      phase: "done",
    }),
    [],
  );

  return (
    <div
      className="project-preview yohocli-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<YohoCliState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={poster}
        script={script}
        theme={theme}
        accent="#7ec48c"
        keys="bottom-right"
        className="yc-demo"
      >
        {(s, _rect, layout) => {
          const compact = layout === "compact";
          const submitted =
            s.phase === "fetching" ||
            s.phase === "installing" ||
            s.phase === "done";
          const installed = s.phase === "installing" || s.phase === "done";
          const done = s.phase === "done";
          const promptPath = compact ? "~" : "~/blog";

          return (
            <Window
              chrome="terminal"
              lights="grey"
              title="yoho — zsh"
              className="yc-window"
              body={{ className: "yc-body", "data-crop": true }}
            >
              {/* Authentic Yoho CLI banner */}
              <div className="yc-banner">
                <span className="yc-banner__name">Yoho CLI</span>
                <span className="yc-banner__ver">v0.7.1</span>
                {!compact && (
                  <span className="yc-banner__tag">· {c.tagline}</span>
                )}
              </div>

              {/* Prior completed command so the terminal feels alive from frame 1 */}
              <div className="yc-history">
                <Prompt path={promptPath} className="yc-prompt yc-prompt--dim">
                  {c.listCmd}
                </Prompt>
                <div className="yc-catalog">
                  {c.listItems.map((item) => (
                    <div key={item.name} className="yc-cat-row">
                      <span className="yc-cat-name">{item.name}</span>
                      <span className="yc-cat-ver">{item.ver}</span>
                      {!compact && (
                        <span className="yc-cat-desc">{item.desc}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Active live command prompt */}
              <div className="yc-live-row">
                <Prompt path={promptPath} className="yc-prompt">
                  {s.typed}
                </Prompt>
                <span
                  className="yc-caret-slot"
                  data-hide={submitted || undefined}
                  aria-hidden={submitted}
                >
                  <Caret still={s.phase === "typing" || submitted} />
                </span>
              </div>

              {/* Streaming stdout lines (pure opacity fades, zero layout shift) */}
              <div className="yc-output">
                <div
                  className="yc-line"
                  data-on={submitted || undefined}
                  aria-hidden={!submitted}
                >
                  <span className="yc-row">
                    <span className="yc-dot-mark">·</span>
                    <span className="yc-muted">{c.fetching}</span>
                  </span>
                </div>

                <div
                  className="yc-line"
                  data-on={installed || undefined}
                  aria-hidden={!installed}
                >
                  <span className="yc-row">
                    <span className="ok">✓</span>
                    <span className="yc-strong">{c.installed}</span>
                  </span>
                </div>

                <div
                  className="yc-line"
                  data-on={done || undefined}
                  aria-hidden={!done}
                >
                  <span className="yc-row yc-path-row">
                    <span className="yc-chevron">›</span>
                    <span className="yc-path">{c.path}</span>
                  </span>
                </div>

                <div
                  className="yc-line"
                  data-on={done || undefined}
                  aria-hidden={!done}
                >
                  <span className="dim">{c.ready}</span>
                </div>
              </div>
            </Window>
          );
        }}
      </Stage>
    </div>
  );
}
