import type { Locale } from "@/config/locale";
import { ClipperDemo } from "./stageshow/ClipperDemo";

export function ClipperPreview({
  locale,
}: {
  locale: Locale;
  title?: string;
}) {
  return <ClipperDemo locale={locale} />;
}
