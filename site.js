const messages = {
  author: ["Mihailo Bogdanović", "Mihailo Bogdanović", "ミハイロ・ボグダノヴィッチ"],
  geger: ["Geger", "Geger", "ゲゲル"],
  killbox: ["KILLBOX", "KILLBOX", "キルボックス"],
  station: ["Station 0", "Station 0", "ステーション・ゼロ"],
  lag: ["Lag Fighter", "Lag Fighter", "ラグファイター"],
  liberate: ["Liberate The SKC", "Liberate The SKC", "リベレイト・ジ・エスケーシー"],
  malo: ["Malo Smo Nadogradili", "Malo Smo Nadogradili", "マロ・スモ・ナドグラディリ"],
  construction: ["Over Construction", "Over Construction", "オーバー・コンストラクション"],
  driver: ["Text O'Driver", "Text O'Driver", "テキスト・オードライバー"],
  seedy: ["SeedyTale", "SeedyTale", "シーディーテイル"],
  clone: ["Yu-Gi-Oh! Clone", "Yu-Gi-Oh! Clone", "ユウギオウ・クローン"],
  badWeek: ["Bad Week", "Bad Week", "バッドウィーク"],
  krov: ["DC Krov Game Jam", "DC Krov Game Jam", "ディーシー・クロヴ・ゲームジャム"],
  lookBack: ["Look Back", "Look Back", "ルックバック"],
  eri: ["Goodbye, Eri", "Goodbye, Eri", "グッバイ・エリ"],

  home: ["Home", "Početna", "ホーム"],
  games: ["Games", "Igre", "ゲーム"],
  music: ["Music", "Muzika", "音楽"],
  projects: ["Projects", "Projekti", "制作活動"],
  about: ["About", "O meni", "自己紹介"],
  subtitle: ["Game developer & musician", "Programer igara i muzičar", "ゲーム開発者・ミュージシャン"],
  library: ["Game library", "Kolekcija igara", "ゲーム一覧"],
  other: ["Other projects", "Ostali projekti", "その他の制作活動"],
  bio: ["About me", "O meni", "自己紹介"],
  cv: ["Download CV", "Preuzmi CV", "履歴書をダウンロード"],
  development: ["IN DEVELOPMENT", "U RAZVOJU", "開発中"],
  genre: ["Action tower defense", "Akciona odbrana kula", "アクションタワーディフェンス"],
  game: ["GAME", "IGRA", "ゲーム"],
  source: ["Source", "Izvorni kod", "ソースコード"],
  archive: ["Archive / Discontinued", "Arhiva / Razvoj obustavljen", "アーカイブ / 開発終了"],
  ended: ["Development has ended. The original game jam version is still on itch.io.", "Razvoj je obustavljen. Prvobitna verzija sa gejm džema i dalje je dostupna na itch.io.", "開発は終了しました。ゲームジャムで制作した初期版は引き続き itch.io で公開しています。"],
  jamVersion: ["Jam version", "Verzija sa gejm džema", "ゲームジャム版"],
  band: ["My band", "Moj bend", "所属バンド"],
  engine: ["Game engine", "Endžin za igre", "ゲームエンジン"],
  github: ["WhiteEngine on GitHub", "WhiteEngine na GitHub-u", "GitHub でホワイトエンジンを見る"],
  jams: ["Game jams", "Gejm džemovi", "ゲームジャム"],
  skc: ["SKC Game Jam on itch.io", "SKC Game Jam na itch.io", "itch.io でエスケーシー・ゲームジャムを見る"],
  publish: ["//TODO: make the DC Krov game archive public", "//TODO: objaviti arhivu igara sa DC Krov gejm džema", "//TODO: ディーシー・クロヴのゲームアーカイブを公開する"],
  manga: ["Manga scanlations", "Skenlacije mangi", "漫画のスキャンレーション"],
  redraw: ["I work on Serbian scanlations, including redrawing manga panels.", "Radim na srpskim izdanjima mangi, uključujući ponovno iscrtavanje kadrova.", "漫画のセルビア語版の制作に携わり、コマの描き直しなどを担当しています。"],
  reader: ["//TODO: implement reader", "//TODO: napraviti čitač za mange", "//TODO: 漫画ビューアを実装する"],
  intro: ["I make ", "Pravim ", ""],
  myGames: ["games", "igre", "ゲーム"],
  and: [" and ", " i ", "と"],
  myMusic: ["music", "muziku", "音楽"],
  ending: [".", ".", "を作っています。"],
  learning: ["Currently learning low-level programming and Japanese.", "Trenutno učim programiranje niskog nivoa i japanski jezik.", "現在は低レベルプログラミングと日本語を勉強しています。"],
  over: ["Game over", "Kraj igre", "ゲームオーバー"],
  missing: ["Page not found.", "Stranica nije pronađena.", "ページが見つかりません。"],
  back: ["Return home", "Nazad na početnu", "ホームに戻る"],
  main: ["Main navigation", "Glavna navigacija", "メインナビゲーション"],
  language: ["Language", "Jezik", "言語"],
  on: ["Sound on", "Zvuk uključen", "サウンド オン"],
  off: ["Sound off", "Zvuk isključen", "サウンド オフ"],
  spotify: ["Geger on Spotify", "Geger na Spotify-u", "Spotify のゲゲル"],
};

