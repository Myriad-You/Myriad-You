/**
 * 部署 —— 三步走 + 部署器 / 完整教程入口，右侧是命令行安装的另一条路
 * 命令与核对版本取自 content/deployment.ts，与完整教程保持同一份事实。
 */

import {
  LuBookOpen,
  LuCheck,
  LuCopy,
  LuExternalLink,
  LuSquareTerminal,
  LuWrench,
} from '@lib/icons'
import { useEffect, useMemo, useRef, useState } from 'react'
import { deploymentCommands, deploymentReference } from '../../content/deployment'
import { projectLinks } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { showError } from '../../utils/toastManager'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

interface DeploySectionProps {
  onOpenGenerator: () => void
  onOpenGuide: () => void
}

export function DeploySection({ onOpenGenerator, onOpenGuide }: DeploySectionProps) {
  const { t, format } = useI18n()
  const d = t.site.deploy
  const [copied, setCopied] = useState(false)
  const copiedTimer = useRef<number | undefined>(undefined)

  const lines = useMemo(
    () => [
      ...deploymentCommands.manualPrepare.split('\n'),
      d.cliComment,
      deploymentCommands.manualStart,
    ],
    [d.cliComment],
  )

  useEffect(() => () => window.clearTimeout(copiedTimer.current), [])

  const copyCommands = async () => {
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      window.clearTimeout(copiedTimer.current)
      copiedTimer.current = window.setTimeout(setCopied, 2000, false)
    } catch {
      showError(d.copyFailed)
    }
  }

  return (
    <LandingSection id="deploy">
      <SectionHeading id="deploy" heading={d} />

      <div className="lp-deploy">
        <div className="flex flex-col gap-3">
          <ol className="lp-steps">
            {d.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 80} className="lp-step glass h-full">
                  <span className="lp-step__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="lp-step__title">{step.title}</h3>
                    <p className="lp-step__body">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={240}>
            <div className="lp-deploy__actions">
              <button
                type="button"
                className="lp-btn lp-btn--primary"
                aria-haspopup="dialog"
                onClick={onOpenGenerator}
              >
                <LuWrench aria-hidden="true" />
                {d.openGenerator}
              </button>
              <button
                type="button"
                className="lp-btn lp-btn--ghost"
                aria-haspopup="dialog"
                onClick={onOpenGuide}
              >
                <LuBookOpen aria-hidden="true" />
                {d.openGuide}
              </button>
              <a
                className="lp-link inline-flex items-center gap-1 text-sm"
                href={projectLinks.releases}
                target="_blank"
                rel="noopener noreferrer"
              >
                {d.releases}
                <LuExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="h-full">
          <div className="lp-terminal glass h-full">
            <div className="lp-terminal__bar">
              <h3 className="lp-terminal__title">
                <LuSquareTerminal aria-hidden="true" />
                {d.cliTitle}
              </h3>
              <button
                type="button"
                className="lp-chip lp-chip-btn"
                onClick={copyCommands}
                aria-live="polite"
              >
                {copied ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
                {copied ? d.copied : d.copy}
              </button>
            </div>
            <div className="lp-terminal__body">
              <p className="lp-terminal__caption">{d.cliCaption}</p>
              <pre>
                <code>
                  {lines.map((line, index) => (
                    <span key={`${index}:${line}`} className="block">
                      {line.startsWith('#') ? (
                        <span className="lp-terminal__comment">{line}</span>
                      ) : (
                        <>
                          <span className="lp-terminal__prompt" aria-hidden="true">$ </span>
                          {line}
                        </>
                      )}
                    </span>
                  ))}
                </code>
              </pre>
              <div className="lp-terminal__meta">
                <span className="lp-chip">
                  {format(d.verified, {
                    version: deploymentReference.myriadVersion,
                    date: deploymentReference.verifiedAt,
                  })}
                </span>
              </div>
              <div className="lp-panels">
                <p className="lp-panels__label">{d.panelsLabel}</p>
                <ul className="lp-panels__list">
                  {d.panels.map((panel) => (
                    <li key={panel} className="lp-chip">
                      {panel}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </LandingSection>
  )
}
