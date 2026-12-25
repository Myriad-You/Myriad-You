/** 应用详情：图标和名字、几项要点、界面预览、介绍、权限和详细信息 */

import type { CSSProperties } from 'react'
import type { StoreListing } from '../../../services/tappStore'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { listingText } from '../../../services/tappStore'
import { describePermission, PERMISSION_LEVELS } from './permissions'
import { RotatingText } from './RotatingText'
import { OfficialMark, StoreIcon } from './StoreIcon'
import { StorePreviewFrame } from './StorePreviewFrame'

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kilobytes = bytes / 1024
  const [value, unit] = kilobytes < 1024 ? [kilobytes, 'KB'] : [kilobytes / 1024, 'MB']
  return `${value >= 10 ? Math.round(value) : value.toFixed(1)} ${unit}`
}

export function StoreDetail({ app, onInstall }: { app: StoreListing, onInstall: () => void }) {
  const { t, locale } = useI18n()
  const s = t.site.store
  const headingRef = useRef<HTMLHeadingElement>(null)
  // 刚才点的那一行已经藏起来，把焦点接到详情的标题上
  useEffect(() => headingRef.current?.focus({ preventScroll: true }), [])
  const { name, description, details, preview } = listingText(app, locale)
  const [failedPreview, setFailedPreview] = useState<string | null>(null)
  const markFailed = useCallback(() => setFailedPreview(preview?.html ?? null), [preview])

  const languageNames = new Intl.DisplayNames([locale], { type: 'language' })
  const languages = app.languages.map((tag) => {
    try {
      return languageNames.of(tag) ?? tag
    } catch {
      return tag
    }
  })
  const facts = {
    languages: languages.join(' · '),
    author: app.author,
    version: app.version,
    size: app.size ? formatSize(app.size) : '',
    license: app.license,
    updated: app.updatedAt ? new Date(app.updatedAt).toLocaleDateString(locale) : '',
    source: s.sourceName,
  }
  const pick = (...keys: (keyof typeof facts)[]) => keys.filter((key) => facts[key])
  const permissions = app.permissions.map((id) => describePermission(id, locale))
  const levels = PERMISSION_LEVELS
    .map((level) => ({ level, items: permissions.filter((permission) => permission.level === level) }))
    .filter(({ items }) => items.length)

  return (
    <article className="lp-store-detail">
      <header>
        <StoreIcon app={app} />
        <div>
          <h3 ref={headingRef} tabIndex={-1}>
            {name}
            <OfficialMark label={s.official} />
          </h3>
          <p><RotatingText lines={[s.categories[app.category], app.author].filter(Boolean)} /></p>
          <button type="button" className="lp-store-get" onClick={onInstall}>{s.install}</button>
        </div>
      </header>

      <dl className="lp-store-detail__facts">
        {pick('languages', 'author', 'version', 'size', 'updated', 'source').map((key, index) => (
          <div key={key} style={{ '--lp-i': index } as CSSProperties}>
            <dt>{s.facts[key]}</dt>
            <dd title={facts[key]}>{facts[key]}</dd>
          </div>
        ))}
      </dl>

      {preview && (
        <div
          className="lp-store-detail__preview"
          style={{ 'aspectRatio': `${preview.width} / ${preview.height}`, '--lp-app': app.color } as CSSProperties}
        >
          {failedPreview === preview.html ? (
            <div>
              <StoreIcon app={app} />
              <strong>{s.noPreview}</strong>
            </div>
          ) : (
            <>
              <span className="lp-generator__spinner" aria-hidden="true" />
              <StorePreviewFrame key={preview.html} preview={preview} title={name} onError={markFailed} />
            </>
          )}
        </div>
      )}

      <section>
        <h4>{s.about}</h4>
        <p className="lp-store-detail__text">{details || description}</p>
      </section>

      <section>
        <h4>{s.permissions}</h4>
        {levels.length ? levels.map(({ level, items }) => (
          <div key={level} className={`lp-store-perms lp-store-perms--${level}`}>
            <h5>{s.levels[level]}</h5>
            <ul>
              {items.map(({ id, Icon, label, description: explanation }) => (
                <li key={id}>
                  <Icon aria-hidden="true" />
                  <div>
                    <strong>{label}</strong>
                    {explanation && <span>{explanation}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )) : <p>{s.noPermissions}</p>}
      </section>

      <section>
        <h4>{s.info}</h4>
        <dl className="lp-store-detail__info">
          {pick('version', 'author', 'size', 'license', 'updated', 'source').map((key) => (
            <div key={key}>
              <dt>{s.facts[key]}</dt>
              <dd>{facts[key]}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  )
}
