/**
 * 页脚里的语言与外观开关
 */

import type { ReactNode } from 'react'
import type { ThemePreference } from '../../utils/themePreference'
import { useState } from 'react'
import { useI18n } from '../../contexts/I18nContext'
import {
  getThemePreference,
  setThemePreference,
  THEME_PREFERENCES,
} from '../../utils/themePreference'

const LANGUAGES = [
  { locale: 'zh-CN', name: '简体中文' },
  { locale: 'en-US', name: 'English' },
  { locale: 'ja-JP', name: '日本語' },
] as const

function PreferenceGroup({ label, children }: { label: string, children: ReactNode }) {
  return (
    <div className="lp-prefs__group" role="group" aria-label={label}>
      <span className="lp-prefs__label" aria-hidden="true">{label}</span>
      {children}
    </div>
  )
}

export function FooterPreferences() {
  const { locale, setLocale, t } = useI18n()
  const [theme, setTheme] = useState(getThemePreference)

  const chooseTheme = (next: ThemePreference) => {
    setTheme(next)
    setThemePreference(next)
  }

  return (
    <div className="lp-prefs">
      <PreferenceGroup label={t.preferences.language}>
        {LANGUAGES.map((language) => (
          <button
            key={language.locale}
            type="button"
            lang={language.locale}
            aria-pressed={locale === language.locale}
            onClick={() => setLocale(language.locale)}
          >
            {language.name}
          </button>
        ))}
      </PreferenceGroup>
      <PreferenceGroup label={t.preferences.appearance}>
        {THEME_PREFERENCES.map((preference) => (
          <button
            key={preference}
            type="button"
            aria-pressed={theme === preference}
            onClick={() => chooseTheme(preference)}
          >
            {t.preferences[preference]}
          </button>
        ))}
      </PreferenceGroup>
    </div>
  )
}
