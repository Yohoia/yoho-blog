import { ui } from "@/i18n/translations";

export const projectsContent = {
  zh: {
    title: ui.zh.navigation.project,
    description: "我制作的项目，以及它们各自的小小体验。",
    visit: "进入项目",
    source: "查看源码",
    empty: "新的项目会出现在这里。",
    demo: {
      description: "勾选一项任务，再把桌面清单收起为显示剩余两项任务的悬浮球。",
      tabs: ["待办", "暂缓", "已完成", "已取消"],
      group: "今天",
      tasks: ["整理项目笔记", "更新应用截图", "写一篇博客"],
    },
  },
  en: {
    title: ui.en.navigation.project,
    description: "Things I make, with a little experience of their own.",
    visit: "Open project",
    source: "View source",
    empty: "New projects will appear here.",
    demo: {
      description:
        "Check off a task, then shrink the desktop list into a floating ball showing two tasks left.",
      tabs: ["To-do", "Later", "Done", "Canceled"],
      group: "Today",
      tasks: [
        "Organize project notes",
        "Update app screenshots",
        "Write a blog post",
      ],
    },
  },
} as const;
