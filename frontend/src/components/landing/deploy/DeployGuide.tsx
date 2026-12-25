/** 安装教程：第二节带一个打开安装部署器的按钮 */

import { LuWrench } from '@lib/icons'
import { useState } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { Guide } from '../Guide'

export function DeployGuide({ onOpenGenerator }: { onOpenGenerator: () => void }) {
  const { t } = useI18n()
  const { guide } = t.site.deploy
  const [current, setCurrent] = useState(guide.sections[0].id)

  return (
    <Guide
      guide={guide}
      current={current}
      onChange={setCurrent}
      action={{
        section: 'generate',
        node: (
          <button type="button" className="lp-btn lp-btn--primary" onClick={onOpenGenerator}>
            <LuWrench aria-hidden="true" />
            {guide.openGenerator}
          </button>
        ),
      }}
    />
  )
}
