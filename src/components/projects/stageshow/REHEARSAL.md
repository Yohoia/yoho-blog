# Rehearsal: PageHushDemo

Gold: `static-card` (pinned corner/right-bottom bleed at card scale with focal content whole and neighboring filler bleeding off the right), `gmail` (hover action, confirmation toast, caused Undo reset), and `notion` (in-editor live typing with I-beam cursor).
Changed: Mapped PageHush's real warm rice-paper and sage palette (`#fcfcfa` / `#fffef9` / `#607152` light, `#141417` / `#1b1b20` / `#9cb58e` dark), real PageHush logo (`/media/projects/pagehush.png`), real default cover (`/media/projects/pagehush-cover.jpg`), real gallery card + quick-publish (`ArrowUpRight` → `Check` → `Undo2`) + Tiptap editor anatomy, plus bilingual (`zh` / `en`) and site light/dark theme sync.

Beats:

1. Calm opening gallery with focal Draft card and neighboring published filler card bleeding off right.
2. Hover and open the focal card into PageHush's Tiptap editor (in-window crossfade swap keeping browser chrome steady).
3. Click the prose line (`ibeam`), type the closing phrase, and click Save (`Save` → sage `Check`).
4. Return to gallery and click the circular publish action: status rolls `草稿` → `已发布` (`Draft` → `Published`), button confirms with sage `Check`, and top-center toast `文章当前已发布` rises in (payoff held 2.2s, also used as reduced-motion `poster`).
5. Toast clears, button settles to `Undo2`, and clicking it reverts cleanly to `草稿` while hidden editor state snaps reset out of view (loop ~13s).

Captured:

- Desktop wide (`384×272` inside `/project`, `1280px` viewport): full `--states` sheet + full-card host screenshot + live browser console check (`0` console errors).
- Phone compact (`316×256` at `--width 390`): full `--states` sheet (`0` `small text`, `0` `clipped`, `0` `uneven`).
- Dark theme (`--dark --reduced --still`): verified authentic PageHush dark palette and contrast.
- English locale (`/en/project`, `--reduced --still`): verified poster frame and copy fit.

Gate:

- Zero findings from `PageHushDemo.tsx` or `pagehush-demo.css` on wide (`v2`) and phone 390px (`v4`) after fixes (cleared `tight mark`, `touching`, `half-pixel glyph`, `clipped`, `lands on a transform`, `settle snap`, and phone `small text` / excerpt clip).
- Note: Next.js Turbopack bundles unused `src/lib/stageshow/phone.css` into `/_next/static/chunks/*.css` rather than Vite's `/kit/` URL, so `film-checks.mjs` reports 6 false-positive `kit override: .ss-phone*` lines even though `<Phone>` is not used. `film.mjs` also injects `data-ss-verification-stage` before Next dev hydration; verified clean browser load has `0` hydration or console errors.

Not checked:

- Physical touch device hardware (emulated 390px viewport in Chrome only).

---

# Rehearsal: SayRelDemo

Gold: `static-card` / `notion` (macOS sidebar app window bleeding off right and bottom at 384×272 card scale) + `dynamic-island` (single dark floating capsule morphing cleanly between recording waveform and refining progress pill).
Changed: Mapped SayRel's real floating bar geometry (`116×34` hands-free recording with cancel `×`, 10-bar vertical white waveform, blue `#4F7BFF` finish `✓` → `96×34` refining pill with progress fill) and dark live transcript card (`#1d1a1a` / `rgba(132,132,132,0.34)`), SayRel's `Fn` shortcut chip with bottom blue aura glow, bilingual (`zh` / `en`), and light/dark site theme sync.

Beats:

1. Calm Mac Notes window (`周会纪要` / `Weekly sync`) with waiting blue caret on line 3.
2. `Fn` keycap presses at bottom-left; `Fn` chip lights up and SayRel's dark floating capsule rises with 10 dancing waveform bars.
3. Live Transcript card fades in above the capsule and streams spoken words (`呃，那个周四前我把更新发给大家吧` / `Uh, I’ll send the update by Thursday`) with fixed box width (no jitter).
4. Cursor clicks the blue `✓` finish button; transcript clears, capsule morphs `116px → 96px` into `润写中` / `Polishing` with a left-to-right blue progress sweep.
5. Payoff: capsule exits cleanly and the polished sentence (`周四前我会把更新发给大家。` / `I’ll send everyone the update by Thursday.`) inserts at the caret with a subtle blue highlight wash that settles to ink (holds 2.5s).
6. Caused reset: `⌘ Z` keycap undoes the inserted line cleanly back to the waiting caret (loop ~12.5s).

