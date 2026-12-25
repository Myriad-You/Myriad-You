import type { CSSProperties } from 'react'

interface AppIconProps {
  /** 应用的主题色 */
  color?: string
  /** 白色图标的地址；没有就显示 glyph */
  src?: string
  glyph?: string
}

/** Tapp 的应用图标：主题色底，白色图案 */
export function AppIcon({ color, src, glyph }: AppIconProps) {
  return (
    <span className="lp-app-icon" style={{ '--lp-app': color } as CSSProperties} aria-hidden="true">
      {src ? <img src={src} alt="" width={24} height={24} loading="lazy" decoding="async" /> : glyph}
    </span>
  )
}
