/* DAYPIRATES のサイト用データ(試験版 v3)
 * ニュース・ロードマップ・作品の基本情報はここだけを書き換える。
 * 事実として確認できたことだけを書く。未確認は "未定" / "準備中" のままにする。
 * draft:true の項目は「仮データ」の札が付く(公開前にだいきが日付と内容を確認する)。
 */
window.DP = {
  mail: 'roy.megami@gmail.com',
  x: 'https://x.com/roy_megami',
  // SNS(トップのSNSメニューと同じ中身。アイコンは simple-icons のパス)
  sns: [{"c": "is-yt", "href": "https://www.youtube.com/@roy_megami", "ic": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>", "name": "YouTube", "sub": "@roy_megami"}, {"c": "is-x", "href": "https://x.com/roy_megami", "ic": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z\"/></svg>", "name": "X", "sub": "@roy_megami"}, {"c": "is-tw", "href": "https://www.twitch.tv/roy_megami", "ic": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z\"/></svg>", "name": "Twitch", "sub": "roy_megami"}, {"c": "is-nt", "href": "https://note.com/roy_megami", "ic": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M0 .279c4.623 0 10.953-.235 15.498-.117 6.099.156 8.39 2.813 8.468 9.374.077 3.71 0 14.335 0 14.335h-6.598c0-9.296.04-10.83 0-13.759-.078-2.578-.814-3.807-2.795-4.041-2.097-.235-7.975-.04-7.975-.04v17.84H0Z\"/></svg>", "name": "note", "sub": "roy_megami"}, {"c": "is-dc", "href": "https://discord.gg/8GnWBd3QT", "ic": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z\"/></svg>", "name": "Discord", "sub": "サーバーに参加"}, {"c": "is-cc", "href": "https://minecraft-mcworld.com/author/9236f9a48ce3d8a016b4a6e9ae847b21d2202704/", "ic": "<img src=\"../media/crafters-colony.webp\" alt=\"\" width=\"96\" height=\"96\">", "name": "クラフターズコロニー", "sub": "配布ワールド"}, {"c": "is-ml", "href": "mailto:roy.megami@gmail.com", "ic": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m4 7 8 6 8-6\"/></svg>", "name": "Mail", "sub": "roy.megami@gmail.com"}],

  // kind: GAME / APP / WEB / SOFTWARE
  works: [
    { id: 'bowflit', name: 'BOWFLIT', kind: 'GAME', genre: 'Minecraft 統合版・弓PvP', color: '#6a3cff', ink: '#fff',
      icon: '../media/bowflit-icon.webp', status: '公開中', url: 'https://roytaroo.github.io/bowflit-site/' },
    // 忘れ物センターと LIFTFLOW の色・頭文字アイコンは仮(素材が届いたら差し替え)
    { id: 'wasuremono', name: '忘れ物センター', kind: 'GAME', genre: '3Dホラーアドベンチャー', color: '#d8432f', ink: '#fff',
      icon: null, mono: '忘', status: '完成間近', tech: 'Unity / C#', env: 'PC' },
    { id: 'flashpass', name: 'FLASHPASS', kind: 'APP', genre: '暗記・学習アプリ', color: '#2f6bff', ink: '#fff',
      icon: '../media/flashpass-icon.webp', status: '開発中' },
    { id: 'mayonavi', name: 'まよナビ', kind: 'WEB', genre: 'ゲーム攻略サービス', color: '#bdf04a', ink: '#16180f',
      icon: '../media/mayonavi-icon.webp', status: '公開中', url: 'https://roytaroo.github.io/kouryaku/mayonavi/' },
    { id: 'liftflow', name: 'LIFTFLOW', kind: 'SOFTWARE', genre: 'Windows 拡張ソフト', color: '#20c3a6', ink: '#06231e',
      icon: null, mono: 'LF', status: 'alpha.7', tech: 'C# / WPF', env: 'Windows' }
  ],

  // 新しいものを上に。work は works の id(無ければ null)。src は出典。
  news: [
    { date: '2026-12-16', work: 'liftflow', title: 'LIFTFLOW alpha.7 の開発版を実機で確認', draft: true },
    { date: '2026-12-15', work: null, title: 'ROY の X アカウントを開設', link: 'https://x.com/roy_megami', draft: true },
    { date: '2026-12-14', work: 'wasuremono', title: '忘れ物センターのゲーム画面とサムネイルを Discord で先行紹介', draft: true },
    { date: '2026-11-11', work: 'bowflit', title: 'BOWFLIT v1.0.392 新マップ「廃工場」', src: 'BOWFLIT 公式サイト', link: 'https://roytaroo.github.io/bowflit-site/' },
    { date: '2026-11-10', work: 'bowflit', title: 'BOWFLIT v1.0.390 新マップ「天空の神殿」・キャラコンコース・トーナメントほか', src: 'BOWFLIT 公式サイト', link: 'https://roytaroo.github.io/bowflit-site/' }
  ],

  // 作品ごとに段階の数も名前も違ってよい。state: done / now / next(未定)
  roadmap: [
    { work: 'wasuremono', note: '公開日は未定です。', steps: [
      { label: '開発', state: 'done' }, { label: '完成間近', state: 'now' }, { label: '公開', state: 'next', when: '未定' } ] },
    { work: 'liftflow', note: '機能の開発とデザインの統合を進めています。', versions: 7, steps: [
      { label: 'alpha.7', state: 'now', sub: '開発版' }, { label: '公開', state: 'next', when: '未定' } ] },
    { work: 'flashpass', note: '機能・対応環境・公開時期は準備中です。', steps: [
      { label: '開発中', state: 'now' }, { label: '公開', state: 'next', when: '未定' } ] },
    { work: 'bowflit', note: 'アップデートを続けています。', steps: [
      { label: 'v1.0.381', state: 'done', sub: '11.09' }, { label: 'v1.0.390', state: 'done', sub: '11.10' },
      { label: 'v1.0.392', state: 'now', sub: '11.11' }, { label: '次の更新', state: 'next', when: '未定' } ] },
    { work: 'mayonavi', note: '現在は Core Keeper に対応。継続的に開発・改善しています。', loop: true, steps: [
      { label: '公開', state: 'done' }, { label: '改善を継続中', state: 'now' } ] }
  ]
};
