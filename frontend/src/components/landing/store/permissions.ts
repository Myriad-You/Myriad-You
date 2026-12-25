/** 权限的级别、图标和说明，与 Myriad 里的商店一致；文案取自主仓库 */

import type { IconType } from 'react-icons'
import type { Locale } from '../../../i18n'
import copy from '../../../content/storePermissions.json'
import {
  FaBell,
  FaBrain,
  FaBroadcastTower,
  FaChartBar,
  FaClock,
  FaCog,
  FaComments,
  FaCube,
  FaDatabase,
  FaEdit,
  FaEnvelope,
  FaExchangeAlt,
  FaExpand,
  FaExternalLinkAlt,
  FaFolder,
  FaGlobe,
  FaHdd,
  FaHeart,
  FaImage,
  FaImages,
  FaKeyboard,
  FaList,
  FaLock,
  FaMagic,
  FaMicrophone,
  FaMusic,
  FaNewspaper,
  FaPaintBrush,
  FaPalette,
  FaPaperPlane,
  FaPlay,
  FaQuestionCircle,
  FaRobot,
  FaSearch,
  FaServer,
  FaSignInAlt,
  FaTh,
  FaTools,
  FaUsers,
  FaVolumeUp,
} from './icons'

type PermissionId = keyof typeof copy

const ICONS: Record<PermissionId, IconType> = {
  'widget:register': FaTh,
  'platform:read': FaDatabase,
  'platform:write': FaEdit,
  'platform:register': FaServer,
  'analytics:read': FaChartBar,
  'ai:generate': FaMagic,
  'ai:analyze': FaBrain,
  'ai:chat': FaComments,
  'ai:image': FaImage,
  'ai:search': FaSearch,
  '3d:generate': FaCube,
  'report:read': FaChartBar,
  'report:write': FaEdit,
  'storage:read': FaHdd,
  'storage:write': FaHdd,
  'ui:notification': FaBell,
  'ui:fullscreen': FaExpand,
  'ui:theme': FaPalette,
  'ui:confirm': FaQuestionCircle,
  'ui:openUrl': FaExternalLinkAlt,
  'network:fetch': FaGlobe,
  'media:control': FaPlay,
  'media:read': FaMusic,
  'media:audio': FaVolumeUp,
  'media:remote': FaImages,
  'component:theme': FaPaintBrush,
  'component:agent': FaRobot,
  'shortcut:register': FaKeyboard,
  'event:publish': FaPaperPlane,
  'event:subscribe': FaBroadcastTower,
  'scheduler:register': FaClock,
  'speech:tts': FaVolumeUp,
  'speech:asr': FaMicrophone,
  'tappList:read': FaList,
  'tappList:manage': FaTools,
  'phantasi:read': FaNewspaper,
  'phantasi:write': FaEdit,
  'phantasi:commentWrite': FaComments,
  'phantasi:manage': FaCog,
  'federation:read': FaUsers,
  'federation:post': FaEdit,
  'federation:interact': FaHeart,
  'federation:channel': FaComments,
  'federation:room': FaSignInAlt,
  'federation:ring': FaExchangeAlt,
  'federation:message': FaEnvelope,
  'federation:trust': FaLock,
  'federation:files': FaFolder,
  'game:session': FaUsers,
}

export const PERMISSION_LEVELS = ['privileged', 'elevated', 'basic'] as const

export type PermissionLevel = (typeof PERMISSION_LEVELS)[number]

export interface Permission {
  id: string
  level: PermissionLevel
  Icon: IconType
  label: string
  description?: string
}

/** 以后新增的权限这里还不认识，先按编号显示 */
export function describePermission(id: string, locale: Locale): Permission {
  if (!Object.hasOwn(copy, id)) return { id, level: 'basic', Icon: FaLock, label: id }
  const known = id as PermissionId
  const [label, description] = copy[known][locale]
  return { id, level: copy[known].level as PermissionLevel, Icon: ICONS[known], label, description }
}
