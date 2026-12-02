"use client";

import { useMemo } from "react";
import { Check, Code2 } from "lucide-react";
import type { Locale } from "@/config/locale";
import { Roll, Stage, States, Text, type Act } from "@/lib/stageshow";
import { useSiteTheme } from "./useSiteTheme";
import "./specora-demo.css";

type SpecoraState = {
  picked: boolean;
  swatch: 0 | 1 | 2 | 3;
  copied: boolean;
};

const INITIAL: SpecoraState = {
  picked: false,
  swatch: 0,
  copied: false,
};

const SWATCHES = [
  { hex: "#FF7237", token: "--figma-coral" },
  { hex: "#874FFF", token: "--figma-violet" },
  { hex: "#0D99FF", token: "--figma-blue" },
  { hex: "#24CB71", token: "--figma-green" },
] as const;

const COPY = {
  zh: {
    ariaLabel:
      "Specora 交互演示：从邮票图谱点选 Figma 品牌邮票，检视色板与字体规范，并一键复制 CSS 变量。",
    atlasTag: "SPECORA ATLAS",
    specLabel: "品牌规范",
    specimenMeta: "Inter · 字体层级",
    copyBtn: "复制 CSS",
    copiedBtn: "已复制 CSS",
  },
  en: {
    ariaLabel:
      "Specora demo: pick the Figma stamp from the atlas, inspect brand palette tokens, and copy the CSS.",
    atlasTag: "SPECORA ATLAS",
    specLabel: "Design spec",
    specimenMeta: "Inter · Type scale",
    copyBtn: "Copy CSS",
    copiedBtn: "Copied CSS",
  },
} as const;

const REST = {
  wide: { x: 370, y: 256 },
  compact: { x: 302, y: 244 },
};

function makeScript() {
  return async function script(a: Act<SpecoraState>) {
    // Calm opening: tilted stamp atlas beside the editorial brand spec sheet
    await a.wait(900);

    // 1. Move cursor onto the Figma postage stamp and pick it up
    a.mark("pick");
    await a.move({ at: "stamp", x: 0.54, y: 0.46 });
    await a.wait(200);
    await a.click();
    await a.set({ picked: true });
    await a.wait(560);

    // 2. Inspect the violet swatch on the spec sheet
    a.mark("swatch");
    await a.move({ at: "swatch-1", x: 0.5, y: 0.5 });
    await a.wait(200);
    await a.click();
    await a.set({ swatch: 1 });
    await a.wait(540);

    // 3. Click Copy CSS -> confirms Copied CSS (payoff / poster state)
    a.mark("copy");
    await a.move({ at: "copy-btn", x: 0.52, y: 0.5 });
    await a.wait(220);
    await a.click();
    await a.set({ copied: true });
    await a.move("rest");
    a.mark("payoff");
    await a.wait(2200);

    // 4. Caused reset: click the first swatch to return to resting state
    a.mark("reset");
    await a.move({ at: "swatch-0", x: 0.5, y: 0.5 });
    await a.wait(180);
    await a.click();
    await a.set({ picked: false, swatch: 0, copied: false });
    await a.move("rest");
    await a.wait(500);
  };
}

