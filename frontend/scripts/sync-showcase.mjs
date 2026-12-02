/**
 * Showcase media sync — copies the product recordings from the main Myriad
 * repository (docs/assets/readme) into `public/showcase/` and derives a still
 * frame for every animation.
 *
 * Why the site ships its own copy:
 *   - the official site stays a pure static bundle (no runtime dependency on
 *     GitHub, which is slow or unreachable for part of the audience);
 *   - every file is pinned to one upstream commit, so a README re-recording
 *     never changes the site until someone re-runs this script on purpose.
 *
 * Output (per recording × language × theme):
 *   public/showcase/<name>-<lang>-<theme>.webp        animated, as recorded upstream
 *   public/showcase/<name>-<lang>-<theme>-still.webp  one representative frame,
 *     used for prefers-reduced-motion, the lowest animation tier, the pause
 *     button and as the placeholder while the animation downloads.
 *     The homepage still is recorded upstream; the others are extracted here.
 *
 * Usage: `pnpm sync:showcase` (needs network access to raw.githubusercontent.com).
 * To follow a newer recording, bump MEDIA_REF and re-run; review the stills.
 */
import { Buffer } from 'node:buffer'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

/** Myriad v0.9.0 — pinned by commit so the media cannot drift under a moved tag. */
const MEDIA_REF = '295a9e6dc3b36946d19e953540562f4f426c3e49'
const BASE = `https://raw.githubusercontent.com/Myriad-You/Myriad/${MEDIA_REF}/docs/assets/readme`

const FE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(FE, 'public', 'showcase')

const LANGS = ['zh', 'en', 'ja']

/**
 * still: position of the representative frame (0 = first, 1 = last).
 * Picked where the recording shows its finished state: the reply is fully
 * typed, the pomodoro timer is visible, the published post is open, …
 */
const RECORDINGS = [
  { name: 'home', themes: ['light', 'dark'], upstreamStill: true },
  { name: 'chat', themes: ['light', 'dark'], still: 1 },
  { name: 'face', themes: ['light', 'dark'], still: 0.9 },
  { name: 'report', themes: ['light', 'dark'], still: 0.5 },
  { name: 'library', themes: ['light', 'dark'], still: 0.4 },
  { name: 'tapp', themes: ['light', 'dark'], still: 1 },
  // Upstream records the blog in the light theme only.
  { name: 'blog', themes: ['light'], still: 1 },
]

const kb = (bytes) => `${(bytes / 1024).toFixed(0)}KB`

async function download(file) {
  const response = await fetch(`${BASE}/${file}`)
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`)
  return Buffer.from(await response.arrayBuffer())
}

async function extractStill(buffer, position) {
  const { pages = 1 } = await sharp(buffer, { animated: true }).metadata()
  const page = Math.min(pages - 1, Math.max(0, Math.round((pages - 1) * position)))
  return sharp(buffer, { page }).webp({ quality: 82, effort: 6 }).toBuffer()
}

mkdirSync(OUT, { recursive: true })

let total = 0
for (const recording of RECORDINGS) {
  for (const lang of LANGS) {
    for (const theme of recording.themes) {
      const base = `${recording.name}-${lang}-${theme}`
      const animated = await download(`${base}.webp`)
      writeFileSync(path.join(OUT, `${base}.webp`), animated)

      const still = recording.upstreamStill
        ? await download(`${base}-still.webp`)
        : await extractStill(animated, recording.still)
      writeFileSync(path.join(OUT, `${base}-still.webp`), still)

      total += animated.length + still.length
      console.log(`  ${base.padEnd(22)} ${kb(animated.length).padStart(7)}  still ${kb(still.length).padStart(5)}`)
    }
  }
}

console.log(`\n  ${(total / 1024 / 1024).toFixed(1)}MB written to public/showcase (ref ${MEDIA_REF.slice(0, 7)})`)
