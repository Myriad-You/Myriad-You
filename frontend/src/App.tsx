/**
 * 应用入口：静态单页官网，没有路由，也没有后端
 */

import { useEffect } from 'react'
import CustomScrollbar from './components/CustomScrollbar'
import { LiquidLens } from './components/LiquidLens'
import { ToastContainer } from './components/Toast'
import { getSiteMeta } from './content/site'
import { I18nProvider, useI18n } from './contexts/I18nContext'
import Home from './views/Home'
import './styles/theme.css'
import './styles/base.css'
import './styles/performance.css'
// 落地页样式放在最后：与 theme.css 同优先级的规则需要排在它之后
import './components/landing/landing.css'

function SiteMetadata() {
  const { t } = useI18n()
  useEffect(() => {
    const metadata = getSiteMeta(t)
    document.title = metadata.title
    document.getElementById('meta-description')?.setAttribute('content', metadata.description)
  }, [t])
  return null
}

export default function App() {
  // 等两帧，基础布局画出来之后再让加载画面退场
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => window.pageLoader?.markAppReady())
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <I18nProvider>
      <SiteMetadata />
      <CustomScrollbar />
      <LiquidLens />
      {/* 背景：一层带主色的浅底，样式见 theme.css */}
      <div id="bg-container" className="fixed inset-0 -z-10" aria-hidden="true" />
      <ToastContainer />
      <div className="relative z-10">
        <Home />
      </div>
    </I18nProvider>
  )
}
