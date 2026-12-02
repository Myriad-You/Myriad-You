/**
 * 产品录屏舞台
 *
 * - 静帧始终在底（承载替代文本，也是加载占位）；动图下载完成后淡入覆盖
 * - 动图只在舞台接近视口且未暂停时挂载，滚走即卸载，不在屏外持续解码
 * - 最低动效档 / 减少动态效果：只显示静帧，不提供播放
 * - 比例与 16:10 舞台不一致的录屏（对话、2.5D）两侧用同帧的柔光铺底
 */

import type { ShowcaseEntry } from '../../content/landing'
import { LuPause, LuPlay } from '@lib/icons'
import { useState } from 'react'
import { showcaseMedia } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { useInView } from '../../hooks/animation'
import { useAnimationLevel } from '../../hooks/useAnimationLevel'
import { useThemeMode } from '../../utils/themeSubscriber'
import { prefersInstantScroll } from './scroll'

const STAGE_RATIO = 16 / 10

interface ShowcaseMediaProps {
  entry: ShowcaseEntry
  alt: string
}

export function ShowcaseMedia({ entry, alt }: ShowcaseMediaProps) {
  const { t, locale } = useI18n()
  const dark = useThemeMode()
  const anim = useAnimationLevel()
  const { ref, isVisible } = useInView<HTMLDivElement>({ rootMargin: '240px 0px' })

  const canAnimate = anim.level !== 'exlight' && !prefersInstantScroll()
  const [paused, setPaused] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const media = showcaseMedia(entry, locale, dark)
  const letterboxed = Math.abs(entry.width / entry.height - STAGE_RATIO) > 0.05
  const playing = canAnimate && !paused && isVisible

  return (
    <div ref={ref} className="lp-stage__frame">
      {letterboxed && (
        <img className="lp-stage__ambient" src={media.still} alt="" aria-hidden="true" decoding="async" />
      )}
      <img
        className="lp-stage__media"
        src={media.still}
        alt={alt}
        width={entry.width}
        height={entry.height}
        decoding="async"
      />
      {playing && (
        <img
          key={media.animated}
          className="lp-stage__media lp-stage__media--animated"
          src={media.animated}
          alt=""
          aria-hidden="true"
          width={entry.width}
          height={entry.height}
          decoding="async"
          data-loaded={loaded ? 'true' : undefined}
          onLoad={() => setLoaded(true)}
        />
      )}
      {canAnimate && (
        <button
          type="button"
          className="lp-stage__control"
          aria-pressed={paused}
          aria-label={paused ? t.site.showcase.play : t.site.showcase.pause}
          title={paused ? t.site.showcase.play : t.site.showcase.pause}
          onClick={() => {
            setLoaded(false)
            setPaused((value) => !value)
          }}
        >
          {paused ? <LuPlay aria-hidden="true" /> : <LuPause aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}
