/** 教程的结构：安装教程和 Tapp 开发教程共用，文字里用反引号标出代码 */

export interface GuideLink {
  label: string
  href: string
}

export interface GuideSection {
  id: string
  title: string
  paragraphs?: string[]
  list?: string[]
  commands?: { label: string, code: string }[]
  note?: string
  links?: GuideLink[]
}

export interface GuideContent {
  contentsLabel: string
  resourcesLabel: string
  sections: GuideSection[]
  resources: GuideLink[]
}