Captured:

- Desktop wide (`384×272` on `/project`): full `--states` sheet + full-card screenshot + `0` browser console errors.
- Phone compact (`316×256` at `--width 390`): full `--states` sheet (`0` `small text`, `0` `clipped`).
- Dark theme (`--dark --reduced --still`) and English locale (`/en/project`, `--reduced --still`).

Fixes verified:

- Moved caret outside hidden polished text span so caret sits directly next to the active bullet while empty.
- Fixed transcript card width and chunk-based streaming (eliminated empty stub box, per-character width jump, settle snap, and English blank `<Stream>` box).
- Positioned `.sr-capsule__layer` `absolute; inset: 0` with fast fade-out before width morph (eliminated `lopsided` refining label and `hard edge` icon slice).
- Tightened document top spacing so line 3's listening caret stays visible above the live transcript card, and shortened English sidebar title to `Weekly` to clear sidebar padding.

---

# Rehearsal: YohoMusicDemo

Gold: `spotify` (dark/adaptive macOS desktop music player with sidebar, album artwork, live equalizer, and track switching) + `dynamic-island` (matte-black notch expanding cleanly from the top edge with delayed shrink so controls clear before width/height collapse).
Changed: Built Yoho Music's unified-source macOS player (`曲库` / `插件源` / `播客`, real Yoho Music logo `/media/projects/yoho-music.png`, layered coastal sunset & midnight rain vinyl artwork, synced LRC lyrics with smooth crossfade stage, and MacBook Notch mini-player) at the shared `384×272` wide / `316×256` compact card language, bilingual (`zh` / `en`) and light/dark site theme sync.

Beats:

1. Track 1 (`海边的蓝调` / `Blue by the Sea`, `本地 · FLAC`) plays in the main window while the compact MacBook Notch pulses its mini album art and amber equalizer at the top edge.
2. Synced lyrics advance from line 1 to line 2 as playback progress glides forward.
3. Cursor moves to the top Notch, expanding it into the matte-black MacBook Notch player (`224×60`) cleanly above the main window content.
4. Cursor clicks `SkipForward` inside the expanded Notch: sidebar switches `曲库` → `插件源`, album art, ambient wash, source pill, and synced lyrics crossfade smoothly to Track 2 (`雨夜电台` / `Rainy Night FM`), and line 2 lights up (payoff held 2.1s, also used as reduced-motion `poster`).
5. Caused reset: cursor clicks `SkipBack` inside the Notch to return cleanly to Track 1, then the Notch folds back up to its compact resting state (loop ~11.5s).

Captured:

- Desktop wide (`384×272` on `/project`): full `--states` sheet + full-card screenshot + `0` browser console errors.
- Phone compact (`316×256` at `--width 390`): full `--states` sheet (`0` `small text`, `0` `clipped`).
- Dark theme (`--dark --reduced --still`) and English locale (`/en/project`, `--reduced --still`).

Fixes verified:

- Kept both tracks' lyric groups mounted in `.ym-lyrics-stage` so track switches crossfade cleanly (cleared `appears with no entrance` / `vanishes with no exit`).
- Added 100ms shrink delay on `.ym-notch` closing so expanded controls fade out in 75ms before the notch collapses (cleared `hard edge`).
- Trimmed expanded Notch height to `60px` (`58px` compact) and omitted centered window title on compact so there is generous breathing room between the Notch and content below.

---

# Rehearsal: RimoDemo

Gold: Hardware-driven presentation control — sculpted brushed-aluminum Apple TV Siri Remote on a deep graphite studio stage (`#1a2130` → `#111622`) with zero macOS window chrome and zero mouse cursor (`cursor` omitted).
Changed: Built a dedicated hardware-plus-Keynote stage showing the physical Siri Remote clickpad ring & lower buttons actuating directly alongside the active `Keynote` profile badge, live shortcut mapping pill (`右方向 · 单击 → 下一张` / `左方向 · 单击 → 上一张`), and a stacked crossfade slide deck (`01 / 02` → `02 / 02`), with bilingual (`zh` / `en`) copy and adaptive dark/light site sync.

Beats:

1. Calm opening on Slide `01 / 02` (`项目介绍` / `Introduction`) with `Keynote` active and `已连接` / `Connected` status.
2. Physical Right quadrant of the Siri Remote clickpad glows sky-blue and depresses; mapping bar pulses (`右方向 · 单击 → 下一张`) and Slide `02 / 02` (`设计方案` / `Design proposal`) crossfades in cleanly (payoff held 2.2s, also used as reduced-motion `poster`).
3. Caused reset: Left clickpad quadrant glows and depresses; mapping bar rolls to `左方向 · 单击 → 上一张` and Slide `01 / 02` returns seamlessly (loop ~7.2s).

