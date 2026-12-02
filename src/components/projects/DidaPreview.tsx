import type { Locale } from "@/config/locale";
import { DidaDemo } from "./stageshow/DidaDemo";

export function DidaPreview({ locale }: { locale: Locale }) {
  return <DidaDemo locale={locale} />;
}
