import type { SiteTranslations } from './types'
import { jaDeploymentGuide } from '../deployment/ja-JP'

export const jaSite: SiteTranslations = {
  slogan: '無数の光を、ひとつの場所に。',
  description:
    'Myriad はセルフホストの個人ホームページです。いろいろなプラットフォームに残したものをひとつのサイトに集め、サイトにひとりのキャラクターを置きます。彼女は 2.5D の姿を持ち、訪れた人と話し、あなたの代わりに仕事もします。',
  copyright: '© {year} Myriad',

  nav: {
    label: 'ページ内ナビゲーション',
    showcase: '製品',
    platforms: 'プラットフォーム',
    design: 'デザイン',
    deploy: 'デプロイ',
    community: 'コミュニティ',
    menu: 'メニューを開く',
    closeMenu: 'メニューを閉じる',
    backToTop: 'ページの先頭へ',
    stars: 'GitHub で {count} スター',
    skipToContent: '本文へスキップ',
  },

  hero: {
    title: 'あなたという物語を、ひとつに',
    lead: 'Myriad は、自分のサーバーに置く個人ホームページです。いろいろなプラットフォームの足あとを集め、そこにはひとりのキャラクターも住んでいます。訪れた人と話し、あなたの代わりに仕事もします。',
    figureAlt: 'Arael：ピンクから紫へ移ろうショートヘアで、セーラー襟の少女',
    // 她身后那面小组件墙的演示内容，均为虚构
    widgets: {
      greeting: 'おはようございます',
      date: '10月23日金曜日',
      weather: '晴れ',
      city: '横浜',
      animeFirst: '星降る港',
      animeSecond: '夜灯の街',
      repo: '静的サイト向けの提灯テーマ',
      recent: '最近のアクティビティ',
      played: 'プレイ時間 +2 時間 0 分',
      added: '紙飛行機と夏 を追加',
      friend: '小惑星書房',
      friendNote: '読書と随筆',
      devLevel: 'アクティブ開発者',
      commits: 'コミット',
      repos: 'リポジトリ',
    },
    primaryCta: 'デプロイを始める',
    secondaryCta: 'GitHub で見る',
  },

  showcase: {
    kicker: '製品ツアー',
    title: 'デジタルライフを、ひとつのサイトに',
    lead: 'ホームページ、彼女、レポート、ライブラリ、小さなアプリ、ブログ。どれも同じ Myriad の中にあります。以下の画面はすべて実際のフロントエンドです。',
    note: 'リポジトリのフロントエンドをローカルインスタンスにつないでオフスクリーン描画しています。オーナー、作品、数字は合成サンプルで、返事や生成の過程はあらかじめ書いた代役です。',
    tabsLabel: '製品の機能',
    pause: 'アニメーションを一時停止',
    play: 'アニメーションを再生',
    items: {
      home: {
        title: 'ホームページ',
        summary: 'ウィジェットを自由に並べて、足あとをひと目で。',
        points: [
          '標準 16×4 か自由 16×8 のグリッド。自由レイアウトにはステッカーも貼れます',
          'レポートカード、音楽、天気、相互リンク、最近のアクティビティ、彼女のウィジェットが並びます',
          '入れた Tapp もウィジェットを置けます',
        ],
        alt: 'Myriad のホームページ：大きなタイトルの下にオーナーカードとウィジェットの列。あいさつ、ソーシャルアイコン、レポートカード、彼女の立ち絵、相互リンク、天気、音楽、最近のアクティビティ。',
      },
      chat: {
        title: '彼女と話す',
        summary: 'サイトにひとつのペルソナ。誰と話しても同じひとり。',
        points: [
          '名前、性格、立ち絵はオーナーが決めます。名前が未設定なら Arael です',
          'ページの空いたところを長押しするとパネルが開き、Tab で「会話」と「仕事」を切り替え',
          '音声がオフのときは返事の文字から口の形を割り出し、中国語・日本語・英語をそれぞれの発音で読みます',
        ],
        alt: 'ホームページの空いたところを長押しして Agent パネルを開き、「会話」に切り替えて一言入力する。返事が少しずつ現れ、パネルの上の彼女の顔が返事に合わせて口を動かす。',
      },
      face: {
        title: '2.5D の姿',
        summary: 'レイヤー分けした立ち絵が、ブラウザの中で動きます。',
        points: [
          'Anime2.5DRig でブラウザが再生。サーバーで GPU 推論はしません',
          'メインの立ち絵は生成もアップロードも可能。レイヤーは PSD から、または分割サービスで自動に',
          'まばたき、口の形、頭と体の揺れ、表情。会話中は彼女が自分で選びます',
        ],
        alt: 'キャラクター設定の「動作調整」：左に彼女の上半身、右に表情ボタン。ボタンを順に押すと表情が変わり、表情によっては記号が描かれる。',
      },
      report: {
        title: 'プラットフォームレポート',
        summary: 'プラットフォームごとの横顔を、三幕で。',
        points: [
          '横顔・好み・ハイライトの三幕。ホームのレポートカードを押すとポップアップで一幕ずつ再生',
          'レポートはプラットフォームのデータからモデルが書きます',
          'オーナーは同じ場所で再生成、有効期限、スタイルを設定できます',
        ],
        alt: 'ホームページの Steam レポートカードで再生を押すと、ポップアップで「横顔」「好み」「ハイライト」の三幕が一文ずつ流れ、下に関連するゲームのカバーが並ぶ。',
      },
      library: {
        title: 'ライブラリ',
        summary: 'ゲーム、アニメ、映像、本、音楽をひとところに。',
        points: [
          'つないだプラットフォームから同期し、種類で絞り込み。種類ごとの取得元も設定できます',
          'リストか無限キャンバス。ドラッグ、矢印キーで移動、ホイールで拡大縮小',
          '性能の低い端末ではリストに戻ります',
        ],
        alt: 'ライブラリの無限キャンバス：キャンバスをドラッグして縮小し、左のカテゴリでゲーム、動画、すべてに切り替える。',
      },
      tapp: {
        title: 'Tapp アプリ',
        summary: '一文で小さなアプリを生成し、サンドボックスで動かします。',
        points: [
          'ページ、ホームのウィジェット、またはその両方',
          'インストール時に権限を承認。ホストの秘密情報とアプリの認証情報はサンドボックスに入らず、エラーにも出ません',
          'プレイグラウンドでプレビューしてインストール、または .tapp に書き出し。Tapp ストアからも入れられます',
        ],
        alt: 'Tapp プレイグラウンド：「ポモドーロタイマーを作って」と入力すると生成の手順が順に表示され、左のプレビューにタイマー、右にコードが現れる。開始を押すと 25:00 からカウントダウンが進む。',
      },
      blog: {
        title: 'ブログ',
        summary: 'スタジオで書いて、静的ブログとして公開。',
        points: [
          '公開すると Hugo テーマで静的ブログになり、/blog に置かれます',
          'ページではスクリプトを動かさず、コメントと相互リンク申請は同一オリジンの埋め込みページです',
          'RSS、Notion、RSSHub の購読は内蔵の「購読」アプリで読めます',
        ],
        alt: 'ブログでスタジオのエディタを開き、タイトルと本文を書いて公開を押す。ブログのトップに戻ると新しい記事がいちばん上にあり、押すと記事ページが開く。',
      },
    },
  },

  platforms: {
    kicker: 'プラットフォーム',
    title: '11 のプラットフォームの足あとを、ひとつのホームページに',
    lead: 'いつものアカウントをつなぐと、遊んだゲーム、追っているアニメ、好きな曲、書いたコードが自分のサイトに同期されます。定期更新にもできます。',
    groups: {
      played: '遊んだもの',
      watched: '観たもの、聴いたもの',
      present: 'いつもの居場所',
    },
    items: {
      github: { name: 'GitHub', data: 'リポジトリ、Star、コントリビューション' },
      steam: { name: 'Steam', data: 'ライブラリ、ウィッシュリスト、プレイ統計' },
      youtube: { name: 'YouTube', data: '公開チャンネル、最近の投稿' },
      discord: { name: 'Discord', data: 'プロフィール、サーバー、連携アカウント' },
      myanimelist: { name: 'MyAnimeList', data: 'アニメ・マンガのリストと点数' },
      playstation: { name: 'PlayStation', data: 'トロフィー、レベル、最近のゲーム' },
      bilibili: { name: 'Bilibili', data: 'お気に入り、アニメ、視聴履歴' },
      netease: { name: '網易雲音楽', data: '好きな曲と傾向' },
      bangumi: { name: 'Bangumi', data: 'コレクション、評価、視聴状態' },
      x: { name: 'X', data: 'プロフィールと投稿' },
      xbox: { name: 'Xbox', data: '実績、Gamerscore、最近のゲーム' },
    },
  },

  design: {
    kicker: 'デザイン',
    title: '色は壁紙から、質感はお好みで',
    lead: 'メインカラーは壁紙から抽出され、タイトル、ボタン、カードがそれに連動します。カードの質感はガラス、リキッド、ソリッド、ライト、アウトラインから選べます。押してみてください。ページ全体が変わります。',
    surfaceLabel: 'カードの質感',
    surfaceHint: 'この閲覧中だけ有効です',
    liquidNote: 'リキッドガラスは GPU の負荷が高めです',
    paletteLabel: '現在の壁紙から抽出した色',
    palette: {
      primary: 'メイン',
      secondary: 'サブ',
      accent: 'アクセント',
      light: 'ライト',
      dark: 'ダーク',
    },
    points: [
      'ライトとダークの 2 テーマ。システムに合わせることもできます',
      'アニメーションは端末の性能に合わせて自動で段階調整',
      '壁紙、タイトルのフォントと色も自分で変えられます',
    ],
    previewLabel: '質感のプレビュー',
  },

  capabilities: {
    kicker: 'ほかにも',
    title: '見せるだけでは終わらないサイト',
    lead: 'データの持ち主、外とのつながり、権限、運用まで考えてあります。',
    items: {
      selfHosted: {
        title: 'データは自分のサーバーに',
        body: 'サイトもデータも自分のサーバーに置き、公開か非公開かも自分で決められます。会話やレポート作成のときは、関係する内容が設定したモデルのプロバイダに送られます。',
      },
      work: {
        title: '彼女に仕事を任せる',
        body: '「仕事」モードでは、付与された権限の範囲で計画し、確認して、実行します。メモリ、スキル、定期タスク、MCP に対応。',
      },
      groups: {
        title: 'グループと DM',
        body: 'QQ、Telegram、Discord のグループにもいて、メンションされると返事をします。ペアリングした DM ボットは「仕事」と同じ流れを通ります。',
      },
      federation: {
        title: '連合',
        body: 'ActivityPub と MFP に対応。ほかのサイトをフォローでき、チャンネルとリングも使えます。',
      },
      visibility: {
        title: '誰に見せるかは自分で',
        body: 'ライブラリ、Phantasi、Tapp、Agent はそれぞれ全員・ログイン済み・管理者に公開範囲を設定できます。検索エンジンと AI 引用も個別に設定できます。',
      },
      accounts: {
        title: 'アカウントとログイン',
        body: 'ローカルアカウント、組み込みの GitHub ログイン、Authentik や Keycloak、Google など任意の OIDC に対応。',
      },
      languages: {
        title: '7 つの UI 言語',
        body: '简体中文、繁體中文、English、日本語、한국어、Français、Deutsch。',
      },
      updates: {
        title: 'ワンステップの更新とロールバック',
        body: '/config → 情報 → 更新管理で完了。同梱のデータベースなら、先に pgdata のスナップショットを取ります。',
      },
      lowMemory: {
        title: '小さなホストでも動く',
        body: '約 1 GiB のホスト向けにメモリ節約プロファイルを用意。linux/amd64 と linux/arm64 に対応。',
      },
    },
  },

  deploy: {
    kicker: 'デプロイ',
    title: '自分だけの Myriad をデプロイ',
    lead: 'インストールジェネレーターで設定を生成し、Docker ホストや管理パネルにデプロイするのがおすすめです。初回インストール、既存サイトの更新、日常の運用はガイドにまとめています。',
    steps: [
      {
        title: 'ホストを用意',
        body: 'linux/amd64 または linux/arm64 で Docker が動くホスト。公開サイトなら、先にドメインを向けて HTTPS を準備します。',
      },
      {
        title: '設定を生成',
        body: 'ジェネレーターでデプロイ先、ドメイン、データベース、リソースを選ぶと、docker-compose.yml、.env、DEPLOY.md が生成されます。',
      },
      {
        title: '起動してサイトを登録',
        body: 'DEPLOY.md のとおりにディレクトリを準備して起動し、サイトを開いてインストール用の合言葉でオーナーアカウントを作ります。',
      },
    ],
    openGenerator: 'インストールジェネレーターを開く',
    openGuide: 'ガイドをすべて読む',
    guideTitle: 'ガイド',
    releases: 'リリース一覧',
    panelsLabel: 'ジェネレーターが対応するデプロイ先',
    panels: [
      'Docker / CLI',
      '1Panel',
      '宝塔',
      'aaPanel',
      'Portainer',
      'Dockge',
      'Coolify',
      'Dokploy',
      'Nginx Proxy Manager',
      'Caddy',
    ],
    cliTitle: 'コマンドラインでインストール',
    cliCaption: 'ジェネレーターを使わない場合は、公式リポジトリのテンプレートから始められます：',
    cliComment: '# .env を編集：パスワード、JWT_SECRET、サイトのアドレス',
    copy: 'コマンドをコピー',
    copied: 'コピーしました',
    copyFailed: 'コピーできませんでした。テキストを選択してください',
    verified: 'ガイド確認バージョン {version} · {date}',
    guide: jaDeploymentGuide,
  },

  community: {
    kicker: 'コミュニティ',
    title: 'オープンソースで、みんなとつくる',
    lead: 'Myriad は AGPL-3.0 で公開しています。Issue や PR はもちろん、アイデアを話しに来るだけでも歓迎です。',
    github: { action: 'Star する' },
    contributors: { title: 'Myriad をつくっている人たち', join: '次はあなた' },
    discord: { title: 'Discord', desc: '質問や雑談、サイト紹介に' },
    x: { title: 'X', desc: 'プロジェクトの動きを追う' },
    telegram: { title: 'Telegram', desc: '公式グループ。気軽にどうぞ' },
    qq: { title: 'QQ グループ', desc: '中国語。押すとコピー', action: 'グループ番号をコピー', copied: 'コピー済み' },
    resourcesLabel: 'ドキュメントとリソース',
    docs: 'ドキュメント',
    quickstart: 'クイックスタート',
    tappStore: 'Tapp ストア',
    issues: '問題を報告',
  },

  footer: {
    releases: 'リリース一覧',
    generatorSource: 'ジェネレーターのソース',
    license: 'AGPL-3.0 ライセンス',
  },

  configGenerator: {
    title: 'ジェネレーター',
    loading: '公式ストアから最新ジェネレーターを読み込み中…',
    loadError: '公式ジェネレーターを読み込めませんでした。GitHub への接続を確認して再試行するか、公式の説明をご覧ください。',
    retry: '再読み込み',
    source: '公式ソースと説明',
    loadedVersion: '公式ジェネレーター {version} · {revision}',
  },
}
