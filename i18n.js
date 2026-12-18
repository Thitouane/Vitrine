/* Dictionnaire unique FR / EN / ZH. Noms propres (PokéTactics, Escape from the Lab, Ko-fi) non traduits. */
const I18N = {
  fr: {
    title: 'Thitouzg — développeur de jeux indépendant',
    desc: 'Thitouzg — développeur de jeux vidéo indépendant (solo game dev).',
    tag: 'DÉVELOPPEUR DE JEUX SOLO',
    links: 'Mes liens', pp: 'Photo de profil', ppTitle: 'clique !',
    works: 'MES PROJETS',
    ptDesc: 'Auto battler PvP façon TFT, directement dans ton navigateur.',
    play: 'JOUER ▶', wip: 'EN COURS',
    gameLabel: 'Mini-jeu Escape from the Lab',
    deaths: 'MORTS', hi: 'RECORD', score: 'SCORE',
    start: 'ESPACE / TAP POUR JOUER', hold: 'MAINTIENS POUR SAUTER PLUS HAUT',
    over: 'GAME OVER', retry: 'ESPACE / R / TAP : REJOUER',
    mail: 'MAIL', langLabel: 'Langue'
  },
  en: {
    title: 'Thitouzg — solo game developer',
    desc: 'Thitouzg — solo game developer.',
    tag: 'SOLO GAME DEV',
    links: 'My links', pp: 'Profile picture', ppTitle: 'click!',
    works: 'MY WORKS',
    ptDesc: 'A TFT-style PvP auto battler, right in your browser.',
    play: 'PLAY ▶', wip: 'WIP',
    gameLabel: 'Escape from the Lab mini-game',
    deaths: 'DEATHS', hi: 'HI', score: 'SCORE',
    start: 'SPACE / TAP TO PLAY', hold: 'HOLD TO JUMP HIGHER',
    over: 'GAME OVER', retry: 'SPACE / R / TAP: RETRY',
    mail: 'MAIL', langLabel: 'Language'
  },
  'zh-CN': {
    title: 'Thitouzg — 独立游戏开发者',
    desc: 'Thitouzg — 独立游戏开发者（一人开发）。',
    tag: '独立游戏开发者',
    links: '我的链接', pp: '头像', ppTitle: '点我！',
    works: '我的作品',
    ptDesc: '类似云顶之弈的 PvP 自走棋，直接在浏览器中游玩。',
    play: '开始游戏 ▶', wip: '开发中',
    gameLabel: 'Escape from the Lab 小游戏',
    deaths: '死亡', hi: '最高分', score: '得分',
    start: '按空格键 / 点击开始', hold: '长按可跳得更高',
    over: '游戏结束', retry: '空格 / R / 点击：重来',
    mail: '邮件', langLabel: '语言'
  }
};
const LANGS = [['fr', 'FR'], ['en', 'EN'], ['zh-CN', '中文']];
let LANG = 'en';
const T = k => I18N[LANG][k];
(() => {
  let s = null; try { s = localStorage.getItem('tz_lang'); } catch (e) {}
  const n = (navigator.language || '').toLowerCase();
  LANG = I18N[s] ? s : n.startsWith('fr') ? 'fr' : n.startsWith('zh') ? 'zh-CN' : 'en';
})();
function setLang(l, onChange) {
  LANG = l; try { localStorage.setItem('tz_lang', l); } catch (e) {}
  document.documentElement.lang = l;
  document.title = T('title');
  document.querySelector('meta[name=description]').content = T('desc');
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = T(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-attr]').forEach(e => { const [a, k] = e.dataset.i18nAttr.split(':'); e.setAttribute(a, T(k)); });
  document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  if (l === 'zh-CN' && document.fonts) document.fonts.load("700 12px 'Noto Sans SC'", '作品得分');
  if (onChange) onChange();
}
