import type { Locale } from "@/config/locale";
import type { ProjectDemoId } from "@/lib/content";
import { PageHushDemo } from "./stageshow/PageHushDemo";
import { RimoDemo } from "./stageshow/RimoDemo";
import { SayRelDemo } from "./stageshow/SayRelDemo";
import { SpecoraDemo } from "./stageshow/SpecoraDemo";
import { YohoCliDemo } from "./stageshow/YohoCliDemo";
import { YohoMusicDemo } from "./stageshow/YohoMusicDemo";

const scenes = {
  pagehush: PageHushDemo,
  sayrel: SayRelDemo,
  "yoho-music": YohoMusicDemo,
  rimo: RimoDemo,
  specora: SpecoraDemo,
  "yoho-cli": YohoCliDemo,
};

export function ProductDemo({
  demo,
  locale,
}: {
  demo: Exclude<ProjectDemoId, "dida" | "clipper">;
  locale: Locale;
}) {
  const Scene = scenes[demo];
  return <Scene locale={locale} />;
}
