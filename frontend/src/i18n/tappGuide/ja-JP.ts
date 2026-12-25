import type { GuideContent } from '../../content/guide'
import { tappCommands as commands, tappLinks as links, tappApiExample, tappExample } from '../../content/tappGuide'

const files = tappExample({
  name: '水分メモ',
  description: '今日飲んだ水の杯数を記録します',
  author: 'あなたの名前',
  today: '今日飲んだ水',
  unit: '杯',
  add: 'もう一杯',
  sharedComment: 'ページとウィジェットの両方で使う関数',
})

export const jaTappGuide: GuideContent = {
  contentsLabel: '目次',
  resourcesLabel: '公式ドキュメント',
  sections: [
    {
      id: 'start',
      title: 'Tapp とは',
      paragraphs: [
        'Tapp は Myriad に入れて使う小さなアプリで、HTML、CSS、JavaScript で作ります。このガイドでは「水分メモ」を一から作り、自分の Myriad にインストールします。',
      ],
      list: [
        'ページ：単独で開く画面です。機能の多いアプリに向いています。',
        'ウィジェット：ホームに置くカードで、結果がひと目でわかります。どちらか一方だけでも、両方でも作れます。',
        'Node.js 20 以降、コードエディター、自分が管理者の Myriad を用意してください。',
      ],
      commands: [{ label: 'Node.js のバージョンを確認', code: commands.node }],
      note: 'コードを書かずに AI に任せることもできます。管理者がパソコンで Myriad の Tapp ページを開き、「プレイグラウンド」を選んで、作りたいものをひとことで伝えます。できたものはそのままインストールでき、エクスポートして続きを編集することもできます。先にシステム設定で Pro AI モデルを設定しておいてください。',
    },
    {
      id: 'create',
      title: 'プロジェクトを作る',
      paragraphs: ['公式のコマンドラインツールをインストールし、ページとウィジェットの両方が入ったプロジェクトを作ります。片方だけでよければ、`both` を `page` か `widget` に変えてください。'],
      commands: [{ label: 'ツールを入れてプロジェクトを作成', code: commands.create }],
      list: [
        '`manifest.json`：アプリの名前、バージョン、権限。',
        '`core.js`：ページとウィジェットで共有するコード。',
        '`page.html` と `page/index.js`：ページの構造とコード。',
        '`templates/` と `widget/index.js`：ウィジェットの構造とコード。',
        '`styles.css`：両方で使うスタイル。',
        '`types/` と `jsconfig.json`：エディターで `Tapp` の入力補完を使うためのもの。パッケージには入りません。',
      ],
      links: [{ label: 'コマンドラインツールの説明', href: links.cli }],
    },
    {
      id: 'manifest',
      title: 'アプリの情報と権限を書く',
      paragraphs: ['`manifest.json` を次の内容に置き換え、`id` と作者を自分のものに変えます。'],
      commands: [{ label: 'manifest.json', code: files['manifest.json'] }],
      list: [
        '`id` はアプリを見分けるための名前で、`com.自分の名前.アプリ名` の形で書きます。更新のときに同じアプリかどうかをこれで判断するため、後から変えないでください。',
        '`permissions` には使う権限を書きます。この例はデータの読み書きとウィジェットを使うので、この 3 つです。',
        '`category` は `ai`、`data`、`developer`、`game`、`media`、`productivity`、`social`、`utility` から 1 つ選びます。',
      ],
      note: 'データの保存、外部サービスの呼び出し、AI の利用などの権限を一般ユーザーに許可するかどうかは、サイトのオーナーが決めます。管理者として試すときは影響ありません。',
      links: [{ label: 'すべての項目と権限', href: links.manifest }],
    },
    {
      id: 'page',
      title: 'ページを作る',
      paragraphs: [
        '今日飲んだ杯数を表示し、ボタンを押すと 1 杯増えるページです。読み込みと保存はウィジェットでも使うので、`core.js` に書きます。',
        '`Tapp.lifecycle.onReady` の中のコードは、ページの準備ができてから動きます。ボタンの処理もここで登録します。',
      ],
      commands: [
        { label: 'core.js', code: files['core.js'] },
        { label: 'page.html', code: files['page.html'] },
        { label: 'page/index.js', code: files['page/index.js'] },
      ],
      note: 'Tapp は隔離された環境で動くため、`fetch`、`localStorage`、`alert` は普段どおりには使えません。代わりに `Tapp` の機能を使います。',
    },
    {
      id: 'widget',
      title: 'ウィジェットを作る',
      paragraphs: ['ウィジェットは先にテンプレートを表示し、`render` でデータを入れます。`templates/` の 2 つのファイルは 2 種類のサイズ用で、ここでは同じ内容にします。'],
      commands: [
        { label: 'templates/starter-2x2.html と templates/starter-4x2.html', code: files['templates/starter-2x2.html'] },
        { label: 'widget/index.js', code: files['widget/index.js'] },
      ],
      list: [
        '`Tapp.widgets` の後ろの名前は、`manifest.json` に書いたウィジェットの `id` と同じにします。',
        'ページで 1 杯増やすと、ホームのウィジェットも自動で更新されます。',
        '読み込み中の表示は Myriad が出すので、自分で作る必要はありません。',
      ],
      links: [{ label: 'ウィジェット開発ガイド', href: links.widget }],
    },
    {
      id: 'design',
      title: '見た目を整える',
      paragraphs: ['テーマカラーと、ライト・ダークの配色は Myriad から渡されます。次の変数を使えば、壁紙やテーマを変えたときに自動で切り替わります。'],
      commands: [{ label: 'styles.css', code: files['styles.css'] }],
      list: [
        'アクセントは `--tapp-primary`、文字は `--text-primary`、背景は `--bg-primary` を使い、色を固定しないでください。',
        'ダークモードのグレーは、青みのないものを使います。',
        'Tailwind のクラス名も使えますが、`sm:` や `md:` など画面幅で切り替える書き方には対応していません。CSS のメディアクエリを使ってください。',
        '狭い画面と広い画面、ライトとダークで確認し、ボタンをキーボードでも操作できるようにします。',
      ],
      links: [{ label: 'デザインガイド', href: links.design }, { label: 'スタイルの書き方', href: links.styling }],
    },
    {
      id: 'api',
      title: 'よく使う機能',
      paragraphs: ['データの保存以外にも、次の機能が使えます。先頭がコードでの書き方で、権限が必要なものは後ろに示しています。'],
      list: [
        '`Tapp.storage`：データをユーザーごとに分けて保存します。`storage:read` と `storage:write` が必要です。',
        '`Tapp.shared`：オーナーが書き込み、全員が読めるデータです。訪問者に見せる内容に向いています。権限は上と同じです。',
        '`Tapp.ui.showNotification`：通知を表示します。`ui:notification` が必要です。',
        '`Tapp.platform`：Myriad に接続したプラットフォームのデータを読み込みます。`platform:read` が必要です。',
        '`Tapp.persona.get`：キャラクターの名前、気分、立ち絵を読み込みます。権限は不要です。',
        '`Tapp.assets`：`assets/` に置いた画像や音声などを読み込みます。先に `manifest.json` の `assets` に書いておきます。',
        '`Tapp.i18n.t`：`i18n/` フォルダーから、現在の言語の文を取り出します。',
        '`Tapp.api`：外部サービスを呼び出します。次のように `manifest.json` に書いてから、名前で呼び出します。',
      ],
      commands: [
        { label: 'manifest.json に書く', code: tappApiExample.manifest },
        { label: 'コードから呼び出す', code: tappApiExample.call },
      ],
      links: [{ label: 'API リファレンス', href: links.api }, { label: '3D とミニゲーム', href: links.graphics }],
    },
    {
      id: 'install',
      title: 'チェック、パッケージ化、インストール',
      paragraphs: ['プロジェクトのフォルダーで次の 2 つのコマンドを実行します。足りないファイルや権限があれば `check` が教えてくれます。すべて通ったらパッケージにします。'],
      commands: [{ label: 'チェックしてパッケージ化', code: commands.pack }],
      list: [
        'パッケージは `dist/` フォルダーにできます。ファイル名はアプリの `id` に `.tapp` を付けたものです。',
        '管理者として Myriad の Tapp ページを開き、「インストール」を選んでパッケージをドロップします。',
        '起動してページを開き、何杯か増やしてみます。続けてウィジェットをホームに置き、数字が合っているか確かめます。',
        '更新するときは `version` を上げてパッケージを作り直し、もう一度インストールして「上書きインストール」を選びます。',
      ],
    },
    {
      id: 'publish',
      title: 'ストアに提出する',
      paragraphs: ['ほかの人にも使ってもらうには、公式の Tapp ストアのリポジトリに提出します。マージされると、ストアの一覧は自動で更新されます。'],
      list: [
        'GitHub で tapp-store リポジトリをフォークし、`main` からブランチを作ります。',
        '`apps/` にアプリの `id` と同じ名前のフォルダーを作り、プロジェクトのファイルを入れます。`types/`、`jsconfig.json`、`dist/` は不要です。',
        'ストアに詳しい説明とプレビューを表示したい場合は、`catalog.json` を追加します。',
        'リポジトリの一番上のフォルダーで次のチェックを実行し、すべて通ったら Pull Request を出します。コマンドの `id` は自分のものに変えてください。',
      ],
      commands: [{ label: '提出前のチェック', code: commands.submit }],
      note: '一度に提出するアプリは 1 つだけにし、一番上のフォルダーにある `index.json` は変更しないでください。公開済みのアプリを更新するときは `version` を上げます。連合、プラットフォーム、管理に関わる重要な権限を使う場合は、先にメンテナーの確認が必要です。',
      links: [{ label: '提出のルール', href: links.contribute }],
    },
    {
      id: 'troubleshoot',
      title: 'うまくいかないとき',
      list: [
        'ウィジェットに「表示するには Tapp を起動してください」と出る：アプリがまだ起動していません。起動してください。',
        'ボタンを押しても反応しない：HTML に `onclick` を書かず、`onReady` か `render` の中で `addEventListener` を使って登録します。',
        'データを読み込めない、保存できない：`manifest.json` に `storage:read` と `storage:write` があるか確認します。',
        'ネット上の画像が表示されない：できれば画像を `assets/` に入れます。外部の画像を使う場合は、`manifest.json` に `media:remote` 権限と `remoteMedia` のドメインを書き、インストール時に承認します。',
        'インストール時に新しい Myriad が必要と表示される：このサイトにまだない機能を使っています。先に Myriad を更新してください。',
        'そのほか：ブラウザーの開発者ツールを開き、コンソールのエラーを確認します。',
      ],
      links: [{ label: 'そのほかの問題と対処', href: links.troubleshooting }],
    },
  ],
  resources: [
    { label: 'クイックスタート', href: links.quickstart },
    { label: 'API リファレンス', href: links.api },
    { label: 'ウィジェット開発ガイド', href: links.widget },
    { label: 'デザインガイド', href: links.design },
    { label: 'Tapp ストアのリポジトリ', href: links.store },
  ],
}