Captured & verified:

- Desktop wide (`384×272` on `/project`), phone compact (`316×256` at `--width 390`), dark mode (`--dark` poster), English locale (`/en/project` poster), full host card screenshot, `0` console errors.
- Fixes verified: replaced clipping horizontal track with in-bounds opacity crossfade (cleared `hard edge`, `steps in its box`, `lands on a transform`), unified footer bar left edge with slide title (cleared `near aligned` & `uneven padding`), hoisted persistent `.rm-dots` into `.rm-viewport` (cleared `handoff shift`).

---

# Rehearsal: SpecoraDemo

Gold: `tilted-stack` postage-stamp atlas on Specora's signature forest-sage field (`#569571` → `#3d7655` light, `#254434` → `#182e23` dark) paired with a warm editorial brand spec card (`#f4efe4` paper light, `#1e2421` dark) — zero desktop window chrome.
Changed: Used real `/media/projects/specora-figma-stamp.webp` on top of companion Linear & Notion tilted stamp stubs (`-6deg`, `+5deg`, `-2.5deg`) over a subtle postage dotted trail, alongside an interactive Figma spec sheet with 4 brand swatches (`#FF7237`, `#874FFF`, `#0D99FF`, `#24CB71`), rolling token/hex readout (`--figma-coral` → `--figma-violet`), `Aa Bb` typography specimen, and `States`-driven `复制 CSS` → `已复制 CSS` confirmation.

Beats:

1. Calm opening with tilted stamp pile beside the editorial Figma spec card (`--figma-coral #FF7237` selected).
2. Cursor picks the top Figma stamp (`-2.5deg` → `0deg` lift with deepened shadow).
3. Cursor clicks the violet swatch (`#874FFF`) — active ring shifts and token row rolls cleanly to `--figma-violet #874FFF`.
4. Cursor clicks `复制 CSS` (`Copy CSS`) — button transitions via `States` to emerald `✓ 已复制 CSS` (`✓ Copied CSS`), payoff held 2.2s (also used as reduced-motion `poster`).
5. Caused reset: cursor clicks the coral swatch (`#FF7237`) to return cleanly to resting state (loop ~8.5s).

Captured & verified:

- Desktop wide (`384×272` on `/project`), phone compact (`316×256` at `--width 390`), dark mode (`--dark` poster), English locale (`/en/project` poster), full host card screenshot, `0` console errors.
- Fixes verified: added `data-crop` on decorative stamp art inner boxes (cleared `clipped`), widened left gutter to `24px` (cleared `framing`), stretched `.sp-sheet` to uniform `18px` top/right/bottom gutters, wrapped button icon in `16×16` box (cleared `half-pixel glyph`), parked resting cursor cleanly in bottom-right sage margin.

---

# Rehearsal: YohoCliDemo

Gold: Native dark `<Window chrome="terminal" lights="grey" title="yoho — zsh">` filling the full `384×272` stage with Yoho CLI's exact cyan-teal (`#77d2d9`) and mint-green (`#7ec48c`) terminal palette, zero mouse cursor (`cursor` omitted), and pure keyboard `a.type` + `keys="bottom-right"` (`↵` / `⌘ K`) rhythm.
Changed: Grounded frame 1 with the `Yoho CLI v0.7.1` banner and a completed `yoho skill list --remote` output (`speckit v0.1.2`, `clipper v0.4.0`), then ran the live `yoho skill install speckit --target codex` typing and streaming install log right underneath, with bilingual (`zh` / `en`) copy and adaptive dark/light sync.

Beats:

1. Calm opening with `Yoho CLI v0.7.1` banner, remote Codeup skill list, and blinking block caret at the live prompt.
2. Command `yoho skill install speckit --target codex` types smoothly with solid `<Caret still />`.
3. `↵` keycap fires (`a.key('enter')`), caret fades out cleanly, and stdout streams line by line (`· 正在从 Codeup 拉取 speckit@0.1.2…` → `✓ 已安装 speckit → Codex` → `› .codex/skills/speckit/SKILL.md` → `就绪 · 已同步 1 个 Skill (0.4s)`), payoff held 2.4s (also used as reduced-motion `poster`).
4. Caused reset: `⌘ K` keycap fires (`a.key('cmd+k')`) to clear the install block cleanly back to the fresh prompt (loop ~9s).

Captured & verified:

