import type { ReactNode } from "react";

export function ProjectDemo({
  label,
  variant,
  children,
}: {
  label: string;
  variant: string;
  children: ReactNode;
}) {
  return (
    <project-demo
      className={`project-preview project-demo ${variant}-preview`}
      data-preview={variant}
      role="group"
      aria-label={label}
    >
      <div className="project-demo-stage" data-demo-stage aria-hidden="true">
        {children}
      </div>
    </project-demo>
  );
}
