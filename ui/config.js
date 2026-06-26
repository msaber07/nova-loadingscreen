/* ════════════════════════════════════════════════════════════════════
 * NOVA LOADING SCREEN — Settings / Ayarlar (only edit this file)
 * ════════════════════════════════════════════════════════════════════ */
window.NOVA_LOADING = {
  // Built-in UI text language / Hazır arayüz metni dili: 'tr' or 'en'
  // (Your own texts below — serverName, title, lines, tips... — are written
  //  by you in any language. This only changes built-in strings like the
  //  loading status and "Copied".)
  locale: 'en',

  // Server name (top left) / Sunucu adı (sol üst)
  serverName: 'YOUR SERVER',
  logoText:   '',                 // letter in the logo box (or '' and use images/logo.png)
  logoImage:  'images/logo.png',  // e.g. 'images/logo.png' (empty -> logoText is shown)

  // Big title + sublines (bottom left). Add as many lines as you want.
  // Büyük başlık + alt yazılar (sol alt).
  title: 'Welcome to the City',
  lines: [
    'Write your story, live your character.',
    'Don\'t forget to follow the server rules.',
  ],

  // Background photos — slideshow (slow crossfade)
  // Put your own .jpg/.png files into images/ and list them here.
  images: [
    'images/bg1.jpg',
    'images/bg2.jpg',
  ],
  slideInterval: 5000,      // ms — photo change interval

  // Social links (bottom left). Click = copy to clipboard + toast.
  // icon: FontAwesome-like key | copy: text to copy (falls back to url, then label)
  socials: [
    { icon: 'discord',   label: 'discord.gg/yourserver', url: 'https://discord.gg/yourserver', copy: 'https://discord.gg/yourserver' },
    { icon: 'globe',     label: 'yourserver.com',        url: 'https://yourserver.com' },
    { icon: 'instagram', label: '@yourserver',           url: 'https://instagram.com/yourserver' },
  ],

  showProgress: true,       // bottom loading bar

  // ── Live player count (cfx API) ──
  // Your server's cfx.re join code (the XXXXXX in cfx.re/join/XXXXXX).
  // Leave empty to hide the live counter.
  cfxId: '',

  // ── Video background (optional) ──
  // If enabled=true the video is used instead of the photo slideshow.
  // Put an .mp4 into video/.
  video: {
    enabled: false,
    file:    'video/bg.mp4',
  },

  // ── Background music (playlist + slider + memory) ──
  // Put .mp3 files into music/. Use 'files' for multiple tracks (auto-next).
  // volume 0.0–1.0. The player's volume/mute choice is remembered in-browser.
  music: {
    enabled: true,
    files: [
      'music/ses1.mp3',
      'music/ses2.mp3',
    ],
    // Optional display names for the player widget (same order as files).
    // If omitted, the file name is used (cleaned up).
    // titles: ['Intro Theme', 'Night Drive'],
    file:    'music/ses1.mp3',   // (legacy fallback if 'files' is empty)
    volume:  0.10,
  },

  // ── Tip / rule rotation (bottom center, rotating) ──
  tips: [
    'Press X to raise your hands.',
    'RDM / VDM is a permanent ban reason.',
    'Stay in character — always be IC.',
    'Stuck? Reach staff with /report.',
  ],
  tipInterval: 5000,        // ms

  // ── Announcement / changelog panel (bottom right) ──
  announce: {
    title: 'Latest Updates',
    items: [
      { date: '01.01', text: 'Example: new loading screen added.' },
      { date: '01.01', text: 'Example: write your own changelog here.' },
    ],
  },

  // ── Built-in UI strings (advanced — usually no need to touch) ──
  // Picked by `locale` above. Add your own language by copying a block.
  i18n: {
    en: {
      connecting:       'Connecting...',
      loadingResources: 'Loading resources...',
      preparingMap:     'Preparing map...',
      starting:         'Starting...',
      entering:         'Entering the world...',
      copied:           'Copied: ',
      copyHint:         'Click to copy',
      online:           'online',
    },
    tr: {
      connecting:       'Bağlanılıyor...',
      loadingResources: 'Kaynaklar yükleniyor...',
      preparingMap:     'Harita hazırlanıyor...',
      starting:         'Başlatılıyor...',
      entering:         'Dünyaya giriliyor...',
      copied:           'Kopyalandı: ',
      copyHint:         'Kopyalamak için tıkla',
      online:           'çevrimiçi',
    },
  },
};
