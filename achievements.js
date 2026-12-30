(function () {
  "use strict";
  const ACCOUNTS_KEY = "kubiki_online_v2_accounts";
  const STATS_KEY = "kubiki_online_v2_stats";
  const RARITY = {
    common: { label: "Обычное", order: 0 },
    rare: { label: "Редкое", order: 1 },
    epic: { label: "Эпическое", order: 2 }
  };
  const LIST = [
    { id: "first_game", title: "Первый бросок", desc: "Сыграть первую онлайн-партию.", icon: "🎲", rarity: "common", metric: "games", target: 1, reward: 10 },
    { id: "first_win", title: "Первая победа", desc: "Выиграть первую онлайн-партию.", icon: "🥇", rarity: "common", metric: "wins", target: 1, reward: 25 },
    { id: "finish_reached", title: "Периметр покорён", desc: "Дойти до Финиша.", icon: "🏁", rarity: "common", metric: "reachedFinish", target: 1, reward: 15 },
    { id: "start_win", title: "На старте", desc: "Выиграть партию, не заходя на Финиш до последнего круга.", icon: "🚀", rarity: "rare", metric: "startWin", target: 1, reward: 30, titleReward: "Покоритель периметра", badge: "🏁" },
    { id: "boss_finish", title: "Босс на Финише", desc: "Занять Финиш в режиме босса.", icon: "👑", rarity: "rare", metric: "bossOccupied", target: 1, reward: 25, badge: "👑" },
    { id: "unbreakable", title: "Несокрушимый", desc: "Удержать Финиш все 5 осад и победить.", icon: "🛡️", rarity: "epic", metric: "bossWins5", target: 1, reward: 60, titleReward: "Гроза боссов", badge: "🛡️", frameClass: "frame-epic" },
    { id: "last_stand", title: "Последний рубеж", desc: "Выиграть боссом, когда прочность Финиша осталась на 1.", icon: "💥", rarity: "epic", metric: "bossWinDurability1", target: 1, reward: 70, titleReward: "Последний рубеж", frameClass: "frame-fire" },
    { id: "normal_hero", title: "Обычный герой", desc: "Победить в обычном режиме.", icon: "🏆", rarity: "common", metric: "normalWins", target: 1, reward: 15 },
    { id: "double_threat", title: "Двойная угроза", desc: "Победить и в обычном режиме, и боссом.", icon: "⚔️", rarity: "rare", metric: "bothModesWin", target: 1, reward: 45, titleReward: "Двойная угроза", badge: "⚔️" },
    { id: "duel_win", title: "Дуэлянт", desc: "Выиграть дуэль на кубиках.", icon: "🎯", rarity: "rare", metric: "duelWins", target: 1, reward: 25, titleReward: "Дуэлянт", badge: "⚔️" },
    { id: "roulette", title: "Русская рулетка", desc: "Пережить нелетальную дуэль.", icon: "🎲", rarity: "common", metric: "rouletteSurvived", target: 1, reward: 15 },
    { id: "lucky_duel", title: "Счастливчик", desc: "Выиграть дуэль с минимальным преимуществом.", icon: "🍀", rarity: "rare", metric: "luckyDuel", target: 1, reward: 30, badge: "🍀" },
    { id: "dynamite", title: "Динамит решает", desc: "Разрушить Финиш динамитом и выбить босса.", icon: "🧨", rarity: "epic", metric: "dynamiteFinish", target: 1, reward: 55, titleReward: "Разрушитель Финиша", badge: "🧨", frameClass: "frame-fire" },
    { id: "sapper", title: "Сапёр", desc: "Обезвредить или обойти чужую мину.", icon: "🧰", rarity: "rare", metric: "sapper", target: 1, reward: 20, titleReward: "Сапёр", badge: "🧰" },
    { id: "defense", title: "Под защитой", desc: "Пережить осаду благодаря защите.", icon: "🔐", rarity: "common", metric: "defenseHeld", target: 1, reward: 15 },
    { id: "precise_win", title: "Точный расчёт", desc: "Выиграть партию, использовав точный шаг.", icon: "🎯", rarity: "rare", metric: "preciseStepWin", target: 1, reward: 30 },
    { id: "influence", title: "Влиятельный игрок", desc: "Сходить на клетку «Влияние» и извлечь выгоду.", icon: "📰", rarity: "common", metric: "influenceUsed", target: 1, reward: 15, badge: "📰" },
    { id: "collector", title: "Коллекционер способностей", desc: "Купить все способности в магазине хотя бы раз.", icon: "🧩", rarity: "rare", metric: "abilitiesBoughtDistinct", target: 12, reward: 50, titleReward: "Коллекционер" },
    { id: "no_purchases_win", title: "Без покупок", desc: "Выиграть партию, не купив ни одной способности.", icon: "🚫", rarity: "rare", metric: "noPurchasesWin", target: 1, reward: 35 },
    { id: "online_game", title: "В сети", desc: "Сыграть первую онлайн-партию.", icon: "🌐", rarity: "common", metric: "onlineGames", target: 1, reward: 10 },
    { id: "team_player", title: "Командный игрок", desc: "Сыграть онлайн-партию с другом из списка друзей.", icon: "🤝", rarity: "rare", metric: "teamWithFriend", target: 1, reward: 30, badge: "🤝" },
    { id: "invited_guest", title: "Званый гость", desc: "Принять приглашение в комнату.", icon: "✉️", rarity: "common", metric: "inviteAccepted", target: 1, reward: 15 },
    { id: "organizer", title: "Организатор", desc: "Создать комнату и начать в ней игру.", icon: "🏠", rarity: "rare", metric: "roomStarted", target: 1, reward: 25, titleReward: "Дипломат", badge: "🤝" },
    { id: "first_message", title: "Первое сообщение", desc: "Написать в общий чат.", icon: "💬", rarity: "common", metric: "chatMessages", target: 1, reward: 10 },
    { id: "friends_5", title: "На связи", desc: "Получить 5 друзей.", icon: "👥", rarity: "rare", metric: "friendsCount", target: 5, reward: 30, badge: "👥" },
    { id: "crown", title: "Корона", desc: "Сыграть партию с создателем игры.", icon: "👑", rarity: "rare", metric: "playedWithCreator", target: 1, reward: 25, badge: "👑" },
    { id: "avatar_set", title: "Своя атмосфера", desc: "Поставить фото в профиль.", icon: "🖼️", rarity: "common", metric: "avatarSet", target: 1, reward: 10 },
    { id: "first_purchase", title: "Первая покупка", desc: "Купить первую способность.", icon: "🛒", rarity: "common", metric: "purchases", target: 1, reward: 10 },
    { id: "spender_1000", title: "Транжира", desc: "Потратить 1000 ★.", icon: "💸", rarity: "rare", metric: "spentStars", target: 1000, reward: 30, titleReward: "Транжира" },
    { id: "saver_5000", title: "Копилка", desc: "Накопить 5000 ★ за партии.", icon: "💰", rarity: "rare", metric: "maxStars", target: 5000, reward: 35, frameClass: "frame-treasure" },
    { id: "full_set", title: "Полный набор", desc: "Купить все способности за одну партию.", icon: "🎒", rarity: "epic", metric: "fullSetBought", target: 1, reward: 60 },
    { id: "master_all", title: "Мастер на все руки", desc: "Использовать все способности в разных партиях.", icon: "🧠", rarity: "epic", metric: "abilitiesUsedDistinct", target: 12, reward: 60 },
    { id: "police_wanted", title: "Полицейский участок", desc: "Попасть в полицию с розыском.", icon: "🚔", rarity: "common", metric: "policeWanted", target: 1, reward: 10, hidden: true },
    { id: "turned_in", title: "Сдал сообщника", desc: "Сдать разыскиваемого игрока.", icon: "🕵️", rarity: "rare", metric: "turnedIn", target: 1, reward: 20, hidden: true },
    { id: "self_harm", title: "Сам себе враг", desc: "Подорваться на собственной мине или динамите.", icon: "🤕", rarity: "common", metric: "selfHarm", target: 1, reward: 10, hidden: true },
    { id: "wheel_5", title: "Колесо фортуны", desc: "Попасть на клетку «Колесо» 5 раз за партию.", icon: "🎡", rarity: "rare", metric: "wheelVisits", target: 5, reward: 25, hidden: true },
    { id: "second_5", title: "Почти получилось", desc: "Занять второе место 5 раз подряд.", icon: "🥈", rarity: "rare", metric: "secondStreak", target: 5, reward: 25, hidden: true },
    { id: "no_shop_win", title: "Невозмутимость", desc: "Выиграть партию, не заходя в магазин до последнего хода.", icon: "🧘", rarity: "rare", metric: "noShopWin", target: 1, reward: 30, hidden: true },
    { id: "wins_3", title: "Стабильность", desc: "Выиграть 3 партии подряд.", icon: "🔥", rarity: "rare", metric: "winStreak", target: 3, reward: 50 },
    { id: "win_streak_10", title: "Серия побед", desc: "Выиграть 10 партий подряд.", icon: "⚡", rarity: "epic", metric: "winStreak", target: 10, reward: 100, titleReward: "Серийный победитель", frameClass: "frame-legend" },
    { id: "days_7", title: "Постоянный игрок", desc: "Сыграть 7 дней подряд.", icon: "📅", rarity: "rare", metric: "daysStreak", target: 7, reward: 40, badge: "📅" },
    { id: "games_50", title: "Марафонец", desc: "Сыграть 50 онлайн-партий.", icon: "🏃", rarity: "rare", metric: "games", target: 50, reward: 40 },
    { id: "games_100", title: "Ветеран", desc: "Сыграть 100 онлайн-партий.", icon: "🎖️", rarity: "epic", metric: "games", target: 100, reward: 80, titleReward: "Ветеран периметра", frameClass: "frame-legend" },
    { id: "first_elimination", title: "Охотник", desc: "Вывести соперника из игры.", icon: "☠️", rarity: "common", metric: "eliminations", target: 1, reward: 20 },
    { id: "eliminations_5", title: "Гроза соперников", desc: "Вывести 5 соперников из игры.", icon: "💀", rarity: "rare", metric: "eliminations", target: 5, reward: 60 },
    { id: "games_10", title: "Постоялец лобби", desc: "Сыграть 10 онлайн-партий.", icon: "🎮", rarity: "common", metric: "games", target: 10, reward: 40 }
  ];
  function accountKey(nick) { return String(nick || "").replace(/\s+/g, " ").trim().toLowerCase(); }
  function loadAccounts() {
    try { const raw = localStorage.getItem(ACCOUNTS_KEY); const data = raw ? JSON.parse(raw) : {}; return data && typeof data === "object" && !Array.isArray(data) ? data : {}; } catch (err) { return {}; }
  }
  function saveAccounts(accounts) { try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)); } catch (err) {} }
  function loadStats() {
    try { const raw = localStorage.getItem(STATS_KEY); const data = raw ? JSON.parse(raw) : {}; return data && typeof data === "object" && !Array.isArray(data) ? data : {}; } catch (err) { return {}; }
  }
  function ensureProgress(account, key) {
    if (!account.achievements || typeof account.achievements !== "object" || Array.isArray(account.achievements)) account.achievements = {};
    if (!account.achievementProgress || typeof account.achievementProgress !== "object" || Array.isArray(account.achievementProgress)) account.achievementProgress = {};
    const prog = account.achievementProgress;
    const st = loadStats()[key];
    if (st && typeof st === "object") {
      prog.games = Math.max(Number(prog.games) || 0, Number(st.games) || 0);
      prog.onlineGames = Math.max(Number(prog.onlineGames) || 0, Number(st.games) || 0);
      prog.wins = Math.max(Number(prog.wins) || 0, Number(st.wins) || 0);
      prog.eliminations = Math.max(Number(prog.eliminations) || 0, Number(st.eliminations) || 0);
    }
    return prog;
  }
  function checkAndUnlock(accounts, key, account, prog) {
    const unlocked = account.achievements;
    const newly = [];
    LIST.forEach(function (def) {
      if (unlocked[def.id]) return;
      const current = Number(prog[def.metric]) || 0;
      if (current >= def.target) {
        unlocked[def.id] = Date.now();
        newly.push(def);
        if (def.reward) account.coins = Math.max(0, Math.floor(Number(account.coins) || 0)) + def.reward;
        if (!account.activeReward && (def.titleReward || def.badge || def.frameClass)) account.activeReward = def.id;
      }
    });
    return newly;
  }
  function mutate(nick, fn) {
    const key = accountKey(nick);
    if (!key) return { account: null, newly: [], coins: 0 };
    const accounts = loadAccounts();
    let account = accounts[key] && typeof accounts[key] === "object" ? accounts[key] : { nick: String(nick).trim(), createdAt: Date.now() };
    if (!account.nick) account.nick = String(nick).trim();
    const prog = ensureProgress(account, key);
    if (typeof fn === "function") fn(prog, account);
    const newly = checkAndUnlock(accounts, key, account, prog);
    accounts[key] = account;
    saveAccounts(accounts);
    return { account: account, newly: newly, coins: newly.reduce(function (s, a) { return s + (Number(a.reward) || 0); }, 0) };
  }
  function bump(nick, metric, amount) {
    return mutate(nick, function (prog) {
      prog[metric] = Math.max(0, Number(prog[metric]) || 0) + (amount == null ? 1 : Number(amount) || 0);
    });
  }
  function setFlag(nick, metric) {
    return mutate(nick, function (prog) { prog[metric] = Math.max(1, Number(prog[metric]) || 0); });
  }
  function touchDay(nick) {
    const d = new Date();
    const today = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    return mutate(nick, function (prog, account) {
      if (!account.achievementDay) account.achievementDay = { last: "", streak: 0 };
      const info = account.achievementDay;
      if (info.last === today) { prog.daysStreak = Math.max(Number(prog.daysStreak) || 0, Number(info.streak) || 0); return; }
      const prev = new Date(info.last ? info.last + "T12:00:00" : 0);
      const cur = new Date(today + "T12:00:00");
      let consecutive = false;
      if (info.last) {
        const diff = Math.round((cur.getTime() - prev.getTime()) / 86400000);
        consecutive = diff === 1;
      }
      info.streak = consecutive ? (Number(info.streak) || 0) + 1 : 1;
      info.last = today;
      prog.daysStreak = Math.max(Number(prog.daysStreak) || 0, info.streak);
    });
  }
  function getStatus(nick) {
    const key = accountKey(nick);
    const accounts = loadAccounts();
    const account = accounts[key] && typeof accounts[key] === "object" ? accounts[key] : null;
    if (!account) return [];
    const prog = account.achievementProgress && typeof account.achievementProgress === "object" ? account.achievementProgress : {};
    const st = loadStats()[key] || {};
    const merged = Object.assign({}, prog);
    ["games", "wins", "eliminations"].forEach(function (m) { merged[m] = Math.max(Number(merged[m]) || 0, Number(st[m]) || 0); });
    const unlocked = account.achievements && typeof account.achievements === "object" ? account.achievements : {};
    return LIST.map(function (def) {
      const unlockedAt = Number(unlocked[def.id]) || 0;
      const current = unlockedAt ? def.target : Math.min(def.target, Math.max(0, Number(merged[def.metric]) || 0));
      return {
        def: def,
        unlocked: !!unlockedAt,
        unlockedAt: unlockedAt,
        current: current,
        target: def.target,
        pct: Math.max(0, Math.min(100, Math.round((current / def.target) * 100))),
        active: account.activeReward === def.id
      };
    });
  }
  function getActiveReward(nick) {
    const key = accountKey(nick);
    const accounts = loadAccounts();
    const acc = accounts[key];
    if (!acc || typeof acc !== "object" || !acc.activeReward) return null;
    const unlocked = acc.achievements && typeof acc.achievements === "object" ? acc.achievements : {};
    if (!unlocked[acc.activeReward]) return null;
    return LIST.find(function (d) { return d.id === acc.activeReward; }) || null;
  }
  function equipReward(nick, id) {
    const key = accountKey(nick);
    if (!key || !id) return false;
    const accounts = loadAccounts();
    const acc = accounts[key];
    if (!acc || typeof acc !== "object") return false;
    const unlocked = acc.achievements && typeof acc.achievements === "object" ? acc.achievements : {};
    if (!unlocked[id]) return false;
    const def = LIST.find(function (d) { return d.id === id; });
    if (!def || !(def.titleReward || def.badge || def.frameClass)) return false;
    if (acc.activeReward === id) delete acc.activeReward; else acc.activeReward = id;
    accounts[key] = acc;
    saveAccounts(accounts);
    return true;
  }
  function formatDate(ts) {
    if (!ts) return "";
    const d = new Date(Number(ts));
    if (isNaN(d.getTime())) return "";
    try { return d.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }); } catch (err) { return d.toLocaleDateString(); }
  }
  window.KubikiAchievements = {
    LIST: LIST, RARITY: RARITY,
    accountKey: accountKey,
    bump: bump, setFlag: setFlag, mutate: mutate, touchDay: touchDay,
    getStatus: getStatus, getActiveReward: getActiveReward, equipReward: equipReward, formatDate: formatDate
  };
})();
