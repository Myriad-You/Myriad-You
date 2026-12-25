/**
 * 教程：左边目录、右边一次只看一节，底部接上一节 / 下一节
 * 手机上目录收成一个下拉框，钉在顶部。安装教程和 Tapp 开发教程共用
 */

import type { ReactNode } from 'react'
import type { GuideContent } from '../../content/guide'
import { LuCheck, LuChevronLeft, LuChevronRight, LuCopy, LuExternalLink } from '@lib/icons'
import { useLayoutEffect, useRef } from 'react'
import { useI18n } from '../../contexts/I18nContext'
import { useCopy } from './hooks'

/** 反引号里的字按代码显示 */
function withCode(text: string): ReactNode {
  return text.split('`').map((part, at) => (at % 2 ? <code key={at}>{part}</code> : part))
}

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
          {state === 'copied' ? d.copied : state === 'failed' ? d.copyFailed : d.copyBlock}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  )
}

interface GuideProps {
  guide: GuideContent
  /** 正在看的那一节 */
  current: string
  onChange: (id: string) => void
  /** 某一节开头的按钮 */
  action?: { section: string, node: ReactNode }
}

export function Guide({ guide, current, onChange, action }: GuideProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const articleRef = useRef<HTMLElement>(null)
  const index = Math.max(0, guide.sections.findIndex(({ id }) => id === current))
  const section = guide.sections[index]
  const previous = guide.sections[index - 1]
  const next = guide.sections[index + 1]

  // 换一节都从头看起；桌面滚的是正文，手机滚的是整块
  useLayoutEffect(() => {
    rootRef.current?.scrollTo({ top: 0, behavior: 'instant' })
    articleRef.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [section.id])

  const turn = (id: string) => {
    onChange(id)
    articleRef.current?.focus({ preventScroll: true })
  }

  return (
    <div ref={rootRef} className="lp-guide">
      <nav className="lp-guide__nav" aria-label={guide.contentsLabel}>
        <ol>
          {guide.sections.map(({ id, title }, at) => (
            <li key={id}>
              <button type="button" aria-current={at === index || undefined} onClick={() => onChange(id)}>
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
          value={section.id}
          onChange={(event) => onChange(event.target.value)}
        >
          {guide.sections.map(({ id, title }, at) => (
            <option key={id} value={id}>{`${at + 1}. ${title}`}</option>
          ))}
        </select>
      </div>

      <article ref={articleRef} className="lp-guide__article" tabIndex={-1} aria-label={section.title}>
        <div key={section.id} className="lp-guide__body">
          <h2>{section.title}</h2>
          {section.paragraphs?.map((paragraph) => <p key={paragraph}>{withCode(paragraph)}</p>)}
          {action?.section === section.id && action.node}
          {section.list && (
            <ul>
              {section.list.map((item) => <li key={item}>{withCode(item)}</li>)}
            </ul>
          )}
          {section.commands?.map((command) => <CommandBlock key={command.label} {...command} />)}
          {section.note && <aside>{withCode(section.note)}</aside>}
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
            {previous && (
              <button type="button" onClick={() => turn(previous.id)}>
                <LuChevronLeft aria-hidden="true" />
                {previous.title}
              </button>
            )}
            {next && (
              <button type="button" data-next onClick={() => turn(next.id)}>
                {next.title}
                <LuChevronRight aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
