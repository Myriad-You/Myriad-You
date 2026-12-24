/**
 * 部署窗口：安装部署器和安装教程放在同一个窗口里，用标签来回切
 *
 * - 两边打开过就一直留着：填到一半去翻教程、或不小心关了窗口，表单都还在
 * - 用原生 <dialog>：焦点圈定、Esc、关闭后焦点回到按钮都由浏览器负责
 */

import type { KeyboardEvent, PointerEvent } from 'react'
import type { RemoteGeneratorBundle } from '../../../services/remoteGenerator'
import { LuBookOpen, LuWrench, LuX } from '@lib/icons'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { deploymentReference } from '../../../content/deployment'
import { useI18n } from '../../../contexts/I18nContext'
import { remoteGeneratorSource } from '../../../services/remoteGenerator'
import { useSlidingIndicator } from '../hooks'
import { DeployGuide } from './DeployGuide'
import { GeneratorFrame } from './GeneratorFrame'

export type DeployView = 'generator' | 'guide'

interface DeployDialogProps {
  /** null = 关闭 */
  view: DeployView | null
  onViewChange: (view: DeployView) => void
  onClose: () => void
}

const VIEWS = [
  { id: 'generator', icon: LuWrench },
  { id: 'guide', icon: LuBookOpen },
] as const

export function DeployDialog({ view, onViewChange, onClose }: DeployDialogProps) {
  const { t, format } = useI18n()
  const d = t.site.deploy
  const dialogRef = useRef<HTMLDialogElement>(null)
  // 收起动画期间仍显示关闭前的那一边
  const [shown, setShown] = useState<DeployView>('generator')
  const [opened, setOpened] = useState({ generator: false, guide: false })
  const [bundle, setBundle] = useState<RemoteGeneratorBundle | null>(null)
  // 部署器自己点了「关闭」就算用完，下次打开换一份新的
  const [session, setSession] = useState(0)
  const finished = useRef(false)
  const pressedBackdrop = useRef(false)

  if (view && view !== shown) setShown(view)
  if (view && !opened[view]) setOpened({ ...opened, [view]: true })

  // 要排在滑块的测量之前：窗口显示出来才量得到标签宽度
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (view && !dialog.open) {
      if (finished.current) {
        finished.current = false
        setBundle(null)
        setSession((value) => value + 1)
      }
      dialog.showModal()
      // 浏览器默认聚焦第一个按钮，改到当前这个标签上
      dialog.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus()
    } else if (!view && dialog.open) {
      dialog.close()
    }
  }, [view])

  const { listRef, indicatorRef, itemRef, getItem } =
    useSlidingIndicator<DeployView, HTMLDivElement>(view)

  const finish = useCallback(() => {
    finished.current = true
    onClose()
  }, [onClose])
  const openGenerator = useCallback(() => onViewChange('generator'), [onViewChange])

  const onTabKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const next = shown === 'generator' ? 'guide' : 'generator'
    onViewChange(next)
    getItem(next)?.focus()
  }

  // 按下和松开都在遮罩上才关：从窗口里拖选文字拖到外面不算
  const isBackdrop = (event: { target: EventTarget }) => event.target === dialogRef.current

  const labels = { generator: t.site.configGenerator.title, guide: d.guideTitle }

  return (
    <dialog
      ref={dialogRef}
      className="lp-dialog"
      aria-label={d.title}
      onClose={onClose}
      onPointerDown={(event: PointerEvent) => {
        pressedBackdrop.current = isBackdrop(event)
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && isBackdrop(event)) onClose()
      }}
    >
      <div className="lp-dialog__inner">
        <header className="lp-dialog__bar">
          <div
            ref={listRef}
            role="tablist"
            aria-label={d.title}
            className="lp-dialog__tabs"
            onKeyDown={onTabKeyDown}
          >
            <span ref={indicatorRef} className="lp-indicator" aria-hidden="true" />
            {VIEWS.map(({ id, icon: Icon }) => (
              <button
                key={id}
                ref={itemRef(id)}
                type="button"
                role="tab"
                id={`deploy-tab-${id}`}
                aria-controls={`deploy-panel-${id}`}
                aria-selected={shown === id}
                tabIndex={shown === id ? 0 : -1}
                className="lp-tab"
                onClick={() => onViewChange(id)}
              >
                <Icon aria-hidden="true" />
                {labels[id]}
              </button>
            ))}
          </div>

          <p className="lp-dialog__meta">
            {shown === 'guide' ? (
              format(d.verified, {
                version: deploymentReference.myriadVersion,
                date: deploymentReference.verifiedAt,
              })
            ) : (
              <a className="lp-link" href={remoteGeneratorSource} target="_blank" rel="noopener noreferrer">
                {bundle
                  ? format(t.site.configGenerator.loadedVersion, {
                      version: bundle.version,
                      revision: bundle.revision.slice(0, 7),
                    })
                  : t.site.configGenerator.source}
              </a>
            )}
          </p>

          <button
            type="button"
            className="lp-dialog__close"
            aria-label={t.common.close}
            onClick={onClose}
          >
            <LuX aria-hidden="true" />
          </button>
        </header>

        {VIEWS.map(({ id }) => (
          <div
            key={id}
            role="tabpanel"
            id={`deploy-panel-${id}`}
            aria-labelledby={`deploy-tab-${id}`}
            className="lp-dialog__panel"
            hidden={shown !== id}
          >
            {opened[id] && (id === 'generator' ? (
              <GeneratorFrame key={session} onLoad={setBundle} onClose={finish} />
            ) : (
              <DeployGuide onOpenGenerator={openGenerator} />
            ))}
          </div>
        ))}
      </div>
    </dialog>
  )
}
