import type { SiteTranslations } from './types'
import { enDeploymentGuide } from '../deployment/en-US'

export const enSite: SiteTranslations = {
  slogan: 'A myriad of lights, in one place.',
  description:
    'Myriad is a self-hosted personal homepage. It gathers what you leave on other platforms into one site and gives the site a character of its own: she has a 2.5D face, talks with your visitors and does things for you.',
  copyright: '© {year} Myriad',

  nav: {
    label: 'Page sections',
    showcase: 'Product',
    platforms: 'Platforms',
    design: 'Design',
    deploy: 'Deploy',
    community: 'Community',
    menu: 'Open menu',
    closeMenu: 'Close menu',
    backToTop: 'Back to top',
    stars: '{count} stars on GitHub',
    skipToContent: 'Skip to content',
  },

  hero: {
    title: 'Let every side of you be seen.',
    lead: 'Myriad is a personal homepage on your own server. It gathers what you leave across platforms, and a character lives there too: she talks with your visitors and does things for you.',
    figureAlt: 'Arael, a girl with short pink-to-violet hair in a sailor collar',
    // 她身后那面小组件墙的演示内容，均为虚构
    widgets: {
      greeting: 'Good morning',
      date: 'Friday, October 23',
      weather: 'Sunny',
      city: 'Yokohama',
      animeFirst: 'Harbor of Falling Stars',
      animeSecond: 'Lamplight Street',
      repo: 'A lantern theme for static sites',
      recent: 'Recent Activity',
      played: 'Play Time +2 hr 0 min',
      added: 'Added Paper Planes in Summer',
      friend: 'Asteroid Reading Room',
      friendNote: 'Books and essays',
      devLevel: 'Active Developer',
      commits: 'Commits',
      repos: 'Repos',
    },
    primaryCta: 'Start deploying',
    secondaryCta: 'View on GitHub',
  },

  showcase: {
    kicker: 'Product tour',
    title: 'One site for your whole digital life',
    lead: 'The homepage, her, the reports, the library, small apps and the blog all live in the same Myriad. Everything below is the real frontend.',
    note: 'Rendered offscreen from the repository’s frontend talking to a local instance. The owner, works and numbers are synthetic samples; replies and generation steps are scripted stand-ins.',
    tabsLabel: 'Product features',
    pause: 'Pause animation',
    play: 'Play animation',
    items: {
      home: {
        title: 'Homepage',
        summary: 'Lay out your widgets and see your trail at a glance.',
        points: [
          'A standard 16×4 or free 16×8 grid; the free layout also takes stickers',
          'Report cards, music, weather, friend links, recent activity and her widget live here',
          'Installed Tapps can add widgets of their own',
        ],
        alt: 'The Myriad homepage: under the big title, the owner card and a row of widgets — greeting, social icons, report cards, her portrait, friend links, weather, music and recent activity.',
      },
      chat: {
        title: 'Talk to her',
        summary: 'One persona for the whole site, the same person to everyone.',
        points: [
          'The owner sets her name, personality and portrait; with no name given, she is Arael',
          'Long-press empty space to open the panel; Tab switches between Chat and Help',
          'Without voice, her mouth follows the reply text, with Chinese, Japanese and English each read by their own sounds',
        ],
        alt: 'On the homepage, a long press on empty space opens the Agent panel; it switches to Chat and a question is typed. Her reply appears word by word while her face above the panel moves its mouth along with it.',
      },
      face: {
        title: '2.5D face',
        summary: 'A layered portrait that moves live in your browser.',
        points: [
          'Played in the browser with Anime2.5DRig — the server does no GPU inference',
          'Generate or upload the main portrait; layers come from a PSD or a layer-splitting service',
          'Blinks, mouth shapes, head and body sway and expressions — in conversation she picks her own',
        ],
        alt: 'The Motion tab of her character settings: her upper body on the left, expression buttons on the right. Expressions are clicked in turn and her face follows; some expressions draw symbols.',
      },
      report: {
        title: 'Platform reports',
        summary: 'One portrait per platform, played in three acts.',
        points: [
          'Portrait, taste and highlight: click a report card on the homepage and it plays act by act',
          'Reports are written by a model from the platform data',
          'The owner regenerates them, sets how long they stay valid and picks the style',
        ],
        alt: 'Play is clicked on the Steam report card on the homepage: a popup plays three acts — Portrait, Taste, Highlight — one line at a time, with the related game covers below.',
      },
      library: {
        title: 'Library',
        summary: 'Games, anime, film and TV, books and music in one place.',
        points: [
          'Synced from connected platforms and filtered by type; the sources for each type are configurable',
          'A list or an infinite canvas: drag, pan with the arrow keys, zoom with the wheel',
          'Low-end devices fall back to the list',
        ],
        alt: 'The library as an infinite canvas: the canvas is dragged and zoomed out, then the categories on the left switch to games, videos and all.',
      },
      tapp: {
        title: 'Tapp apps',
        summary: 'Describe an app in a sentence; it runs in a sandbox.',
        points: [
          'A page, a homepage widget, or both',
          'Permissions are approved at install; host secrets and app credentials never enter the sandbox, not even in error messages',
          'Preview it in the Playground, then install it or export a .tapp — or install from the Tapp store',
        ],
        alt: 'The Tapp Playground: “Make a pomodoro timer” is typed and the generation steps appear one by one; a pomodoro timer then shows in the preview with its code on the right, and Start counts down from 25:00.',
      },
      blog: {
        title: 'Blog',
        summary: 'Write in the studio, publish a static blog.',
        points: [
          'Published notes become a static blog built with a Hugo theme at /blog',
          'The pages run no scripts; comments and link requests are same-origin embeds',
          'Read RSS, Notion and RSSHub subscriptions in the built-in Subscriptions app',
        ],
        alt: 'On the blog, the studio editor is opened, a title and a paragraph are written and Publish is clicked; back on the blog index the new post is at the top, and clicking it opens the post.',
      },
    },
  },

  platforms: {
    kicker: 'Platforms',
    title: 'Your life on 11 platforms, on one homepage',
    lead: 'Connect the accounts you use. The games you play, the anime you follow, the songs you like and the code you write are synced to your site, on a schedule if you want.',
    groups: {
      played: 'Played',
      watched: 'Watched and heard',
      present: 'Where you hang out',
    },
    items: {
      github: { name: 'GitHub', data: 'Repos, stars, contributions' },
      steam: { name: 'Steam', data: 'Library, wishlist, play stats' },
      youtube: { name: 'YouTube', data: 'Public channel stats, recent uploads' },
      discord: { name: 'Discord', data: 'Profile, servers, linked accounts' },
      myanimelist: { name: 'MyAnimeList', data: 'Anime and manga lists and scores' },
      playstation: { name: 'PlayStation', data: 'Trophies, trophy level, recent games' },
      bilibili: { name: 'Bilibili', data: 'Favorites, anime, viewing history' },
      netease: { name: 'NetEase Cloud Music', data: 'Liked songs and taste' },
      bangumi: { name: 'Bangumi', data: 'Collections, ratings, watching status' },
      x: { name: 'X', data: 'Profile and posts' },
      xbox: { name: 'Xbox', data: 'Achievements, Gamerscore, recent games' },
    },
  },

  design: {
    kicker: 'Design',
    title: 'Your wallpaper sets the colors. You pick the material.',
    lead: 'The main color is taken from the wallpaper, and titles, buttons and cards follow it. Cards can be glass, liquid, solid, airy or outline — pick one and the whole page changes with it.',
    surfaceLabel: 'Card material',
    surfaceHint: 'Only for this visit',
    liquidNote: 'Liquid glass is heavy on the GPU',
    paletteLabel: 'Colors from the current wallpaper',
    palette: {
      primary: 'Primary',
      secondary: 'Secondary',
      accent: 'Accent',
      light: 'Light',
      dark: 'Dark',
    },
    points: [
      'Light and dark themes, or follow the system',
      'Animations scale to the device automatically, so modest hardware stays smooth',
      'Change the wallpaper, the title font and the title color yourself',
    ],
    previewLabel: 'Material preview',
  },

  capabilities: {
    kicker: 'And more',
    title: 'A site that does more than show',
    lead: 'Ownership, connections, permissions and upkeep are taken care of too.',
    items: {
      selfHosted: {
        title: 'Your data, on your server',
        body: 'The site and its data live on your own server, public or private as you choose. When she chats or writes a report, the content involved is sent to the model provider you configure.',
      },
      work: {
        title: 'Let her help',
        body: 'In Help mode she plans, confirms and carries out work within the permissions you grant, with memory, skills, scheduled jobs and MCP.',
      },
      groups: {
        title: 'Groups and DMs',
        body: 'She is in QQ, Telegram and Discord groups too and answers when mentioned; paired DM bots go through the same pipeline as Help.',
      },
      federation: {
        title: 'Federation',
        body: 'ActivityPub and MFP: follow other sites, with channels and rings.',
      },
      visibility: {
        title: 'You decide who sees what',
        body: 'Library, Phantasi, Tapp and Agent can each be open to everyone, signed-in users or admins; search indexing and AI citations are set separately.',
      },
      accounts: {
        title: 'Accounts and sign-in',
        body: 'Local accounts, built-in GitHub sign-in and any OIDC provider such as Authentik, Keycloak or Google.',
      },
      languages: {
        title: 'Seven UI languages',
        body: '简体中文, 繁體中文, English, 日本語, 한국어, Français, Deutsch.',
      },
      updates: {
        title: 'One-step updates and rollback',
        body: 'Done in /config → About → Update management; with the bundled database, pgdata is snapshotted first.',
      },
      lowMemory: {
        title: 'Runs on small hosts',
        body: 'A memory-saver profile for hosts with about 1 GiB, on linux/amd64 and linux/arm64.',
      },
    },
  },

  deploy: {
    kicker: 'Deploy',
    title: 'Deploy your own Myriad',
    lead: 'Generate your configuration with the Installation Generator, then deploy it on your Docker host or hosting panel. The guide covers first installs, upgrades and routine upkeep.',
    steps: [
      {
        title: 'Prepare a host',
        body: 'A Docker host on linux/amd64 or linux/arm64. For a public site, point your domain at it and prepare HTTPS first.',
      },
      {
        title: 'Generate the configuration',
        body: 'Pick your platform, domain, database and resource profile in the generator to get docker-compose.yml, .env and DEPLOY.md.',
      },
      {
        title: 'Start it and claim it',
        body: 'Prepare the directories and start as DEPLOY.md describes, open your site and create the owner account with the setup passphrase.',
      },
    ],
    openGenerator: 'Open the Installation Generator',
    openGuide: 'Read the full guide',
    guideTitle: 'Guide',
    releases: 'Releases',
    panelsLabel: 'Platforms the generator supports',
    panels: [
      'Docker / CLI',
      '1Panel',
      'BaoTa',
      'aaPanel',
      'Portainer',
      'Dockge',
      'Coolify',
      'Dokploy',
      'Nginx Proxy Manager',
      'Caddy',
    ],
    cliTitle: 'Command-line install',
    cliCaption: 'Prefer not to use the generator? Start from the official repository template:',
    cliComment: '# Edit .env: passwords, JWT_SECRET and your site address',
    copy: 'Copy commands',
    copied: 'Copied',
    copyFailed: 'Copy failed — please select the text instead',
    verified: 'Guide checked against {version} · {date}',
    guide: enDeploymentGuide,
  },

  community: {
    kicker: 'Community',
    title: 'Open source, built together',
    lead: 'Myriad is open source under AGPL-3.0. Open an issue, send a pull request, or just come and share your ideas.',
    github: { action: 'Star it' },
    contributors: { title: 'The people building Myriad', join: 'You, next' },
    discord: { title: 'Discord', desc: 'Ask, chat, and show off your site' },
    x: { title: 'X', desc: 'Follow what the project is up to' },
    telegram: { title: 'Telegram', desc: 'The official group, open to everyone' },
    qq: { title: 'QQ group', desc: 'Chinese group. Click to copy', action: 'Copy group number', copied: 'Copied' },
    resourcesLabel: 'Docs and resources',
    docs: 'Docs',
    quickstart: 'Quick start',
    tappStore: 'Tapp store',
    issues: 'Report an issue',
  },

  footer: {
    releases: 'Releases',
    generatorSource: 'Generator source',
    license: 'AGPL-3.0 license',
  },

  configGenerator: {
    title: 'Generator',
    loading: 'Loading the latest generator from the official store…',
    loadError: 'Unable to load the official generator. Check your connection to GitHub and retry, or read the official instructions.',
    retry: 'Reload',
    source: 'Official source and instructions',
    loadedVersion: 'Official generator {version} · {revision}',
  },
}