export function SpecoraDemo({ locale }: { locale: Locale }) {
  const theme = useSiteTheme();
  const c = COPY[locale];
  const script = useMemo(() => makeScript(), []);
  const poster = useMemo<SpecoraState>(
    () => ({
      picked: true,
      swatch: 1,
      copied: true,
    }),
    [],
  );

  return (
    <div
      className="project-preview specora-stageshow"
      role="group"
      aria-label={c.ariaLabel}
    >
      <Stage<SpecoraState>
        width={384}
        height={272}
        compact={{ below: 360, width: 316, height: 256 }}
        initial={INITIAL}
        poster={poster}
        script={script}
        theme={theme}
        accent="#24cb71"
        cursor={{ at: REST, ripple: true }}
        className="sp-demo"
      >
        {(s, _rect, layout) => {
          const activeSwatch = SWATCHES[s.swatch];

          return (
            <div className="sp-scene">
              {/* Subtle dotted atlas trail matching Specora's postage map */}
              <svg
                className="sp-trail"
                viewBox="0 0 384 272"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M28 232 C 86 246, 128 214, 174 226"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Left: Tilted Stamp Atlas Stack */}
              <div className="sp-atlas">
                <span className="sp-atlas__kicker">{c.atlasTag}</span>
                <div className="sp-pile" data-picked={s.picked || undefined}>
                  <div className="sp-stamp sp-stamp--back" aria-hidden="true">
                    <div className="sp-stamp__inner sp-stamp__linear" data-crop>
                      <span className="sp-stamp__sky" />
                      <span className="sp-stamp__hill" />
                    </div>
                  </div>
                  <div className="sp-stamp sp-stamp--mid" aria-hidden="true">
                    <div className="sp-stamp__inner sp-stamp__notion" data-crop>
                      <span className="sp-stamp__paper" />
                      <span className="sp-stamp__ink" />
                    </div>
                  </div>
                  <div
                    className="sp-stamp sp-stamp--top"
                    data-picked={s.picked || undefined}
                    data-target="stamp"
                    data-cursor="hand"
                  >
                    <div className="sp-stamp__photo" data-crop>
                      <img
                        src="/media/projects/specora-figma-stamp.webp"
                        alt=""
                        width={116}
                        height={150}
                        className="sp-stamp__img"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Brand Spec Sheet Card */}
              <section
                className="sp-sheet"
                data-picked={s.picked || undefined}
              >
                <div className="sp-sheet__head">
                  <div className="sp-sheet__brand">
                    <Text className="sp-sheet__name">FIGMA</Text>
                    <Text className="sp-sheet__sub">{c.specLabel}</Text>
                  </div>
                  <span className="sp-sheet__badge">Tokens</span>
                </div>

                {/* Color Palette Swatches */}
                <div className="sp-swatches">
                  {SWATCHES.map((item, idx) => (
                    <span
                      key={item.hex}
                      className="sp-swatch"
                      data-active={s.swatch === idx || undefined}
                      data-target={
                        idx === 0 || idx === 1 ? `swatch-${idx}` : undefined
                      }
                      data-cursor={idx === 0 || idx === 1 ? "hand" : undefined}
                      style={{ background: item.hex }}
                    />
                  ))}
                </div>

                {/* Active Token & Hex Readout */}
                <div className="sp-token-row">
                  <span
                    className="sp-token-dot"
                    style={{ background: activeSwatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="sp-token-name">
                    <Roll variant="fade">{activeSwatch.token}</Roll>
                  </span>
                  <span className="sp-token-hex">
                    <Roll variant="fade">{activeSwatch.hex}</Roll>
                  </span>
                </div>

                {/* Typography Specimen Strip */}
                <div className="sp-specimen">
                  <span className="sp-specimen__glyphs">Aa Bb</span>
                  <Text className="sp-specimen__meta">{c.specimenMeta}</Text>
                </div>

                {/* Copy CSS Action Button */}
                <div
                  className="sp-copy-btn"
                  data-copied={s.copied || undefined}
                  data-target="copy-btn"
                  data-cursor="hand"
                >
                  <States
                    value={s.copied ? "copied" : "idle"}
                    align="center"
                    states={{
                      idle: (
                        <span className="sp-copy-label">
                          <span className="sp-copy-ico">
                            <Code2 size={12} strokeWidth={2} />
                          </span>
                          <Text>{c.copyBtn}</Text>
                        </span>
                      ),
                      copied: (
                        <span className="sp-copy-label">
                          <span className="sp-copy-ico">
                            <Check size={12} strokeWidth={2.4} />
                          </span>
                          <Text>{c.copiedBtn}</Text>
                        </span>
                      ),
                    }}
                  />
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
