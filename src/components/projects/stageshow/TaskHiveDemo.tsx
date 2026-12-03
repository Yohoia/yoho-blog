"use client";

import { useMemo } from "react";
import {
  Check,
  GitBranch,
  GitMerge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/config/locale";
import { Roll, Stage, States, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./taskhive-demo.css";

type Phase = "plan" | "working" | "review" | "merged";

type TaskHiveState = {
  phase: Phase;
};

const INITIAL: TaskHiveState = { phase: "plan" };
const POSTER: TaskHiveState = { phase: "review" };

const REST = {
  wide: { x: 368, y: 256 },
  compact: { x: 300, y: 244 },
};

const COPY = {
  zh: {
    ariaLabel:
      "TaskHive 原版交互演示：确认 Chief 规划的任务方案，Agent 在独立 Git worktree 中执行并由独立 AI 审核，查看真实 Diff 后确认合并。",
    branch: "wt/empty-state",
    task: "补充空状态提示",
    statuses: {
      plan: "待确认",
      working: "执行中",
      review: "待审阅",
      merged: "已合并",
    },
    planHead: "Chief 规划方案",
    planStep1: "新增 EmptyState.tsx 组件",
    planStep2: "独立 AI 审核后生成 Diff",
    diffFile: "EmptyState.tsx",
    diffCode: '+ <EmptyState title="尚无任务" />',
    aiReview: "AI 审核通过 · 0 阻塞",
    branchTarget: "合并至 main",
    branchMerged: "已合入 main",
    actions: {
      plan: "确认计划",
      working: "执行中…",
      review: "确认合并",
      merged: "已合并",
    },
  },
  en: {
    ariaLabel:
      "TaskHive authentic demo: approve Chief's plan, let the agent run in an isolated Git worktree, verify the AI review and diff, then merge to main.",
    branch: "wt/empty-state",
    task: "Add empty state",
    statuses: {
      plan: "Pending",
      working: "Running",
      review: "Review",
      merged: "Merged",
    },
    planHead: "Chief plan",
    planStep1: "Create EmptyState.tsx component",
    planStep2: "Run independent AI review",
    diffFile: "EmptyState.tsx",
    diffCode: '+ <EmptyState title="No tasks" />',
    aiReview: "AI review passed · 0 issues",
    branchTarget: "Merge into main",
    branchMerged: "Merged into main",
    actions: {
      plan: "Approve plan",
      working: "Running…",
      review: "Merge diff",
      merged: "Merged",
    },
  },
} as const;

function makeScript() {
  return async function script(a: Act<TaskHiveState>) {
    // Calm opening: Chief plan awaiting human approval in isolated worktree
    await a.wait(950);

    // 1. Click Approve plan -> Agent executes in isolated Git worktree
    a.mark("approve");
    await a.move({ at: "th-action", x: 0.5, y: 0.5 });
    await a.wait(220);
    await a.click();
    await a.set({ phase: "working" });
    await a.move("rest");
    await a.wait(1250);

    // 2. Execution done -> Independent AI review passes & Real Diff opens
    a.mark("review");
    await a.set({ phase: "review" });
    await a.wait(1500);

    // 3. Human gate: click Merge -> changes merge into main cleanly
    a.mark("merge");
    await a.move({ at: "th-action", x: 0.5, y: 0.5 });
    await a.wait(240);
    await a.click();
    await a.set({ phase: "merged" });
    await a.move("rest");
    a.mark("payoff");
    await a.wait(2200);

    // 4. Caused reset: Esc opens next task cycle cleanly
    a.mark("reset");
    await a.key("esc");
    await a.set({ phase: "plan" });
    await a.wait(520);
  };
}

export function TaskHiveDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);

  return (
    <div
      className="project-preview taskhive-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<TaskHiveState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={POSTER}
        script={script}
        theme={theme}
        accent="#6366f1"
        cursor={{ at: REST, ripple: true }}
        keys="bottom-right"
        className="th-demo"
      >
        {(s, _rect, layout) => {
          const compact = layout === "compact";
          const showDiff = s.phase === "review" || s.phase === "merged";
          const working = s.phase === "working";
          const merged = s.phase === "merged";
          const clickable = s.phase === "plan" || s.phase === "review";

          return (
            <div className="th-stage">
              {/* Main TaskHive Warm-Stone Local Workspace Card */}
              <section className="th-workspace" data-crop>
                {/* Top Bar: Honeycomb Mark + Worktree Branch + Live Status */}
                <div className="th-bar">
                  <div className="th-brand">
                    <img
                      src="/media/projects/taskhive.png"
                      alt=""
                      width={16}
                      height={16}
                      className="th-brand__icon"
                    />
                    <Text className="th-brand__name">TaskHive</Text>
                    {!compact && (
                      <span className="th-branch-chip">
                        <GitBranch size={10} strokeWidth={2.2} />
                        <span className="th-branch-chip__txt">{c.branch}</span>
                      </span>
                    )}
                  </div>
                  <span className="th-status" data-phase={s.phase}>
                    <span className="th-status__dot" aria-hidden="true" />
                    <Roll variant="fade" align="end">
                      {c.statuses[s.phase]}
                    </Roll>
                  </span>
                </div>

                {/* Task Card with TaskHive's signature left indigo stripe */}
                <div className="th-body">
                  <div className="th-task-head">
                    <Text className="th-task-title">{c.task}</Text>
                    {compact && (
                      <span className="th-branch-chip">
                        <GitBranch size={10} strokeWidth={2.2} />
                        <span className="th-branch-chip__txt">{c.branch}</span>
                      </span>
                    )}
                  </div>

                  {/* Stacked Crossfade Stage: Chief Plan (plan/working) <-> Diff + AI Review (review/merged) */}
                  <div className="th-board">
                    {/* Layer A: Chief Plan + Worktree Progress */}
                    <div
                      className="th-layer th-plan"
                      data-active={!showDiff || undefined}
                      aria-hidden={showDiff}
                    >
                      <div className="th-plan__head">
                        <span className="th-plan__ico" aria-hidden="true">
                          <Sparkles size={11} strokeWidth={2} />
                        </span>
                        <Text className="th-plan__label">{c.planHead}</Text>
                      </div>
                      <div className="th-steps">
                        <div className="th-step">
                          <span className="th-step__num">1</span>
                          <Text>{c.planStep1}</Text>
                        </div>
                        <div className="th-step">
                          <span className="th-step__num">2</span>
                          <Text>{c.planStep2}</Text>
                        </div>
                      </div>
                      <div
                        className="th-progress"
                        data-on={working || undefined}
                        aria-hidden={!working}
                      >
                        <span
                          className="th-progress__fill"
                          data-run={working || undefined}
                        />
                      </div>
                    </div>

                    {/* Layer B: Real Git Diff + Independent AI Review */}
                    <div
                      className="th-layer th-review"
                      data-active={showDiff || undefined}
                      aria-hidden={!showDiff}
                    >
                      <div className="th-diff-head">
                        <span className="th-diff-file">{c.diffFile}</span>
                        <span className="th-diff-stat">+18 −0</span>
                      </div>
                      <div className="th-diff-code">
                        <code>{c.diffCode}</code>
                      </div>
                      <div className="th-ai-badge">
                        <ShieldCheck size={12} strokeWidth={2.2} />
                        <Text>{c.aiReview}</Text>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer: Worktree Merge Status + Human Gate Button */}
                <div className="th-foot">
                  <span
                    className="th-merge-meta"
                    data-merged={merged || undefined}
                  >
                    <GitMerge size={12} strokeWidth={2} />
                    <Roll variant="fade">
                      {merged ? c.branchMerged : c.branchTarget}
                    </Roll>
                  </span>

                  <span
                    className="th-action-btn"
                    data-phase={s.phase}
                    data-target="th-action"
                    data-cursor={clickable ? "hand" : undefined}
                  >
                    <States
                      value={s.phase}
                      align="center"
                      states={{
                        plan: <Text>{c.actions.plan}</Text>,
                        working: <Text>{c.actions.working}</Text>,
                        review: <Text>{c.actions.review}</Text>,
                        merged: (
                          <span className="th-merged-label">
                            <span className="th-ico-box">
                              <Check size={12} strokeWidth={2.6} />
                            </span>
                            <Text>{c.actions.merged}</Text>
                          </span>
                        ),
                      }}
                    />
                  </span>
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
