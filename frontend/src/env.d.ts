/// <reference path="../.astro/types.d.ts" />

interface Window {
  /** 加载画面，见 components/PageLoader.astro */
  pageLoader?: { markAppReady: () => void }
}
