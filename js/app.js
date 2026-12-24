/* Standalone Runtime Shim (oyun-arsivi) — zero-backend, zero-login, localStorage-only via VibeRuntime */
window.__VIBE_STANDALONE__ = true;
window.__VIBE_APP_ID__ = "oyun-arsivi";
if (typeof window.isLoggedIn !== 'function') window.isLoggedIn = function () { return false; };
if (typeof window.getCurrentUser !== 'function') window.getCurrentUser = function () { return null; };
if (typeof window.syncAppUserData !== 'function') window.syncAppUserData = async function () { return null; };
if (typeof window.saveAppUserData !== 'function') window.saveAppUserData = async function (aid, k, v) {
  return window.VibeRuntime ? window.VibeRuntime.storage.set(aid, k, v) : false;
};

function isOyunLibStandalone() {
  if (typeof window !== 'undefined' && window.__VIBE_STANDALONE__ === true) return true;
  if (typeof window !== 'undefined' && window.VibeRuntime && window.VibeRuntime.isStandalone === true) return true;
  try {
    const h = (window.location && window.location.hostname) || '';
    const p = (window.location && window.location.protocol) || '';
    return p === 'file:' || h.endsWith('.github.io');
  } catch (_) { return false; }
}

function makeLocalGameThumb(title, genre) {
  const colors = {
    'Shooter': ['#1e293b', '#ef4444'],
    'MMORPG': ['#1e1b4b', '#8b5cf6'],
    'MOBA': ['#0f172a', '#06b6d4'],
    'Strategy': ['#14532d', '#22c55e'],
    'Action RPG': ['#451a03', '#f97316'],
    'Battle Royale': ['#172554', '#3b82f6'],
    'Card Game': ['#3b0764', '#d946ef'],
    'Sports': ['#064e3b', '#10b981'],
    'Fighting': ['#4c0519', '#f43f5e']
  };
  const [c1, c2] = colors[genre] || ['#1f2937', '#fa520f'];
  const safeT = String(title || '').replace(/[<>&"']/g, '').slice(0, 26);
  const safeG = String(genre || '').replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225" viewBox="0 0 400 225"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="225" fill="url(#g)"/><text x="24" y="108" fill="#ffffff" font-family="system-ui,sans-serif" font-size="22" font-weight="800">${safeT}</text><text x="24" y="138" fill="rgba(255,255,255,0.82)" font-family="system-ui,sans-serif" font-size="13" font-weight="600">${safeG} • Ücretsiz</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

const LOCAL_GAMES_CATALOG = [
  { id: 1, title: 'Counter-Strike 2', genre: 'Shooter', platform: 'PC (Windows)', developer: 'Valve', short_description: 'Klasik taktiksel 5v5 nişancı serisinin Source 2 motorlu ücretsiz sürümü.', game_url: 'https://store.steampowered.com/app/730/CounterStrike_2/' },
  { id: 2, title: 'Valorant', genre: 'Shooter', platform: 'PC (Windows)', developer: 'Riot Games', short_description: 'Yetenek tabanlı 5v5 taktiksel FPS oyunu.', game_url: 'https://playvalorant.com/' },
  { id: 3, title: 'Overwatch 2', genre: 'Shooter', platform: 'PC (Windows)', developer: 'Blizzard Entertainment', short_description: 'Takım odaklı kahraman nişancı aksiyon oyunu.', game_url: 'https://overwatch.blizzard.com/' },
  { id: 4, title: 'Apex Legends', genre: 'Battle Royale', platform: 'PC (Windows)', developer: 'Respawn Entertainment', short_description: 'Hızlı tempolu üçerli kadro tabanlı battle royale.', game_url: 'https://www.ea.com/games/apex-legends' },
  { id: 5, title: 'Fortnite', genre: 'Battle Royale', platform: 'PC (Windows)', developer: 'Epic Games', short_description: 'İnşa, savaş ve topluluk modları içeren popüler battle royale.', game_url: 'https://www.fortnite.com/' },
  { id: 6, title: 'PUBG: Battlegrounds', genre: 'Battle Royale', platform: 'PC (Windows)', developer: 'KRAFTON', short_description: 'Gerçekçi taktiksel hayatta kalma nişancı oyunu.', game_url: 'https://pubg.com/' },
  { id: 7, title: 'Call of Duty: Warzone', genre: 'Battle Royale', platform: 'PC (Windows)', developer: 'Infinity Ward', short_description: 'Geniş haritalı ücretsiz Call of Duty battle royale deneyimi.', game_url: 'https://www.callofduty.com/warzone' },
  { id: 8, title: 'League of Legends', genre: 'MOBA', platform: 'PC (Windows)', developer: 'Riot Games', short_description: 'Dünyanın en yaygın oynanan 5v5 strateji ve arena oyunu.', game_url: 'https://www.leagueoflegends.com/' },
  { id: 9, title: 'Dota 2', genre: 'MOBA', platform: 'PC (Windows)', developer: 'Valve', short_description: 'Derin stratejik mekaniklere sahip ücretsiz 5v5 MOBA klasiği.', game_url: 'https://www.dota2.com/' },
  { id: 10, title: 'SMITE', genre: 'MOBA', platform: 'PC (Windows)', developer: 'Titan Forge Games', short_description: 'Üçüncü şahıs kameralı mitolojik tanrılar arenası.', game_url: 'https://www.smitegame.com/' },
  { id: 11, title: 'Heroes of the Storm', genre: 'MOBA', platform: 'PC (Windows)', developer: 'Blizzard Entertainment', short_description: 'Blizzard evrenlerinden kahramanların takım tabanlı mücadelesi.', game_url: 'https://heroesofthestorm.com/' },
  { id: 12, title: 'Genshin Impact', genre: 'Action RPG', platform: 'PC (Windows)', developer: 'HoYoverse', short_description: 'Geniş açık dünyalı element tabanlı aksiyon RPG.', game_url: 'https://genshin.hoyoverse.com/' },
  { id: 13, title: 'Warframe', genre: 'Action RPG', platform: 'PC (Windows)', developer: 'Digital Extremes', short_description: 'Hızlı hareketli bilimkurgu co-op aksiyon oyunu.', game_url: 'https://www.warframe.com/' },
  { id: 14, title: 'Path of Exile', genre: 'Action RPG', platform: 'PC (Windows)', developer: 'Grinding Gear Games', short_description: 'Karanlık fantezi temalı derin izometrik ARPG.', game_url: 'https://www.pathofexile.com/' },
  { id: 15, title: 'Honkai: Star Rail', genre: 'Action RPG', platform: 'PC (Windows)', developer: 'HoYoverse', short_description: 'Sıra tabanlı bilimkurgu RPG macerası.', game_url: 'https://hsr.hoyoverse.com/' },
  { id: 16, title: 'Zenless Zone Zero', genre: 'Action RPG', platform: 'PC (Windows)', developer: 'HoYoverse', short_description: 'Şehir fantezisi temalı hızlı kombo aksiyon RPG.', game_url: 'https://zenless.hoyoverse.com/' },
  { id: 17, title: 'Wuthering Waves', genre: 'Action RPG', platform: 'PC (Windows)', developer: 'Kuro Games', short_description: 'Açık dünyada akıcı dövüş mekanikli aksiyon RPG.', game_url: 'https://wutheringwaves.kurogames.com/' },
  { id: 18, title: 'Lost Ark', genre: 'MMORPG', platform: 'PC (Windows)', developer: 'Smilegate RPG', short_description: 'Sinematik baskınlar ve geniş kıtalar sunan izometrik MMORPG.', game_url: 'https://www.playlostark.com/' },
  { id: 19, title: 'Guild Wars 2', genre: 'MMORPG', platform: 'PC (Windows)', developer: 'ArenaNet', short_description: 'Dinamik etkinlik odaklı ödüllü fantezi MMORPG.', game_url: 'https://www.guildwars2.com/' },
  { id: 20, title: 'Star Wars: The Old Republic', genre: 'MMORPG', platform: 'PC (Windows)', developer: 'Broadsword', short_description: 'Hikaye odaklı Star Wars evreni MMORPG deneyimi.', game_url: 'https://www.swtor.com/' },
  { id: 21, title: 'EVE Online', genre: 'MMORPG', platform: 'PC (Windows)', developer: 'CCP Games', short_description: 'Oyuncu ekonomili dev uzay sandbox MMORPG.', game_url: 'https://www.eveonline.com/' },
  { id: 22, title: 'RuneScape', genre: 'MMORPG', platform: 'PC (Windows)', developer: 'Jagex', short_description: 'Yetenek ve görev çeşitliliğiyle klasik fantezi MMORPG.', game_url: 'https://www.runescape.com/' },
  { id: 23, title: 'Albion Online', genre: 'MMORPG', platform: 'PC (Windows)', developer: 'Sandbox Interactive', short_description: 'Tamamen oyuncu güdümlü ortaçağ sandbox MMORPG.', game_url: 'https://albiononline.com/' },
  { id: 24, title: 'Throne and Liberty', genre: 'MMORPG', platform: 'PC (Windows)', developer: 'NCSOFT', short_description: 'Büyük lonca savaşlı modern MMORPG.', game_url: 'https://www.playthroneandliberty.com/' },
  { id: 25, title: 'Hearthstone', genre: 'Card Game', platform: 'PC (Windows)', developer: 'Blizzard Entertainment', short_description: 'Warcraft temalı hızlı ve erişilebilir dijital kart oyunu.', game_url: 'https://hearthstone.blizzard.com/' },
  { id: 26, title: 'Magic: The Gathering Arena', genre: 'Card Game', platform: 'PC (Windows)', developer: 'Wizards of the Coast', short_description: 'Klasik strateji kart oyununun resmi dijital sürümü.', game_url: 'https://magic.wizards.com/en/mtgarena' },
  { id: 27, title: 'Yu-Gi-Oh! Master Duel', genre: 'Card Game', platform: 'PC (Windows)', developer: 'Konami', short_description: 'Resmi turnuva kurallı hızlı düello kart oyunu.', game_url: 'https://www.konami.com/yugioh/masterduel/' },
  { id: 28, title: 'Marvel Snap', genre: 'Card Game', platform: 'PC (Windows)', developer: 'Second Dinner', short_description: '3 dakikalık hızlı turlara sahip süper kahraman kart oyunu.', game_url: 'https://www.marvelsnap.com/' },
  { id: 29, title: 'Legends of Runeterra', genre: 'Card Game', platform: 'PC (Windows)', developer: 'Riot Games', short_description: 'Runeterra evreninde geçen stratejik kart oyunu.', game_url: 'https://playruneterra.com/' },
  { id: 30, title: 'Teamfight Tactics', genre: 'Strategy', platform: 'PC (Windows)', developer: 'Riot Games', short_description: 'Otomatik savaş türünde rekabetçi strateji oyunu.', game_url: 'https://teamfighttactics.leagueoflegends.com/' },
  { id: 31, title: 'StarCraft II', genre: 'Strategy', platform: 'PC (Windows)', developer: 'Blizzard Entertainment', short_description: 'Bilimkurgu gerçek zamanlı strateji efsanesi.', game_url: 'https://starcraft2.blizzard.com/' },
  { id: 32, title: 'World of Tanks', genre: 'Strategy', platform: 'PC (Windows)', developer: 'Wargaming', short_description: 'Tarihi zırhlı araçlarla takım tabanlı taktiksel savaşlar.', game_url: 'https://worldoftanks.eu/' },
  { id: 33, title: 'World of Warships', genre: 'Strategy', platform: 'PC (Windows)', developer: 'Wargaming', short_description: 'Deniz filolarıyla stratejik açık deniz çatışmaları.', game_url: 'https://worldofwarships.eu/' },
  { id: 34, title: 'War Thunder', genre: 'Shooter', platform: 'PC (Windows)', developer: 'Gaijin Entertainment', short_description: 'Kara, deniz ve hava araçları simülasyon aksiyonu.', game_url: 'https://warthunder.com/' },
  { id: 35, title: 'Destiny 2', genre: 'Shooter', platform: 'PC (Windows)', developer: 'Bungie', short_description: 'Hikaye ve raid odaklı bilimkurgu nişancı oyunu.', game_url: 'https://www.bungie.net/7/en/Destiny' },
  { id: 36, title: 'THE FINALS', genre: 'Shooter', platform: 'PC (Windows)', developer: 'Embark Studios', short_description: 'Tamamen yıkılabilir arenalarda geçen takım FPS oyunu.', game_url: 'https://www.reachthefinals.com/' },
  { id: 37, title: 'Team Fortress 2', genre: 'Shooter', platform: 'PC (Windows)', developer: 'Valve', short_description: '9 karakter sınıflı eğlenceli klasik takım nişancı oyunu.', game_url: 'https://www.teamfortress.com/' },
  { id: 38, title: 'Rocket League', genre: 'Sports', platform: 'PC (Windows)', developer: 'Psyonix', short_description: 'Roket güçlü araçlarla oynanan hızlı futbol oyunu.', game_url: 'https://www.rocketleague.com/' },
  { id: 39, title: 'eFootball', genre: 'Sports', platform: 'PC (Windows)', developer: 'Konami', short_description: 'Çevrimiçi rekabetçi ücretsiz futbol simülasyonu.', game_url: 'https://www.konami.com/efootball/' },
  { id: 40, title: 'Brawlhalla', genre: 'Fighting', platform: 'PC (Windows)', developer: 'Blue Mammoth Games', short_description: 'Platform dövüş türünde hızlı ve çapraz platform oyunu.', game_url: 'https://www.brawlhalla.com/' },
  { id: 41, title: 'Trackmania', genre: 'Sports', platform: 'PC (Windows)', developer: 'Ubisoft Nadeo', short_description: 'Zaman odaklı yaratıcı pist yarış oyunu.', game_url: 'https://www.trackmania.com/' },
  { id: 42, title: 'Fall Guys', genre: 'Battle Royale', platform: 'PC (Windows)', developer: 'Mediatonic', short_description: 'Eğlenceli engelli parkur çok oyunculu parti oyunu.', game_url: 'https://www.fallguys.com/' }
].map(g => ({ ...g, thumbnail: makeLocalGameThumb(g.title, g.genre) }));

let allGamesList = [];
let currentGamePage = 1;
const GAMES_PER_PAGE = 24;

// XSS Prevention: HTML escape utility
function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

async function loadGames() {
  const grid = document.getElementById('games-grid');
  const loading = document.getElementById('games-loading');
  const q = (document.getElementById('game-search').value || '').trim();
  const genre = document.getElementById('game-genre').value;

  loading.classList.remove('hidden');
  grid.classList.add('hidden');

  try {
    if (isOyunLibStandalone()) {
      const gLow = genre.toLowerCase();
      const qLow = q.toLowerCase();
      allGamesList = LOCAL_GAMES_CATALOG.filter(g => {
        const matchGenre = !gLow || gLow === 'all' || g.genre.toLowerCase().includes(gLow);
        const matchQ = !qLow || g.title.toLowerCase().includes(qLow) || g.short_description.toLowerCase().includes(qLow) || g.developer.toLowerCase().includes(qLow);
        return matchGenre && matchQ;
      });
      loading.classList.add('hidden');
      grid.classList.remove('hidden');
      currentGamePage = 1;
      document.getElementById('game-count-badge').innerText = allGamesList.length;
      renderGamesGrid();
      return;
    }
    const res = await fetch(`/api/oyun-lib/search?genre=${encodeURIComponent(genre)}&q=${encodeURIComponent(q)}`);
    const data = await res.json();
    if (!data.success) throw new Error(data.error);

    loading.classList.add('hidden');
    grid.classList.remove('hidden');

    allGamesList = data.games || [];
    currentGamePage = 1;
    document.getElementById('game-count-badge').innerText = allGamesList.length;
    renderGamesGrid();
  } catch (err) {
    loading.textContent = "İşlem başarısız: " + err.message;
  }
}

function goToGamePage(page) {
  const totalPages = Math.max(1, Math.ceil(allGamesList.length / GAMES_PER_PAGE));
  currentGamePage = Math.max(1, Math.min(totalPages, page));
  renderGamesGrid();
  const grid = document.getElementById('games-grid');
  if (grid) window.scrollTo({ top: Math.max(0, grid.offsetTop - 120), behavior: 'smooth' });
}

function renderGamesGrid() {
  const grid = document.getElementById('games-grid');
  let pager = document.getElementById('games-pagination');
  if (!pager && grid) {
    pager = document.createElement('div');
    pager.id = 'games-pagination';
    pager.className = 'mt-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-mistral-hairline shadow-2xs';
    grid.insertAdjacentElement('afterend', pager);
  }

  if (allGamesList.length === 0) {
    window.vibeSetHTML(grid, '<div class="col-span-full py-12 text-center text-mistral-slate text-sm font-medium">Aramanıza uygun oyun bulunamadı.</div>');
    if (pager) pager.classList.add('hidden');
    return;
  }

  const totalPages = Math.ceil(allGamesList.length / GAMES_PER_PAGE);
  if (currentGamePage > totalPages) currentGamePage = totalPages;
  const startIdx = (currentGamePage - 1) * GAMES_PER_PAGE;
  const pageItems = allGamesList.slice(startIdx, startIdx + GAMES_PER_PAGE);

  window.vibeSetHTML(grid, pageItems.map(g => `
    <div class="rounded-xl bg-white border border-mistral-hairline hover:border-mistral-orange/40 hover:shadow-md transition duration-200 overflow-hidden flex flex-col justify-between group">
      <div>
        <div class="relative overflow-hidden aspect-video bg-mistral-cream">
          <img src="${/^(https?:|data:image\/svg\+xml)/i.test(String(g.thumbnail || '')) ? escapeHtml(g.thumbnail) : ''}" alt="${escapeHtml(g.title)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
          <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-bold bg-white/90 backdrop-blur text-mistral-ink border border-mistral-hairline shadow-2xs">
            ${escapeHtml(g.genre)}
          </span>
        </div>
        <div class="p-4">
          <h3 class="text-base font-bold font-editorial text-mistral-ink group-hover:text-mistral-orange transition truncate mb-1">
            ${escapeHtml(g.title)}
          </h3>
          <p class="text-xs text-mistral-slate line-clamp-2 leading-relaxed mb-3">
            ${escapeHtml(g.short_description || 'Açıklama mevcut değil.')}
          </p>
          <div class="flex items-center justify-between text-[11px] text-mistral-stone pt-2 border-t border-mistral-hairline">
            <span>${escapeHtml(g.platform)}</span>
            <span>${escapeHtml(g.developer || '')}</span>
          </div>
        </div>
      </div>

      <div class="p-4 pt-0">
        <a href="${/^https?:\/\//i.test(String(g.game_url || '')) ? escapeHtml(g.game_url) : '#'}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-3 rounded-md bg-mistral-cream-light hover:bg-mistral-orange hover:text-white font-bold border border-mistral-beige-deep text-mistral-ink text-xs font-semibold transition flex items-center justify-center gap-1.5">
          <span>Oyna & Sayfaya Git</span> &rarr;
        </a>
      </div>
    </div>
  `).join(''));

  if (pager) {
    if (totalPages <= 1) {
      pager.classList.add('hidden');
    } else {
      pager.classList.remove('hidden');
      const endIdx = Math.min(allGamesList.length, startIdx + GAMES_PER_PAGE);
      const pages = [];
      for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentGamePage - 2 && i <= currentGamePage + 2)) {
          pages.push(i);
        } else if (pages[pages.length - 1] !== '...') {
          pages.push('...');
        }
      }
      const pageBtns = pages.map(p => {
        if (p === '...') return '<span class="px-2 text-xs text-mistral-stone">...</span>';
        const active = p === currentGamePage;
        return `<button type="button" data-vibe-onclick="goToGamePage|n:${p}" class="w-8 h-8 rounded-lg text-xs font-bold transition cursor-pointer ${active ? 'bg-mistral-orange text-white shadow-xs' : 'bg-mistral-cream hover:bg-mistral-cream-deeper text-mistral-ink border border-mistral-beige-deep'}">${p}</button>`;
      }).join('');

      window.vibeSetHTML(pager, `
        <div class="text-xs text-mistral-slate">
          Toplam <strong class="text-mistral-ink">${allGamesList.length}</strong> oyundan <strong class="text-mistral-ink">${startIdx + 1}–${endIdx}</strong> arası gösteriliyor (Sayfa ${currentGamePage} / ${totalPages})
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" data-vibe-onclick="goToGamePage|n:${currentGamePage - 1}" ${currentGamePage === 1 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-mistral-hairline bg-white hover:bg-mistral-cream text-mistral-ink disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer">&larr; Önceki</button>
          ${pageBtns}
          <button type="button" data-vibe-onclick="goToGamePage|n:${currentGamePage + 1}" ${currentGamePage === totalPages ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-mistral-hairline bg-white hover:bg-mistral-cream text-mistral-ink disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer">Sonraki &rarr;</button>
        </div>
      `);
    }
  }
}

document.addEventListener('DOMContentLoaded', loadGames);
window.goToGamePage = goToGamePage;
