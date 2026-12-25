/** Tapp 开发教程窗口：和安装教程同一套版式，第一次打开时才加载 */

import type { GuideContent } from '../../content/guide'
import { LuX } from '@lib/icons'
import { useLayoutEffect, useRef } from 'react'
import { tappGuideReference } from '../../content/tappGuide'
import { useI18n } from '../../contexts/I18nContext'
import { enTappGuide } from '../../i18n/tappGuide/en-US'
import { jaTappGuide } from '../../i18n/tappGuide/ja-JP'
import { zhTappGuide } from '../../i18n/tappGuide/zh-CN'
import { Guide } from './Guide'
import { useBackdropClose } from './hooks'

const GUIDES: Record<string, GuideContent> = {
  'zh-CN': zhTappGuide,
  'en-US': enTappGuide,
  'ja-JP': jaTappGuide,
}

interface TappGuideDialogProps {
  open: boolean
  section: string
  onSection: (id: string) => void
  onClose: () => void
}

export function TappGuideDialog({ open, section, onSection, onClose }: TappGuideDialogProps) {
  const { t, locale, format } = useI18n()
  const a = t.site.apps
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const backdrop = useBackdropClose(onClose)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      headingRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="lp-dialog"
      aria-labelledby="tapp-guide-title"
      onClose={onClose}
      {...backdrop}
    >
      <div className="lp-dialog__inner">
        <header className="lp-dialog__bar">
          <h2 ref={headingRef} id="tapp-guide-title" className="lp-dialog__title" tabIndex={-1}>
            {a.guideTitle}
          </h2>
          <p className="lp-dialog__meta">
            {format(t.site.deploy.verified, {
              version: tappGuideReference.myriadVersion,
              date: tappGuideReference.verifiedAt,
            })}
          </p>
          <button type="button" className="lp-dialog__close" aria-label={t.common.close} onClick={onClose}>
            <LuX aria-hidden="true" />
          </button>
        </header>
        <div className="lp-dialog__panel">
          <Guide guide={GUIDES[locale] ?? enTappGuide} current={section} onChange={onSection} />
        </div>
      </div>
    </dialog>
  )
}
