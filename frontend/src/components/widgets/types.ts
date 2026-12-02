/**
 * 小组件的共享类型
 *
 * 官网首屏的小组件格子沿用 Myriad 主页的「格」概念：尺寸写作 列x行，
 * 每格在桌面端约 80px（见 hooks/useWidgetSize 的标准尺寸表）。
 */

export type WidgetSize =
  | '1x1'
  | '2x1'
  | '1x2'
  | '2x2'
  | '2x3'
  | '3x2'
  | '3x3'
  | '2x4'
  | '4x1'
  | '4x2'
  | '4x4'

export interface WidgetConfig {
  id: string
  /** 小组件类型标识 */
  type: string
  size: WidgetSize
  /** 网格坐标（列, 行） */
  position: { x: number, y: number }
  /** 小组件特定配置 */
  config?: unknown
}

export interface WidgetComponentProps {
  config: WidgetConfig
  isEditMode: boolean
  isPreview?: boolean
  onConfigChange?: (newConfig: unknown) => void
}
