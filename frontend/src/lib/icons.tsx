/**
 * 全站图标出口：界面图标来自 lucide，品牌标志来自 react-icons
 *
 * 只导入用到的图标，不要用 import * as。
 */

import type { IconType } from 'react-icons'
import {
  SiBilibili as SiBilibiliRaw,
  SiDiscord as SiDiscordRaw,
  SiGithub as SiGithubRaw,
  SiMyanimelist as SiMyanimelistRaw,
  SiNeteasecloudmusic as SiNeteasecloudmusicRaw,
  SiPlaystation as SiPlaystationRaw,
  SiQq as SiQqRaw,
  SiSteam as SiSteamRaw,
  SiTelegram as SiTelegramRaw,
  SiX as SiXRaw,
  SiYoutube as SiYoutubeRaw,
} from 'react-icons/si'

export {
  ArrowDown as LuArrowDown,
  ArrowUp as LuArrowUp,
  ArrowUpRight as LuArrowUpRight,
  Blocks as LuBlocks,
  BookOpen as LuBookOpen,
  Bot as LuBot,
  ChartColumnBig as LuChartColumnBig,
  Check as LuCheck,
  ChevronLeft as LuChevronLeft,
  ChevronRight as LuChevronRight,
  Copy as LuCopy,
  ExternalLink as LuExternalLink,
  Eye as LuEye,
  GitFork as LuGitFork,
  History as LuHistory,
  KeyRound as LuKeyRound,
  Languages as LuLanguages,
  LayoutDashboard as LuLayoutDashboard,
  LibraryBig as LuLibraryBig,
  MemoryStick as LuMemoryStick,
  MessagesSquare as LuMessagesSquare,
  Palette as LuPalette,
  Pause as LuPause,
  PenLine as LuPenLine,
  Play as LuPlay,
  Plus as LuPlus,
  Rocket as LuRocket,
  ScanFace as LuScanFace,
  Server as LuServer,
  SquareTerminal as LuSquareTerminal,
  Star as LuStar,
  Store as LuStore,
  Users as LuUsers,
  Waypoints as LuWaypoints,
  Wrench as LuWrench,
  X as LuX,
} from 'lucide-react'
export { FaXbox } from 'react-icons/fa'

/** 没有名字的图标只是装饰，对读屏隐藏；有名字的按图片朗读 */
function withIconA11y(Icon: IconType): IconType {
  const AccessibleIcon: IconType = (props) => {
    const hasAccessibleName =
      (props.title != null && props.title !== '') ||
      (props['aria-label'] != null && props['aria-label'] !== '') ||
      (props['aria-labelledby'] != null && props['aria-labelledby'] !== '')

    const explicitAriaHidden = Object.hasOwn(props, 'aria-hidden')
    const explicitRole = Object.hasOwn(props, 'role')

    if (hasAccessibleName) {
      return (
        <Icon
          {...props}
          role={explicitRole ? props.role : 'img'}
          aria-hidden={explicitAriaHidden ? props['aria-hidden'] : undefined}
        />
      )
    }

    return (
      <Icon
        {...props}
        role={explicitRole ? props.role : undefined}
        aria-hidden={explicitAriaHidden ? props['aria-hidden'] : true}
      />
    )
  }

  return AccessibleIcon
}

export const SiBilibili = withIconA11y(SiBilibiliRaw)
export const SiDiscord = withIconA11y(SiDiscordRaw)
export const SiGithub = withIconA11y(SiGithubRaw)
export const SiMyanimelist = withIconA11y(SiMyanimelistRaw)
export const SiNeteasecloudmusic = withIconA11y(SiNeteasecloudmusicRaw)
export const SiPlaystation = withIconA11y(SiPlaystationRaw)
export const SiQq = withIconA11y(SiQqRaw)
export const SiSteam = withIconA11y(SiSteamRaw)
export const SiTelegram = withIconA11y(SiTelegramRaw)
export const SiX = withIconA11y(SiXRaw)
export const SiYoutube = withIconA11y(SiYoutubeRaw)

/** Bangumi 没有现成的图标，自己画 */
const BangumiIconRaw: IconType = ({ size, style, title, ...props }) => {
  const iconSize = size ?? '1em'

  return (
    <svg
      viewBox="0 0 24 24"
      width={iconSize}
      height={iconSize}
      xmlns="http://www.w3.org/2000/svg"
      style={{ verticalAlign: 'middle', ...style }}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8.55 6.75 5.95 2.25" strokeWidth="2.15" />
        <path d="M15.45 6.75 18.05 2.25" strokeWidth="2.15" />
        <path
          d="M4.25 6.85h15.5A2.95 2.95 0 0 1 22.7 9.8v7.25A2.95 2.95 0 0 1 19.75 20H11.35L6.8 23.05 7.85 20h-3.6a2.95 2.95 0 0 1-2.95-2.95V9.8a2.95 2.95 0 0 1 2.95-2.95Z"
          strokeWidth="2.05"
        />
        <path d="m5.6 11.35 3.35 1.35-3.35 1.35" strokeWidth="1.45" />
        <path d="m18.4 11.35-3.35 1.35 3.35 1.35" strokeWidth="1.45" />
        <path d="M9.75 13.2h4.5L12 16.95Z" strokeWidth="1.35" />
      </g>
    </svg>
  )
}

export const BangumiIcon = withIconA11y(BangumiIconRaw)
