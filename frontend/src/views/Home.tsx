/**
 * 官网落地页
 *
 * 首屏是一句大标题和一个用 2.5D 播放器实时演的她，
 * 往下依次是产品巡览、平台、应用、界面、更多能力、部署与社区。
 * 全部文案来自 i18n（src/i18n/site），结构与素材在 content/landing.ts。
 */

import type { DeployView } from '../components/landing/deploy/DeployDialog'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AppsSection } from '../components/landing/AppsSection'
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

/** 商店第一次打开时才加载 */
const StoreDialog = lazy(() =>
  import('../components/landing/store/StoreDialog').then((module) => ({ default: module.StoreDialog })))

/** 开发教程也一样 */
const TappGuideDialog = lazy(() =>
  import('../components/landing/TappGuideDialog').then((module) => ({ default: module.TappGuideDialog })))

export default function Home() {
  const [deployView, setDeployView] = useState<DeployView | null>(null)
  const openGenerator = useCallback(() => setDeployView('generator'), [])
  const openGuide = useCallback(() => setDeployView('guide'), [])
  const closeDeploy = useCallback(() => setDeployView(null), [])
  const [store, setStore] = useState<{ open: boolean, appId: string | null } | null>(null)
  // 关掉后记住看到哪一节，再打开接着看
  const [tappGuide, setTappGuide] = useState<{ open: boolean, section: string } | null>(null)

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
        <AppsSection
          onOpenStore={(id) => setStore({ open: true, appId: id ?? null })}
          onOpenGuide={(section) =>
            setTappGuide((current) => ({ open: true, section: section ?? current?.section ?? 'start' }))}
        />
        <DesignSection />
        <CapabilitiesSection />
        <DeploySection onOpenGenerator={openGenerator} onOpenGuide={openGuide} />
        <CommunitySection />
      </main>

      <LandingFooter />

      <DeployDialog view={deployView} onViewChange={setDeployView} onClose={closeDeploy} />
      {store && (
        <Suspense>
          <StoreDialog
            {...store}
            onSelect={(appId) => setStore({ open: true, appId })}
            onClose={() => setStore((current) => current && { ...current, open: false })}
          />
        </Suspense>
      )}
      {tappGuide && (
        <Suspense>
          <TappGuideDialog
            {...tappGuide}
            onSection={(section) => setTappGuide({ open: true, section })}
            onClose={() => setTappGuide((current) => current && { ...current, open: false })}
          />
        </Suspense>
      )}
    </div>
  )
}
