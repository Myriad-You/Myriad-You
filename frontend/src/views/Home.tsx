/**
 * 官网落地页
 *
 * 首屏是一句大标题和一个用 2.5D 播放器实时演的她，
 * 往下依次是产品巡览、平台、界面、更多能力、部署与社区。
 * 全部文案来自 i18n（src/i18n/site），结构与素材在 content/landing.ts。
 */

import type { DeployView } from '../components/landing/deploy/DeployDialog'
import { useCallback, useEffect, useState } from 'react'
import { CapabilitiesSection } from '../components/landing/CapabilitiesSection'
import { CommunitySection } from '../components/landing/CommunitySection'
import { DeployDialog } from '../components/landing/deploy/DeployDialog'
import { DeploySection } from '../components/landing/DeploySection'
import { DesignSection } from '../components/landing/DesignSection'
import { HeroSection } from '../components/landing/HeroSection'
import { LandingFooter } from '../components/landing/LandingFooter'
import { PlatformsSection } from '../components/landing/PlatformsSection'
import { ShowcaseSection } from '../components/landing/ShowcaseSection'
import { SiteHeader } from '../components/landing/SiteHeader'

export default function Home() {
  const [deployView, setDeployView] = useState<DeployView | null>(null)
  const openGenerator = useCallback(() => setDeployView('generator'), [])
  const openGuide = useCallback(() => setDeployView('guide'), [])
  const closeDeploy = useCallback(() => setDeployView(null), [])

  // 直接打开 /#deploy 这类分享链接：板块在挂载后才渲染，浏览器的原生锚点跳转已经错过了
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="lp">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ShowcaseSection />
        <PlatformsSection />
        <DesignSection />
        <CapabilitiesSection />
        <DeploySection onOpenGenerator={openGenerator} onOpenGuide={openGuide} />
        <CommunitySection />
      </main>

      <LandingFooter />

      <DeployDialog view={deployView} onViewChange={setDeployView} onClose={closeDeploy} />
    </div>
  )
}
