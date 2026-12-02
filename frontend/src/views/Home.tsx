/**
 * 官网落地页
 *
 * 首屏沿用 Myriad 主页的样子（花体大标题、名片、16×4 小组件网格），
 * 往下依次是产品巡览、平台、界面、更多能力、部署与社区。
 * 全部文案来自 i18n（src/i18n/site），结构与素材在 content/landing.ts。
 */

import { useCallback, useEffect, useState } from 'react'
import AnimatedView from '../components/AnimatedView'
import ConfigGeneratorModal from '../components/ConfigGeneratorModal'
import DeploymentGuide from '../components/DeploymentGuide'
import DetailModal from '../components/DetailModal'
import { CapabilitiesSection } from '../components/landing/CapabilitiesSection'
import { CommunitySection } from '../components/landing/CommunitySection'
import { DeploySection } from '../components/landing/DeploySection'
import { DesignSection } from '../components/landing/DesignSection'
import { HeroSection } from '../components/landing/HeroSection'
import { useScriptVars, useScrollVeil } from '../components/landing/hooks'
import { LandingFooter } from '../components/landing/LandingFooter'
import { PlatformsSection } from '../components/landing/PlatformsSection'
import { ShowcaseSection } from '../components/landing/ShowcaseSection'
import { SiteHeader } from '../components/landing/SiteHeader'
import { useI18n } from '../contexts/I18nContext'
import { useHomeScheduler } from '../hooks/animation'

export default function Home() {
  // 首页调度器（可见性 / Resize / RAF / Idle），小组件依赖它
  useHomeScheduler()
  useScrollVeil()

  const { t } = useI18n()
  const scriptVars = useScriptVars()
  const [generatorOpen, setGeneratorOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)

  const openGenerator = useCallback(() => {
    setGuideOpen(false)
    setGeneratorOpen(true)
  }, [])
  const openGuide = useCallback(() => setGuideOpen(true), [])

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
    <AnimatedView className="lp">
      <div style={scriptVars}>
        <SiteHeader />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <HeroSection onOpenGenerator={openGenerator} />
          <ShowcaseSection />
          <PlatformsSection />
          <DesignSection />
          <CapabilitiesSection />
          <DeploySection onOpenGenerator={openGenerator} onOpenGuide={openGuide} />
          <CommunitySection />
        </main>

        <LandingFooter />
      </div>

      {/* 安装部署器：由独立运行时加载官方 Tapp */}
      <ConfigGeneratorModal
        open={generatorOpen}
        onClose={() => setGeneratorOpen(false)}
      />

      {/* 完整安装部署教程 */}
      <DetailModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        title={t.site.deploy.guideTitle}
      >
        <DeploymentGuide
          content={t.site.deploy.guide}
          onOpenGenerator={openGenerator}
        />
      </DetailModal>
    </AnimatedView>
  )
}
