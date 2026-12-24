/**
 * 安装教程：左边目录、右边一次只看一节，底部接上一节 / 下一节
 * 手机上目录收成一个下拉框，钉在顶部
 */

import { LuCheck, LuChevronLeft, LuChevronRight, LuCopy, LuExternalLink, LuWrench } from '@lib/icons'
import { useRef, useState } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { useCopy } from '../hooks'

function CommandBlock({ label, code }: { label: string, code: string }) {
  const { t } = useI18n()
  const d = t.site.deploy
  const { state, copy } = useCopy()

  return (
    <div className="lp-terminal lp-guide__command">
      <div className="lp-terminal__bar">
        <p>{label}</p>
        <button
          type="button"
          className="lp-chip lp-chip-btn"
          aria-live="polite"
          onClick={() => copy(code)}
        >
          {state === 'copied' ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
          {state === 'copied' ? d.copied : state === 'failed' ? d.copyFailed : d.copy}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  )
}

export function DeployGuide({ onOpenGenerator }: { onOpenGenerator: () => void }) {
  const { t } = useI18n()
  const { guide } = t.site.deploy
  const [index, setIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const articleRef = useRef<HTMLElement>(null)
  const section = guide.sections[index]

  /** 换一节都从头看起；桌面滚的是正文，手机滚的是整块 */
  const go = (next: number) => {
    setIndex(next)
    rootRef.current?.scrollTo({ top: 0, behavior: 'instant' })
    articleRef.current?.scrollTo({ top: 0, behavior: 'instant' })
  }
  const turn = (next: number) => {
    go(next)
    articleRef.current?.focus({ preventScroll: true })
  }

  return (
    <div ref={rootRef} className="lp-guide">
      <nav className="lp-guide__nav" aria-label={guide.contentsLabel}>
        <ol>
          {guide.sections.map(({ id, title }, at) => (
            <li key={id}>
              <button type="button" aria-current={at === index || undefined} onClick={() => go(at)}>
                <span aria-hidden="true">{at + 1}</span>
                {title}
              </button>
            </li>
          ))}
        </ol>
        <ul aria-label={guide.resourcesLabel}>
          {guide.resources.map(({ href, label }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <LuExternalLink aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="lp-guide__picker">
        <select
          aria-label={guide.contentsLabel}
          value={index}
          onChange={(event) => go(Number(event.target.value))}
        >
          {guide.sections.map(({ id, title }, at) => (
            <option key={id} value={at}>{`${at + 1}. ${title}`}</option>
          ))}
        </select>
      </div>

      <article ref={articleRef} className="lp-guide__article" tabIndex={-1} aria-label={section.title}>
        <div key={section.id} className="lp-guide__body">
          <h2>{section.title}</h2>
          {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.id === 'generate' && (
            <button type="button" className="lp-btn lp-btn--primary" onClick={onOpenGenerator}>
              <LuWrench aria-hidden="true" />
              {guide.openGenerator}
            </button>
          )}
          {section.list && (
            <ul>
              {section.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          {section.commands?.map((command) => <CommandBlock key={command.label} {...command} />)}
          {section.note && <aside>{section.note}</aside>}
          {section.links && (
            <p className="lp-guide__links">
              {section.links.map(({ href, label }) => (
                <a key={href} className="lp-link" href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                  <LuExternalLink aria-hidden="true" />
                </a>
              ))}
            </p>
          )}

          <div className="lp-guide__pager">
            {index > 0 && (
              <button type="button" onClick={() => turn(index - 1)}>
                <LuChevronLeft aria-hidden="true" />
                {guide.sections[index - 1].title}
              </button>
            )}
            {index < guide.sections.length - 1 && (
              <button type="button" data-next onClick={() => turn(index + 1)}>
                {guide.sections[index + 1].title}
                <LuChevronRight aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
