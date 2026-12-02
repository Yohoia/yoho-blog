export function registerProjectDemo(): void {
  if (customElements.get("project-demo")) return;

  class ProjectDemo extends HTMLElement {
    private cleanup?: () => void;

    connectedCallback() {
      this.cleanup?.();
      const stage = this.querySelector<HTMLElement>("[data-demo-stage]");
      if (!stage) return;

      const controller = new AbortController();
      const { signal } = controller;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      const targets = [
        ...stage.querySelectorAll<HTMLElement>("[data-demo-target]"),
      ];
      let visible = false;

      const locateTargets = () => {
        for (const target of targets) {
          let x = target.offsetWidth / 2;
          let y = target.offsetHeight / 2;
          let node: HTMLElement | null = target;
          while (node && node !== stage) {
            x += node.offsetLeft;
            y += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
          }
          const name = target.dataset.demoTarget;
          stage.style.setProperty(`--${name}-x`, `${x}px`);
          stage.style.setProperty(`--${name}-y`, `${y}px`);
        }
      };

      const update = () => {
        const playing = visible && !document.hidden && !reduced.matches;
        if (reduced.matches) this.removeAttribute("data-started");
        if (playing && !this.hasAttribute("data-started")) {
          locateTargets();
          this.setAttribute("data-started", "");
        }
        this.toggleAttribute("data-playing", playing);
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.intersectionRatio >= 0.5;
          update();
        },
        { threshold: 0.5 },
      );
      const resize = targets.length
        ? new ResizeObserver(locateTargets)
        : undefined;
      resize?.observe(stage);
      observer.observe(stage);
      document.addEventListener("visibilitychange", update, { signal });
      reduced.addEventListener("change", update, { signal });
      update();

      this.cleanup = () => {
        controller.abort();
        observer.disconnect();
        resize?.disconnect();
        this.removeAttribute("data-started");
        this.removeAttribute("data-playing");
      };
    }

    disconnectedCallback() {
      this.cleanup?.();
    }
  }

  customElements.define("project-demo", ProjectDemo);
}
