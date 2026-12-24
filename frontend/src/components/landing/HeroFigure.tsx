/**
 * 首屏的她：用 Myriad 自己的 2.5D 播放器实时演
 *
 * - 先放一张同一姿势的静帧，播放器就绪后原地换成画布，尺寸与位置完全一致
 * - 会呼吸、眨眼，头和眼睛跟着鼠标走；点她一下会笑
 * - 离开视口或切到后台就停帧；最低动效档、没有 WebGL2 或载入失败时只留静帧，不下载播放器
 * - 形象包在 public/figure/（playback.json + atlas.webp），换形象时连同 poster.webp、页脚的 farewell.webp 一起换
 */

import type { FigurePlayer } from '@myriad-you/figure-player'
import { useEffect, useRef, useState } from 'react'
import { useAnimationLevel } from '../../hooks/useAnimationLevel'

const PLAYBACK_URL = '/figure/playback.json'
const ATLAS_URL = '/figure/atlas.webp'
const POSTER_URL = '/figure/poster.webp'

/** 平时的神情，与静帧一致 */
const REST = { lipCurve: 0.35, accentBlush: 0 }
const SMILE = { lipCurve: 1, accentBlush: 0.8 }
const SMILE_MS = 1800
/** 高刷屏上隔帧画：60–80 帧已经足够顺，不必跟到 120 / 160 */
const MIN_FRAME_MS = 12
/** 她的脸在画布里的高度：视线以这里为原点 */
const FACE_Y = 0.37

export function HeroFigure({ label }: { label: string }) {
  const still = useAnimationLevel() === 'exlight'
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const smileRef = useRef<() => void>(() => {})
  const [live, setLive] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    if (still || !box || !canvas) return

    const abort = new AbortController()
    const { signal } = abort
    let player: FigurePlayer | null = null
    let frame = 0
    let last = 0
    let onScreen = true
    let smileTimer = 0

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < MIN_FRAME_MS) return
      player?.tick((now - last) / 1000)
      last = now
    }
    const sync = () => {
      const run = player !== null && onScreen && !document.hidden
      if (run && !frame) {
        last = performance.now()
        frame = requestAnimationFrame(loop)
      } else if (!run && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }
    const resize = () => {
      player?.resize(box.clientWidth, box.clientHeight, Math.min(window.devicePixelRatio || 1, 2))
    }

    const sizes = new ResizeObserver(resize)
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    })

    // 指针离她的脸多远：半个视口算看到头
    const onPointerMove = (event: PointerEvent) => {
      if (!player || event.pointerType === 'touch') return
      const rect = box.getBoundingClientRect()
      const clamp = (value: number) => Math.min(1, Math.max(-1, value))
      player.setPointer(
        clamp((event.clientX - rect.left - rect.width / 2) / (window.innerWidth / 2)),
        clamp((event.clientY - rect.top - rect.height * FACE_Y) / (window.innerHeight / 2)),
        true,
      )
    }
    const onPointerLeave = () => player?.setPointer(0, 0, false)

    const start = async () => {
      const load = async (url: string) => {
        const response = await fetch(url, { signal })
        if (!response.ok) throw new Error(`figure package: HTTP ${response.status}`)
        return response
      }
      const [{ FigurePlayer, isAnime25DPlayback }, playback, atlas] = await Promise.all([
        import('@myriad-you/figure-player'),
        load(PLAYBACK_URL).then((response) => response.json() as Promise<unknown>),
        load(ATLAS_URL).then((response) => response.blob()),
      ])
      if (signal.aborted) return
      if (!isAnime25DPlayback(playback)) throw new Error('figure package: unsupported playback')

      const next = new FigurePlayer(canvas, playback)
      signal.addEventListener('abort', () => next.dispose(), { once: true })
      next.set({ ...REST, followPointer: true })
      next.resize(box.clientWidth, box.clientHeight, Math.min(window.devicePixelRatio || 1, 2))
      // 播放器会把贴图地址请求两遍；自己先下好，给它本地地址，只下载一次
      const atlasUrl = URL.createObjectURL(atlas)
      try {
        await next.loadAtlas(atlasUrl)
      } finally {
        URL.revokeObjectURL(atlasUrl)
      }
      if (signal.aborted) return

      player = next
      next.tick(0)
      sizes.observe(box)
      visibility.observe(box)
      document.addEventListener('visibilitychange', sync, { signal })
      window.addEventListener('pointermove', onPointerMove, { passive: true, signal })
      document.documentElement.addEventListener('pointerleave', onPointerLeave, { signal })
      smileRef.current = () => {
        next.set(SMILE)
        window.clearTimeout(smileTimer)
        smileTimer = window.setTimeout(() => next.set(REST), SMILE_MS)
      }
      sync()
      setLive(true)
    }

    start().catch((error: unknown) => {
      if (!signal.aborted) console.warn('[HeroFigure] 播放器没能启动，保留静帧：', error)
    })

    return () => {
      abort.abort()
      player = null
      sync()
      sizes.disconnect()
      visibility.disconnect()
      window.clearTimeout(smileTimer)
      smileRef.current = () => {}
      setLive(false)
    }
  }, [still])

  return (
    <div
      ref={boxRef}
      className="lp-figure"
      data-live={live && !still ? 'true' : undefined}
      onClick={() => smileRef.current()}
    >
      <img
        className="lp-figure__poster"
        src={POSTER_URL}
        alt={label}
        width={1133}
        height={1511}
        draggable={false}
        fetchPriority="high"
      />
      {!still && <canvas ref={canvasRef} className="lp-figure__canvas" aria-hidden="true" />}
    </div>
  )
}