const menu = [...document.querySelectorAll('.menu a')];
if (menu.length) {
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    const index = menu.indexOf(document.activeElement);
    if (index < 0 && document.activeElement !== document.body) return;
    event.preventDefault();
    const next = event.key === 'ArrowDown' ? index + 1 : (index < 0 ? -1 : index - 1);
    menu[(next + menu.length) % menu.length].focus();
  });
}

const sound = document.querySelector('#sound');
if (window.AudioContext) {
  let audio;
  let enabled = false;
  function beep() {
    if (!enabled) return;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.type = 'square';
    tone.frequency.value = 660;
    volume.gain.value = 0.025;
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.07);
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.08);
  }
  sound.hidden = false;
  sound.onclick = () => {
    audio ??= new AudioContext();
    audio.resume();
    enabled = !enabled;
    sound.setAttribute('aria-pressed', String(enabled));
    updateSoundLabel();
    beep();
  };
  document.querySelectorAll('a,summary').forEach(item => {
    item.addEventListener('pointerenter', beep);
    item.addEventListener('focus', beep);
  });
}

const languages = ['en', 'sr-Latn', 'ja'];
const switcher = document.querySelector('.languages');
const labels = document.querySelectorAll('[data-i18n]');
const translate = key => messages[key][languages.indexOf(document.documentElement.lang)];

function updateSoundLabel() {
  sound.textContent = translate(sound.getAttribute('aria-pressed') === 'true' ? 'on' : 'off');
}

function setLanguage(lang) {
  document.documentElement.lang = languages.includes(lang) ? lang : 'en';
  for (const label of labels) {
    label.textContent = translate(label.dataset.i18n);
  }
  const current = document.querySelector('nav [aria-current]');
  document.title = (current?.textContent ?? '404') + ' · ' + translate('author');
  document.querySelector('nav').setAttribute('aria-label', translate('main'));
  const player = document.querySelector('iframe');
  if (player) player.title = translate('spotify');
  updateSoundLabel();
  switcher.setAttribute('aria-label', translate('language'));
  for (const button of switcher.children) {
    button.setAttribute('aria-pressed', String(button.lang === document.documentElement.lang));
  }
}

let preferred = 'en';
try {
  preferred = localStorage.getItem('language') || preferred;
} catch { /* Storage may be disabled. */ }
setLanguage(preferred);
switcher.hidden = false;
for (const button of switcher.children) {
  button.onclick = () => {
    setLanguage(button.lang);
    try {
      localStorage.setItem('language', button.lang);
    } catch { /* Switching still works on this page. */ }
  };
}
