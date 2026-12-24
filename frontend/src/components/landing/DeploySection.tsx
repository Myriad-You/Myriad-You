/**
 * 部署 —— 先是三步走；下面两条路：左边用部署器（推荐），右边用命令行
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
import { useMemo } from 'react'
import { deploymentCommands, deploymentReference } from '../../content/deployment'
import { projectLinks } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { showError } from '../../utils/toastManager'
import { useCopy } from './hooks'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

interface DeploySectionProps {
  onOpenGenerator: () => void
  onOpenGuide: () => void
}

export function DeploySection({ onOpenGenerator, onOpenGuide }: DeploySectionProps) {
  const { t, format } = useI18n()
  const d = t.site.deploy
  const { state, copy } = useCopy()
  const copied = state === 'copied'

  const lines = useMemo(
    () => [
      ...deploymentCommands.manualPrepare.split('\n'),
      d.cliComment,
      deploymentCommands.manualStart,
    ],
    [d.cliComment],
  )

  const copyCommands = async () => {
    if (!await copy(lines.join('\n'))) showError(d.copyFailed)
  }

  return (
    <LandingSection id="deploy">
      <SectionHeading id="deploy" heading={d} />

      <ol className="lp-steps">
        {d.steps.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 80}>
              <span className="lp-steps__num" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="lp-steps__title">{step.title}</h3>
              <p className="lp-steps__body">{step.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="lp-deploy">
        <Reveal className="lp-deploy__main">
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
          </div>

          <div>
            <p className="lp-panels__label">{d.panelsLabel}</p>
            <ul className="lp-panels__list">
              {d.panels.map((panel) => (
                <li key={panel} className="lp-chip">
                  {panel}
                </li>
              ))}
            </ul>
          </div>

          <p className="lp-deploy__meta">
            {format(d.verified, {
              version: deploymentReference.myriadVersion,
              date: deploymentReference.verifiedAt,
            })}
            <a
              className="lp-link"
              href={projectLinks.releases}
              target="_blank"
              rel="noopener noreferrer"
            >
              {d.releases}
              <LuExternalLink aria-hidden="true" />
            </a>
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="lp-terminal glass">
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
          </div>
        </Reveal>
      </div>
    </LandingSection>
  )
}
