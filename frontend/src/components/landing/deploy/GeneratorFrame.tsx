/**
 * The official Tapp runs in an opaque-origin frame; no app source enters the site.
 * Each mount fetches one immutable snapshot. Appearance changes keep the form.
 */
import type { RemoteGeneratorBundle } from '../../../services/remoteGenerator'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { queryImageRegistry } from '../../../services/imageRegistry'
import { loadRemoteGenerator, remoteGeneratorSource } from '../../../services/remoteGenerator'
import { createGeneratorDocument } from '../../../tapp-runtime/bootstrap'
import { readThemeColor } from '../../../utils/palette'
import { useThemeMode } from '../../../utils/themeSubscriber'

interface GeneratorFrameProps {
  onLoad: (bundle: RemoteGeneratorBundle) => void
  /** The generator asked to be closed. */
  onClose: () => void
}

export function GeneratorFrame({ onLoad, onClose }: GeneratorFrameProps) {
  const { t, locale } = useI18n()
  const dark = useThemeMode()
  const [primary] = useState(() => readThemeColor('primary'))
  const appearance = useRef({ locale, primary, dark })
  appearance.current = { locale, primary, dark }
  const close = useRef(onClose)
  close.current = onClose
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState<string | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => {
      controller.abort()
      setStatus('error')
    }, 45000)
    setLoaded(null)
    setStatus('loading')
    loadRemoteGenerator(controller.signal).then(bundle => {
      if (controller.signal.aborted) return
      const current = appearance.current
      setLoaded(createGeneratorDocument(bundle, current.locale, current))
      onLoad(bundle)
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) {
        console.warn('[Myriad generator] Unable to load the public application package', error)
        setStatus('error')
        controller.abort()
      }
    }).finally(() => window.clearTimeout(timeout))
    return () => {
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [attempt, onLoad])

  useEffect(() => {
    if (!loaded) return
    const timeout = window.setTimeout(setStatus, 15000, 'error')
    const lookups = new AbortController()
    const answer = async ({ id, name, repo, tag }: Record<string, unknown>) => {
      const result = await queryImageRegistry(name, { repo, tag }, lookups.signal)
        .then(data => ({ ok: true, data }), () => ({ ok: false }))
      if (lookups.signal.aborted) return
      frameRef.current?.contentWindow?.postMessage({
        channel: 'myriad-generator-runtime', type: 'query-result', id, ...result,
      }, '*')
    }
    const receive = (event: MessageEvent) => {
      if (event.source !== frameRef.current?.contentWindow ||
        event.data?.channel !== 'myriad-generator-runtime') {
        return
      }
      if (event.data.type === 'ready') {
        window.clearTimeout(timeout)
        setStatus('ready')
        frameRef.current?.contentWindow?.postMessage({
          channel: 'myriad-generator-runtime', type: 'appearance', ...appearance.current,
        }, '*')
      } else if (event.data.type === 'error') {
        window.clearTimeout(timeout)
        setStatus('error')
      } else if (event.data.type === 'query') {
        void answer(event.data)
      } else if (event.data.type === 'close') {
        close.current()
      }
    }
    window.addEventListener('message', receive)
    return () => {
      window.clearTimeout(timeout)
      lookups.abort()
      window.removeEventListener('message', receive)
    }
  }, [loaded])

  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage({
      channel: 'myriad-generator-runtime', type: 'appearance', locale, primary, dark,
    }, '*')
  }, [locale, primary, dark])

  const s = t.site.configGenerator
  return (
    <div className="lp-generator">
      {loaded && status !== 'error' && (
        <iframe
          key={attempt}
          ref={frameRef}
          srcDoc={loaded}
          title={s.title}
          sandbox="allow-scripts allow-downloads"
          allow="camera 'none'; microphone 'none'; geolocation 'none'; clipboard-read 'none'; clipboard-write 'none'"
          referrerPolicy="no-referrer"
        />
      )}
      {status !== 'ready' && (
        <div
          className="lp-generator__status"
          role={status === 'error' ? 'alert' : 'status'}
        >
          {status === 'error' ? (
            <>
              <p>{s.loadError}</p>
              <div>
                <button
                  type="button"
                  className="lp-btn lp-btn--primary"
                  onClick={() => setAttempt(value => value + 1)}
                >
                  {s.retry}
                </button>
                <a
                  className="lp-btn lp-btn--ghost"
                  href={remoteGeneratorSource}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.source}
                </a>
              </div>
            </>
          ) : (
            <>
              <span className="lp-generator__spinner" aria-hidden="true" />
              <p>{s.loading}</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}
