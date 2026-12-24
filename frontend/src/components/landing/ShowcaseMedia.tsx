/**
 * 产品录屏舞台
 *
 * - 切换时新画面先解码好，再叠在旧画面上淡入，旧画面等它完全盖住才卸载：中途不露底、不闪
 * - 静帧承载替代文本；动图只在最上层、舞台接近视口且未暂停时挂载，下载完成后淡入
 * - 最低动效档 / 减少动态效果：直接换静帧，不提供播放
 * - 比例与 16:10 舞台不一致的录屏（对话、2.5D）两侧用同帧的柔光铺底
 */

import type { ShowcaseEntry } from '../../content/landing'
import { LuPause, LuPlay } from '@lib/icons'
import { useEffect, useRef, useState } from 'react'
import { showcaseMedia } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { useAnimationLevel } from '../../hooks/useAnimationLevel'
import { useInView } from '../../hooks/useInView'
import { prefersInstantMotion } from '../../utils/motionPreference'
import { useThemeMode } from '../../utils/themeSubscriber'

const STAGE_RATIO = 16 / 10

interface ShowcaseMediaProps {
  entry: ShowcaseEntry
  alt: string
}

interface Layer {
  /** 每次入场都是新的一层，快速来回切换时也能重新淡入 */
  uid: number
  entry: ShowcaseEntry
  still: string
  animated: string
}

export function ShowcaseMedia({ entry, alt }: ShowcaseMediaProps) {
  const { t, locale } = useI18n()
  const dark = useThemeMode()
  const level = useAnimationLevel()
  const { ref, isVisible } = useInView<HTMLDivElement>({ rootMargin: '240px 0px' })

  const canAnimate = level !== 'exlight' && !prefersInstantMotion()
  const [paused, setPaused] = useState(false)
  const playing = canAnimate && !paused && isVisible

  const { still, animated } = showcaseMedia(entry, locale, dark)
  const nextUid = useRef(1)
  const [layers, setLayers] = useState<Layer[]>(() => [{ uid: 0, entry, still, animated }])

  useEffect(() => {
    let cancelled = false
    const push = () => {
      if (cancelled) return
      setLayers((current) => {
        if (current[current.length - 1].still === still) return current
        const layer = { uid: nextUid.current++, entry, still, animated }
        return canAnimate ? [...current, layer] : [layer]
      })
    }
    const image = new Image()
    image.src = still
    // 解码失败也照常切换，由 <img> 自己显示替代文本
    image.decode().then(push, push)
    return () => {
      cancelled = true
    }
  }, [entry, still, animated, canAnimate])

  /** 某层完全显现后，它下面的都看不见了 */
  const settle = (uid: number) =>
    setLayers((current) => {
      const index = current.findIndex((layer) => layer.uid === uid)
      return index > 0 ? current.slice(index) : current
    })

  return (
    <div ref={ref} className="lp-stage__frame">
      {layers.map((layer, index) => {
        const top = index === layers.length - 1
        return (
          <StageLayer
            key={layer.uid}
            layer={layer}
            alt={top ? alt : ''}
            playing={top && playing}
            entering={layer.uid > 0 && canAnimate}
            onEntered={() => settle(layer.uid)}
          />
        )
      })}
      {canAnimate && (
        <button
          type="button"
          className="lp-stage__control"
          aria-pressed={paused}
          aria-label={paused ? t.site.showcase.play : t.site.showcase.pause}
          title={paused ? t.site.showcase.play : t.site.showcase.pause}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <LuPlay aria-hidden="true" /> : <LuPause aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}

interface StageLayerProps {
  layer: Layer
  alt: string
  playing: boolean
  entering: boolean
  onEntered: () => void
}

function StageLayer({ layer, alt, playing, entering, onEntered }: StageLayerProps) {
  const { entry, still, animated } = layer
  const letterboxed = Math.abs(entry.width / entry.height - STAGE_RATIO) > 0.05

  return (
    <div
      className={entering ? 'lp-stage__layer lp-stage__layer--enter' : 'lp-stage__layer'}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onEntered()
      }}
    >
      {letterboxed && (
        <img className="lp-stage__ambient" src={still} alt="" aria-hidden="true" />
      )}
      <img
        className="lp-stage__media"
        src={still}
        alt={alt}
        width={entry.width}
        height={entry.height}
      />
      {playing && <AnimatedFrame src={animated} width={entry.width} height={entry.height} />}
    </div>
  )
}

/** 动图层：每次挂载都从未加载开始，下载完再淡入 */
function AnimatedFrame({ src, width, height }: { src: string, width: number, height: number }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      className="lp-stage__media lp-stage__media--animated"
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      decoding="async"
      data-loaded={loaded ? 'true' : undefined}
      onLoad={() => setLoaded(true)}
    />
  )
}
