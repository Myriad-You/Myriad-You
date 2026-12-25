import type { GuideContent } from '../../content/guide'
import { tappCommands as commands, tappLinks as links, tappApiExample, tappExample } from '../../content/tappGuide'

const files = tappExample({
  name: 'Water Log',
  description: 'Counts the cups of water you drink today',
  author: 'Your name',
  today: 'Water today',
  unit: 'cups',
  add: 'Add a cup',
  sharedComment: 'Used by both the page and the widget',
})

export const enTappGuide: GuideContent = {
  contentsLabel: 'Contents',
  resourcesLabel: 'Official docs',
  sections: [
    {
      id: 'start',
      title: 'What a Tapp is',
      paragraphs: [
        'A Tapp is a small app that runs inside Myriad, written in HTML, CSS and JavaScript. In this guide you build a water log from scratch and install it on your own Myriad.',
      ],
      list: [
        'Page: a full screen of its own, for apps with more to do.',
        'Widget: a card on your home page that shows the result at a glance. A Tapp can have either one, or both.',
        'You need Node.js 20 or later, a code editor, and a Myriad where you are an administrator.',
      ],
      commands: [{ label: 'Check your Node.js version', code: commands.node }],
      note: 'Prefer not to write code? AI can build it for you. As an administrator on a computer, open the Tapp page in Myriad, choose Playground and describe your idea. You can install the result right away, or export it and keep editing. Set up a Pro AI model in the system settings first.',
    },
    {
      id: 'create',
      title: 'Create a project',
      paragraphs: ['Install the official command-line tool, then use it to create a project with both a page and a widget. If you only want one, replace `both` with `page` or `widget`.'],
      commands: [{ label: 'Install the tool and create a project', code: commands.create }],
      list: [
        '`manifest.json`: the app’s name, version and permissions.',
        '`core.js`: code shared by the page and the widget.',
        '`page.html` and `page/index.js`: the page’s markup and code.',
        '`templates/` and `widget/index.js`: the widget’s markup and code.',
        '`styles.css`: styles shared by both.',
        '`types/` and `jsconfig.json`: let your editor suggest `Tapp` functions. They are not packed.',
      ],
      links: [{ label: 'Command-line tool guide', href: links.cli }],
    },
    {
      id: 'manifest',
      title: 'Describe the app and its permissions',
      paragraphs: ['Replace `manifest.json` with the following, then change the `id` and author to your own.'],
      commands: [{ label: 'manifest.json', code: files['manifest.json'] }],
      list: [
        '`id` identifies your app. Write it like `com.yourname.appname`. Myriad uses it to recognise updates, so don’t change it later.',
        '`permissions` lists what the app uses. This one reads and saves data and has a widget, so it needs these three.',
        'For `category`, choose one of `ai`, `data`, `developer`, `game`, `media`, `productivity`, `social` or `utility`.',
      ],
      note: 'The site owner decides whether regular users can use permissions such as saving data, calling outside services or using AI. As an administrator, you can test without this limit.',
      links: [{ label: 'All fields and permissions', href: links.manifest }],
    },
    {
      id: 'page',
      title: 'Build the page',
      paragraphs: [
        'The page shows how many cups you had today, and a button adds one. Loading and saving go in `core.js`, because the widget needs them too.',
        'Code inside `Tapp.lifecycle.onReady` runs once the page is ready. That is also where the button is connected.',
      ],
      commands: [
        { label: 'core.js', code: files['core.js'] },
        { label: 'page.html', code: files['page.html'] },
        { label: 'page/index.js', code: files['page/index.js'] },
      ],
      note: 'A Tapp runs in isolation, so `fetch`, `localStorage` and `alert` don’t work as usual. Use what `Tapp` provides instead.',
    },
    {
      id: 'widget',
      title: 'Build the widget',
      paragraphs: ['A widget shows its template first, then `render` fills in the data. The two files in `templates/` are for two sizes. Here they have the same content.'],
      commands: [
        { label: 'templates/starter-2x2.html and templates/starter-4x2.html', code: files['templates/starter-2x2.html'] },
        { label: 'widget/index.js', code: files['widget/index.js'] },
      ],
      list: [
        'The name after `Tapp.widgets` must match the widget’s `id` in `manifest.json`.',
        'When you add a cup on the page, the widget on your home page refreshes by itself.',
        'Myriad shows a placeholder while the widget loads, so you don’t need your own.',
      ],
      links: [{ label: 'Widget guide', href: links.widget }],
    },
    {
      id: 'design',
      title: 'Make it look good',
      paragraphs: ['Myriad passes in its theme colour and its light and dark colours. Use these variables and your app follows along when the wallpaper or theme changes.'],
      commands: [{ label: 'styles.css', code: files['styles.css'] }],
      list: [
        'Use `--tapp-primary` for accents, `--text-primary` for text and `--bg-primary` for backgrounds instead of fixed colours.',
        'In dark mode, use neutral greys without a blue tint.',
        'Tailwind class names work too, except screen-width prefixes such as `sm:` and `md:`. Use CSS media queries for those.',
        'Check narrow and wide screens in light and dark, and make sure buttons work with a keyboard.',
      ],
      links: [{ label: 'Design guide', href: links.design }, { label: 'Styling reference', href: links.styling }],
    },
    {
      id: 'api',
      title: 'Useful features',
      paragraphs: ['A Tapp can do more than save data. Each item starts with the name you use in code, followed by any permission it needs.'],
      list: [
        '`Tapp.storage`: saves data separately for each user. Needs `storage:read` and `storage:write`.',
        '`Tapp.shared`: data the site owner writes and everyone can read, good for showing to visitors. Same permissions.',
        '`Tapp.ui.showNotification`: shows a notification. Needs `ui:notification`.',
        '`Tapp.platform`: reads data from the platforms connected to Myriad. Needs `platform:read`.',
        '`Tapp.persona.get`: reads the character’s name, mood and portrait. No permission needed.',
        '`Tapp.assets`: reads images, sounds and other files in `assets/`. List them under `assets` in `manifest.json` first.',
        '`Tapp.i18n.t`: gets text in the current language from the `i18n/` folder.',
        '`Tapp.api`: calls an outside service. Declare it in `manifest.json`, then call it by name, as shown below.',
      ],
      commands: [
        { label: 'Declare it in manifest.json', code: tappApiExample.manifest },
        { label: 'Call it in your code', code: tappApiExample.call },
      ],
      links: [{ label: 'Full API reference', href: links.api }, { label: '3D and small games', href: links.graphics }],
    },
    {
      id: 'install',
      title: 'Check, pack and install',
      paragraphs: ['Run these two commands in your project folder. `check` points out missing files and permissions. Pack once everything passes.'],
      commands: [{ label: 'Check and pack', code: commands.pack }],
      list: [
        'The package is in `dist/`, named after the app’s `id` and ending in `.tapp`.',
        'Sign in as an administrator, open the Tapp page in Myriad, choose Install and drop the package in.',
        'Start the app, open its page and add a few cups. Then put the widget on your home page and check the number.',
        'To update it, raise `version`, pack again, install the new package and confirm Overwrite install.',
      ],
    },
    {
      id: 'publish',
      title: 'Submit it to the store',
      paragraphs: ['To let other people install your app, submit it to the official Tapp store repository. The store catalogue updates by itself after the merge.'],
      list: [
        'Fork the tapp-store repository on GitHub and create a branch from `main`.',
        'In `apps/`, create a folder with the same name as your app’s `id` and put your project files in it. Leave out `types/`, `jsconfig.json` and `dist/`.',
        'To show a longer description and a preview in the store, add a `catalog.json`.',
        'Run the checks below in the repository’s root folder, with your own `id`. When they pass, open a pull request.',
      ],
      commands: [{ label: 'Checks before you submit', code: commands.submit }],
      note: 'Submit one app at a time and leave the `index.json` in the root folder alone. Raise `version` when you update an existing app. Sensitive permissions for federation, platforms or management need a maintainer’s review first.',
      links: [{ label: 'Full submission rules', href: links.contribute }],
    },
    {
      id: 'troubleshoot',
      title: 'If something goes wrong',
      list: [
        'The widget says “Start this Tapp to show it”: the app isn’t running yet. Start it.',
        'A button does nothing: don’t use `onclick` in HTML. Connect it with `addEventListener` inside `onReady` or `render`.',
        'Data won’t load or save: check that `manifest.json` lists `storage:read` and `storage:write`.',
        'An image from the web doesn’t show: put the image in `assets/` if you can. If it has to stay on the web, add the `media:remote` permission and its domain under `remoteMedia` in `manifest.json`, then approve it when installing.',
        'Installing asks for a newer Myriad: the app uses something this site doesn’t have yet. Update Myriad first.',
        'Anything else: open your browser’s developer tools and read the errors in the console.',
      ],
      links: [{ label: 'More problems and fixes', href: links.troubleshooting }],
    },
  ],
  resources: [
    { label: 'Quickstart', href: links.quickstart },
    { label: 'API reference', href: links.api },
    { label: 'Widget guide', href: links.widget },
    { label: 'Design guide', href: links.design },
    { label: 'Tapp store repository', href: links.store },
  ],
}
