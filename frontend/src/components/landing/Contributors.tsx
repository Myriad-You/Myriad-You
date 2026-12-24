/**
 * 贡献者名单：头像 + 名字，点了去各自的 GitHub 主页；末尾一格邀请下一位
 *
 * 头像直接用 GitHub 的地址，换头像会自动跟上；加载不出来时露出底下的首字母。
 */

import { LuPlus } from '@lib/icons'
import { useState } from 'react'
import { contributors, projectLinks } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { Reveal } from './Reveal'

function Avatar({ id, login }: { id: number, login: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="lp-crew__avatar" aria-hidden="true">
      {login[0].toUpperCase()}
      {!failed && (
        <img
          src={`https://avatars.githubusercontent.com/u/${id}?s=128&v=4`}
          alt=""
          width={56}
          height={56}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  )
}

export function Contributors() {
  const { t } = useI18n()
  const c = t.site.community.contributors

  return (
    <Reveal className="lp-crew">
      <h3 className="lp-crew__title">{c.title}</h3>
      <ul className="lp-crew__list">
        {contributors.map(({ id, login }) => (
          <li key={id}>
            <a href={`https://github.com/${login}`} target="_blank" rel="noopener noreferrer">
              <Avatar id={id} login={login} />
              {login}
            </a>
          </li>
        ))}
        <li>
          <a href={projectLinks.issues} target="_blank" rel="noopener noreferrer">
            <span className="lp-crew__avatar lp-crew__avatar--join" aria-hidden="true">
              <LuPlus />
            </span>
            {c.join}
          </a>
        </li>
      </ul>
    </Reveal>
  )
}