- Desktop wide (`384×272` on `/project`), phone compact (`316×256` at `--width 390`, single-line command with `~` prompt), dark mode (`--dark` poster), English locale (`/en/project` poster), full host card screenshot, `0` console errors.
- Fixes verified: moved terminal flush to stage (`inset: 0`) and populated frame 1 with `yoho skill list --remote` (cleared `framing`, `empty pane`, `loose list`), kept stdout lines append-only with pure opacity fade and persistent `.yc-caret-slot` (cleared `vanishes with no exit`, `appears with no entrance`, `half-pixel glyph`, `lands on a transform`).

---

# Rehearsal: Full Portfolio Diversification Pass (`DiDa`, `Clipper`, `PageHush v2`, `SayRel v2`, `Yoho Music v2`)

Goal: Break all shared `#efeee8` light-well and generic macOS traffic-light/sidebar window uniformity across all 8 projects on `/project` so every project owns an unmistakable ground, material, framing, and interaction rhythm.

- **01 DiDa** (`DidaDemo.tsx` / `dida-demo.css`): Misty alpine macOS wallpaper + centered translucent frosted-glass desktop widget (cursive `DiDa`, segmented count `3 → 2`, `Collapse` row exit) morphing cleanly into a frosted-glass floating orb (`2 · 剩余待办`) and restoring on orb click.
- **02 yoho-web-clipper** (`ClipperDemo.tsx` / `clipper-demo.css`): Pale sage reading desk + left-cropped web article with moss extraction highlight + right-docked 拾页 warm-paper extension drawer (`剪藏 ⌘↵`) crossfading into the authentic folded-corner paper check (`已经留住了。`) with `返回剪藏` reset.
- **03 PageHush v2** (`PageHushDemo.tsx` / `pagehush-demo.css`): Removed browser chrome completely; warm linen editorial desk + stacked frameless rice-paper zine sheet (`Newsreader` serif title, full-bleed cover photo, paper editor swap, sage toast floating cleanly over the cover photo).
- **04 SayRel v2** (`SayRelDemo.tsx` / `sayrel-demo.css`): Removed macOS sidebar window completely; twilight dusk-indigo atmospheric HUD with frosted-glass composer card, floating live transcript bubble, `120×34 → 96×34` SayRel waveform/polishing capsule, and bottom tactile `fn` keycap with cobalt aura glow.
- **05 Yoho Music v2** (`YohoMusicDemo.tsx` / `yoho-music-demo.css`): Removed light sidebar window completely; warm espresso-amber sunset vinyl (shifting to midnight indigo for Track 2) + peeking grooved vinyl disc + full-width MacBook Dynamic Notch (`240×60`) + atmospheric synced LRC lyrics.

Verified across `/project` (light + dark), `/en/project`, and `390px` mobile: `CONSOLE_ERRORS: 0 []`, `npm run check` (`0` errors), `npm test` (8/8 passed).

---

# Rehearsal: Product-Exact Color & Feature Pass (`SayRel v3`, `Yoho Music v3`)

- **SayRel v3** (`SayRelDemo.tsx` / `sayrel-demo.css`): Matched verbatim tokens from the SayRel repository’s `ui/hub/tokens.go`, `home.go`, `ui/floating/palette.go`, `style.go`, and `transcript.go` — 10px architectural dot-grid (`#F6F6F5`/`#FFFFFF` light, `#181616`/`#242121` warm charcoal dark), three shortcut keycaps with clipped bottom color ribbons (`Fn`, `Fn+Shift` `#346BFF` blue, `Fn+Space` `#00A37C` teal), `#1D1A1A` live transcript card, and `#000000` `116×34 → 92×34` floating capsule (`#424242` cancel `×`, white 10-bar waveform, pure white `#FFFFFF` finish `✓` with `#111111` tick, and `rgba(242,241,240,0.25)` refining sweep).
- **Yoho Music v3** (`YohoMusicDemo.tsx` / `yoho-music-demo.css`): Matched verbatim palette & layout from `Yohoia/yoho-music` `assets/readme/hero.png` & `showcase.png` — warm blush-peach backdrop (`#F7EDE5 → #EDDCCF` light, `#211A1B → #151112` dark), crimson ruby accent `#C8284B` (`#E14264` dark), matte-black `#141313` MacBook Dynamic Notch with crimson EQ bars & play control, and `⌄ 正在播放` native Lyrics panel with crimson `歌词` / `播放队列` pills, split album cover + synced LRC lyrics, and bottom crimson scrubber.

Verified across desktop wide (`--states --gate`), dark mode, `390px` mobile, and `/en/project`: `CONSOLE_ERRORS: 0 []`, `npm run check` (`0` errors), `npm test` (8/8 passed).
