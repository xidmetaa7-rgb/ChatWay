(function () {
  // Ждём инициализации Supabase (SB) и UI ChatWay
  const waitReady = setInterval(() => {
    if (window.SB && document.getElementById("chats") && document.getElementById("bApps")) {
      clearInterval(waitReady);
      initChatWaySocialGames();
    }
  }, 250);

  function initChatWaySocialGames() {
    const SB = window.SB;
    const esc = (s) =>
      String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    const L = () => localStorage.getItem("cw_lang") || "ru";
    const TXT = {
      ru: {
        all: "Все",
        chats: "Чаты",
        channels: "Каналы",
        games: "Игры",
        newChannel: "Создать канал",
        chTitle: "Название канала",
        chDesc: "Описание канала",
        pubCh: "Публичный канал (виден всем)",
        privCh: "Приватный канал (только по инвайт-коду)",
        create: "Создать",
        joinByCode: "Войти по коду / Найти канал",
        searchChPh: "Поиск публичных каналов или код CW-...",
        subscribe: "Подписаться",
        subscribed: "Вы подписаны",
        inviteCode: "Инвайт-код канала",
        copy: "Копировать",
        copied: "Скопировано!",
        postPh: "Опубликовать пост в канал…",
        onlyAdmin: "Публиковать посты может только владелец канала",
        views: "просм.",
        gamesHub: "Совместные игры (Онлайн)",
        domino: "Домино",
        draw: "Рисовалка",
        durak: "Дурак",
        inviteFriend: "Выбери друга для игры:",
        noFriends: "Сначала добавь друга по ID",
        yourTurn: "Твой ход",
        oppTurn: "Ход соперника",
        takeCard: "Взять",
        passTurn: "Бито / Пас",
        bazar: "Базар",
        clearCanvas: "Очистить",
        guessPh: "Угадай слово…",
        send: "Отправить",
        gameInviteSent: "Приглашение в игру отправлено!",
        joinGame: "🎮 Присоединиться к игре",
        win: "Победа! 🏆",
        lose: "Поражение 😅"
      },
      en: {
        all: "All",
        chats: "Chats",
        channels: "Channels",
        games: "Games",
        newChannel: "New Channel",
        chTitle: "Channel title",
        chDesc: "Channel description",
        pubCh: "Public channel (visible to everyone)",
        privCh: "Private channel (invite code only)",
        create: "Create",
        joinByCode: "Join by code / Find channel",
        searchChPh: "Search public channels or CW-... code",
        subscribe: "Subscribe",
        subscribed: "Subscribed",
        inviteCode: "Channel invite code",
        copy: "Copy",
        copied: "Copied!",
        postPh: "Publish a post to channel…",
        onlyAdmin: "Only channel owner can post",
        views: "views",
        gamesHub: "Multiplayer Games",
        domino: "Dominoes",
        draw: "Draw & Guess",
        durak: "Durak (Card Game)",
        inviteFriend: "Choose a friend to play:",
        noFriends: "Add a friend by ID first",
        yourTurn: "Your turn",
        oppTurn: "Opponent's turn",
        takeCard: "Take",
        passTurn: "Done / Pass",
        bazar: "Boneyard",
        clearCanvas: "Clear",
        guessPh: "Guess the word…",
        send: "Send",
        gameInviteSent: "Game invite sent!",
        joinGame: "🎮 Join Game",
        win: "You Win! 🏆",
        lose: "You Lost 😅"
      },
      az: {
        all: "Hamısı",
        chats: "Çatlar",
        channels: "Kanallar",
        games: "Oyunlar",
        newChannel: "Kanal yarat",
        chTitle: "Kanalın adı",
        chDesc: "Kanal haqqında",
        pubCh: "Açıq kanal (hamıya görünür)",
        privCh: "Özəl kanal (yalnız dəvət kodu ilə)",
        create: "Yarat",
        joinByCode: "Kodla qoşul / Kanal tap",
        searchChPh: "Açıq kanallar və ya CW-... kodu",
        subscribe: "Abunə ol",
        subscribed: "Abunəsiniz",
        inviteCode: "Dəvət kodu",
        copy: "Kopyala",
        copied: "Kopyalandı!",
        postPh: "Kanala paylaşım et…",
        onlyAdmin: "Yalnız kanal sahibi paylaşım edə bilər",
        views: "baxış",
        gamesHub: "Birgə oyunlar (Onlayn)",
        domino: "Domino",
        draw: "Rəsm oyunu",
        durak: "Durak",
        inviteFriend: "Oyun üçün dost seç:",
        noFriends: "Əvvəlcə ID ilə dost əlavə et",
        yourTurn: "Sənin gedişin",
        oppTurn: "Rəqibin gedişi",
        takeCard: "Götür",
        passTurn: "Keç / Bito",
        bazar: "Bazar",
        clearCanvas: "Təmizlə",
        guessPh: "Sözü tap…",
        send: "Göndər",
        gameInviteSent: "Oyun dəvəti göndərildi!",
        joinGame: "🎮 Oyuna qoşul",
        win: "Qələbə! 🏆",
        lose: "Məğlubiyyət 😅"
      },
      tr: {
        all: "Tümü",
        chats: "Sohbetler",
        channels: "Kanallar",
        games: "Oyunlar",
        newChannel: "Kanal Oluştur",
        chTitle: "Kanal adı",
        chDesc: "Kanal açıklaması",
        pubCh: "Herkese açık kanal",
        privCh: "Özel kanal (davet kodu ile)",
        create: "Oluştur",
        joinByCode: "Kodla katıl / Kanal bul",
        searchChPh: "Açık kanallar veya CW-... kodu",
        subscribe: "Abone ol",
        subscribed: "Abone olundu",
        inviteCode: "Davet kodu",
        copy: "Kopyala",
        copied: "Kopyalandı!",
        postPh: "Kanala gönderi paylaş…",
        onlyAdmin: "Yalnızca kanal sahibi paylaşım yapabilir",
        views: "görüntüleme",
        gamesHub: "Ortak Oyunlar (Çevrimiçi)",
        domino: "Domino",
        draw: "Çizim Oyunu",
        durak: "Durak",
        inviteFriend: "Oyun için arkadaş seç:",
        noFriends: "Önce ID ile arkadaş ekle",
        yourTurn: "Senin sıran",
        oppTurn: "Rakibin sırası",
        takeCard: "Çek",
        passTurn: "Pas / Tamam",
        bazar: "Taş çek",
        clearCanvas: "Temizle",
        guessPh: "Kelimeyi tahmin et…",
        send: "Gönder",
        gameInviteSent: "Oyun daveti gönderildi!",
        joinGame: "🎮 Oyuna Katıl",
        win: "Kazandın! 🏆",
        lose: "Kaybettin 😅"
      },
      ar: {
        all: "الكل",
        chats: "الدردشات",
        channels: "القنوات",
        games: "الألعاب",
        newChannel: "إنشاء قناة",
        chTitle: "اسم القناة",
        chDesc: "وصف القناة",
        pubCh: "قناة عامة (مرئية للجميع)",
        privCh: "قناة خاصة (برمز الدعوة فقط)",
        create: "إنشاء",
        joinByCode: "انضمام برمز / بحث",
        searchChPh: "ابحث عن قناة عامة أو رمز CW-...",
        subscribe: "اشتراك",
        subscribed: "مشترك",
        inviteCode: "رمز دعوة القناة",
        copy: "نسخ",
        copied: "تم النسخ!",
        postPh: "انشر منشوراً في القناة…",
        onlyAdmin: "مالك القناة فقط يمكنه النشر",
        views: "مشاهدة",
        gamesHub: "ألعاب جماعية (أونلاين)",
        domino: "دومينو",
        draw: "لعبة الرسم",
        durak: "دوراك",
        inviteFriend: "اختر صديقاً للعب:",
        noFriends: "أضف صديقاً أولاً",
        yourTurn: "دورك",
        oppTurn: "دور الخصم",
        takeCard: "اسحب",
        passTurn: "تم / تمرير",
        bazar: "السوق",
        clearCanvas: "مسح",
        guessPh: "خمّن الكلمة…",
        send: "إرسال",
        gameInviteSent: "تم إرسال دعوة اللعب!",
        joinGame: "🎮 انضم للعبة",
        win: "فوز! 🏆",
        lose: "خسارة 😅"
      }
    };
    const tr = (k) => (TXT[L()] || TXT.ru)[k] || TXT.ru[k] || k;

    // Стили для каналов и игрового стола
    const st = document.createElement("style");
    st.textContent = `
      .cw-seg-tabs{display:flex;gap:4px;padding:6px 12px 2px}
      .cw-seg-tabs button{flex:1;padding:6px 8px;border-radius:14px;font-size:12.5px;font-weight:600;background:var(--sch);color:var(--t2);transition:.2s}
      .cw-seg-tabs button.on{background:var(--p);color:var(--op)}
      .cw-ch-banner{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;margin:6px 12px 0;border-radius:16px;background:color-mix(in srgb,var(--p) 12%,var(--sc));border:1px solid var(--ol);font-size:12.5px}
      .cw-ch-post{max-width:92%!important;width:92%;align-self:center!important;border-radius:20px!important;background:var(--sc)!important;border:1.5px solid color-mix(in srgb,var(--p) 35%,var(--ol))!important;padding:12px 14px!important}
      .cw-ch-post .ch-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:var(--p);margin-bottom:6px}
      .cw-ch-meta{display:flex;align-items:center;justify-content:space-between;margin-top:8px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--ol) 40%,transparent);font-size:11.5px;color:var(--t2)}
      .cw-ch-reacts{display:flex;gap:6px}
      .cw-ch-reacts button{background:var(--sch);padding:2px 8px;border-radius:999px;font-size:12px}
      #cwGameModal{position:fixed;inset:0;background:var(--s);z-index:25;display:none;flex-direction:column}
      .gm-top{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--sc);border-bottom:1px solid var(--ol)}
      .gm-body{flex:1;display:flex;flex-direction:column;overflow:auto;padding:12px;gap:10px}
      .dom-board{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:16px;min-height:150px;border-radius:20px;background:radial-gradient(circle,#1b5e20,#0d3b12);color:#fff;border:2px solid #2e7d32}
      .dom-tile{display:inline-flex;align-items:center;background:#fff;color:#111;border-radius:8px;font-weight:800;font-size:16px;box-shadow:0 3px 8px #0005;border:1.5px solid #ccc;overflow:hidden;cursor:pointer;transition:transform .15s}
      .dom-tile:hover{transform:translateY(-3px)}
      .dom-half{padding:8px 10px;min-width:30px;text-align:center}
      .dom-half:first-child{border-right:1.5px solid #999}
      .dom-hand{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:10px;background:var(--sc);border-radius:18px}
      .durak-table{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;min-height:170px;padding:16px;border-radius:20px;background:radial-gradient(circle,#004d40,#00251a);color:#fff}
      .card-pair{display:flex;flex-direction:column;align-items:center;gap:4px;background:#ffffff14;padding:6px;border-radius:12px}
      .p-card{background:#fff;color:#111;border-radius:10px;padding:10px 12px;min-width:52px;text-align:center;font-weight:800;font-size:16px;box-shadow:0 4px 10px #0005;cursor:pointer;border:1.5px solid #ddd;transition:transform .15s}
      .p-card.red{color:#d32f2f}
      .p-card:hover{transform:translateY(-4px)}
      .draw-wrap{flex:1;display:flex;flex-direction:column;gap:8px}
      #cwDrawCanvas{width:100%;height:320px;background:#fff;border-radius:18px;border:2px solid var(--ol);touch-action:none;cursor:crosshair}
      .draw-tools{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .col-dot{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #0004}
    `;
    document.head.appendChild(st);

    // =========================================================================
    // 1. КАНАЛЫ (ПУБЛИЧНЫЕ И ПРИВАТНЫЕ)
    // =========================================================================
    // Храним метаданные каналов в Storage: _global/channels.json + используем существующие group chats с префиксом [CH]
    let channelRegistry = {}; // { [chatId]: { id, title, desc, isPublic, code, ownerId, ownerName, subsCount } }
    let listFilter = "all"; // all | chats | channels

    async function loadChannelRegistry() {
      try {
        const { data } = SB.storage.from("files").getPublicUrl("_global/channels.json");
        if (data && data.publicUrl) {
          const r = await fetch(data.publicUrl + "?t=" + Date.now(), { cache: "no-store" });
          if (r.ok) {
            channelRegistry = (await r.json()) || {};
            localStorage.setItem("cw_channels_reg", JSON.stringify(channelRegistry));
            return;
          }
        }
      } catch (e) {}
      channelRegistry = JSON.parse(localStorage.getItem("cw_channels_reg") || "{}");
    }

    async function saveChannelRegistry() {
      localStorage.setItem("cw_channels_reg", JSON.stringify(channelRegistry));
      try {
        const blob = new Blob([JSON.stringify(channelRegistry)], { type: "application/json" });
        await SB.storage.from("files").upload("_global/channels.json", blob, {
          upsert: true,
          contentType: "application/json"
        });
      } catch (e) {}
    }

    function genInviteCode() {
      return "CW-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    }

    // Встраиваем вкладки Все / Чаты / Каналы + кнопку управления каналами
    function mountChannelTabs() {
      const side = document.querySelector(".side");
      const listEl = document.getElementById("chats");
      if (!side || !listEl || document.getElementById("cwSegTabs")) return;

      const tabs = document.createElement("div");
      tabs.id = "cwSegTabs";
      tabs.className = "cw-seg-tabs";
      tabs.innerHTML = `
        <button data-f="all" class="on">${tr("all")}</button>
        <button data-f="chats">${tr("chats")}</button>
        <button data-f="channels">📢 ${tr("channels")}</button>
        <button id="bChHub" title="${tr("newChannel")}" style="flex:none;padding:6px 10px">➕📢</button>
      `;
      side.insertBefore(tabs, listEl);

      tabs.querySelectorAll("[data-f]").forEach((btn) => {
        btn.onclick = () => {
          listFilter = btn.dataset.f;
          tabs.querySelectorAll("[data-f]").forEach((b) => b.classList.toggle("on", b === btn));
          filterChatRows();
        };
      });

      document.getElementById("bChHub").onclick = openChannelsModal;
    }

    function filterChatRows() {
      const listEl = document.getElementById("chats");
      if (!listEl) return;
      listEl.querySelectorAll(".row").forEach((row) => {
        const cid = row.dataset.id;
        const isCh = Boolean(channelRegistry[cid]);
        if (isCh) {
          const nEl = row.querySelector(".n");
          if (nEl && !nEl.dataset.chStyled) {
            const meta = channelRegistry[cid];
            nEl.innerHTML = `${meta.isPublic ? "📢" : "🔒"} ${esc(meta.title)}`;
            nEl.dataset.chStyled = "1";
          }
        }
        if (listFilter === "all") row.style.display = "";
        else if (listFilter === "channels") row.style.display = isCh ? "" : "none";
        else row.style.display = !isCh ? "" : "none";
      });
    }

    async function openChannelsModal() {
      await loadChannelRegistry();
      const pubList = Object.values(channelRegistry).filter((c) => c.isPublic);
      const d = document.getElementById("dlg");
      d.innerHTML = `
        <h2 style="margin:0 0 8px">📢 ${tr("channels")}</h2>
        <div class="tabs">
          <button id="tabChFind" class="on">🔍 ${tr("joinByCode")}</button>
          <button id="tabChNew">➕ ${tr("newChannel")}</button>
        </div>

        <div id="chFindPane">
          <input class="f" id="chSearchInp" placeholder="${tr("searchChPh")}">
          <div id="chPubList" style="max-height:240px;overflow:auto;margin-top:6px">
            ${
              pubList.length
                ? pubList
                    .map(
                      (c) => `
              <div class="mod-row">
                <div style="min-width:0;flex:1">
                  <b>📢 ${esc(c.title)}</b>
                  <span>${esc(c.desc || "")} · 👤 ${esc(c.ownerName || "")}</span>
                </div>
                <button class="btn" data-join-ch="${esc(c.id)}" style="padding:6px 12px;font-size:12px">${tr("subscribe")}</button>
              </div>`
                    )
                    .join("")
                : `<div class="sub" style="padding:12px;text-align:center">Публичных каналов пока нет</div>`
            }
          </div>
        </div>

        <div id="chNewPane" style="display:none">
          <input class="f" id="newChTitle" maxlength="50" placeholder="${tr("chTitle")}">
          <textarea class="f" id="newChDesc" rows="2" maxlength="180" placeholder="${tr("chDesc")}"></textarea>
          <div class="tabs">
            <button id="chTypePub" class="on">🌍 ${tr("pubCh")}</button>
            <button id="chTypePriv">🔒 ${tr("privCh")}</button>
          </div>
          <div class="acts">
            <button class="btn" id="btnCreateCh">${tr("create")}</button>
          </div>
        </div>

        <div class="acts"><button class="txt" id="no">✕</button></div>
      `;
      d.showModal();
      d.querySelector("#no").onclick = () => d.close();

      let isPub = true;
      document.getElementById("tabChFind").onclick = () => {
        document.getElementById("tabChFind").classList.add("on");
        document.getElementById("tabChNew").classList.remove("on");
        document.getElementById("chFindPane").style.display = "block";
        document.getElementById("chNewPane").style.display = "none";
      };
      document.getElementById("tabChNew").onclick = () => {
        document.getElementById("tabChNew").classList.add("on");
        document.getElementById("tabChFind").classList.remove("on");
        document.getElementById("chNewPane").style.display = "block";
        document.getElementById("chFindPane").style.display = "none";
      };
      document.getElementById("chTypePub").onclick = () => {
        isPub = true;
        document.getElementById("chTypePub").classList.add("on");
        document.getElementById("chTypePriv").classList.remove("on");
      };
      document.getElementById("chTypePriv").onclick = () => {
        isPub = false;
        document.getElementById("chTypePriv").classList.add("on");
        document.getElementById("chTypePub").classList.remove("on");
      };

      // Поиск публичных каналов или ввод приватного инвайт-кода CW-XXXXXX
      const sInp = document.getElementById("chSearchInp");
      sInp.oninput = () => {
        const q = sInp.value.trim().toLowerCase();
        const matches = Object.values(channelRegistry).filter(
          (c) => (c.isPublic && c.title.toLowerCase().includes(q)) || (c.code && c.code.toLowerCase() === q)
        );
        document.getElementById("chPubList").innerHTML = matches
          .map(
            (c) => `
          <div class="mod-row">
            <div style="min-width:0;flex:1">
              <b>${c.isPublic ? "📢" : "🔒"} ${esc(c.title)}</b>
              <span>${esc(c.desc || "")}</span>
            </div>
            <button class="btn" data-join-ch="${esc(c.id)}" style="padding:6px 12px;font-size:12px">${tr("subscribe")}</button>
          </div>`
          )
          .join("");
        bindJoinButtons();
      };

      async function subscribeToChannel(chatId) {
        const { data: sess } = await SB.auth.getSession();
        const myId = sess?.session?.user?.id;
        if (!myId) return;
        await SB.from("chat_members").upsert({ chat_id: chatId, user_id: myId }, { onConflict: "chat_id,user_id" });
        d.close();
        location.reload();
      }

      function bindJoinButtons() {
        d.querySelectorAll("[data-join-ch]").forEach((btn) => {
          btn.onclick = () => subscribeToChannel(btn.dataset.joinCh);
        });
      }
      bindJoinButtons();

      // Создание нового публичного или приватного канала
      document.getElementById("btnCreateCh").onclick = async () => {
        const title = document.getElementById("newChTitle").value.trim();
        const desc = document.getElementById("newChDesc").value.trim();
        if (!title) return;
        const { data: sess } = await SB.auth.getSession();
        const myId = sess?.session?.user?.id;
        const { data: meProf } = await SB.from("profiles").select("name").eq("id", myId).single();

        const r = await SB.rpc("create_group", { p_title: title, p_codes: [] });
        if (r.error) return alert(r.error.message);
        const newChatId = r.data;
        const code = genInviteCode();

        channelRegistry[newChatId] = {
          id: newChatId,
          title,
          desc,
          isPublic: isPub,
          code,
          ownerId: myId,
          ownerName: meProf?.name || "Admin",
          createdAt: Date.now()
        };
        await saveChannelRegistry();
        d.close();
        location.reload();
      };
    }

    // Оформление открытого канала: шапка с инвайт-кодом, посты во всю ширину и запрет ввода для подписчиков
    async function enhanceActiveChannelView() {
      const mainEl = document.getElementById("main");
      const activeRow = document.querySelector("#chats .row.on");
      if (!mainEl || !activeRow) return;
      const cid = activeRow.dataset.id;
      const ch = channelRegistry[cid];
      if (!ch) return;

      const { data: sess } = await SB.auth.getSession();
      const myId = sess?.session?.user?.id;
      const isOwner = ch.ownerId === myId;

      if (!document.getElementById("cwChBanner")) {
        const topEl = mainEl.querySelector(".top");
        if (topEl) {
          const banner = document.createElement("div");
          banner.id = "cwChBanner";
          banner.className = "cw-ch-banner";
          banner.innerHTML = `
            <div>${ch.isPublic ? "🌍" : "🔒"} <b>${esc(ch.title)}</b> · ${tr("inviteCode")}: <code>${esc(ch.code)}</code></div>
            <button class="txt" id="cwCopyChCode" style="padding:3px 8px;font-size:12px">📋 ${tr("copy")}</button>
          `;
          topEl.insertAdjacentElement("afterend", banner);
          document.getElementById("cwCopyChCode").onclick = () => {
            navigator.clipboard?.writeText(ch.code);
            document.getElementById("cwCopyChCode").textContent = "✅ " + tr("copied");
          };
        }
      }

      // Превращаем сообщения в посты канала с просмотрами и реакциями
      mainEl.querySelectorAll("#ms .m").forEach((msgEl, i) => {
        if (msgEl.classList.contains("cw-ch-post")) return;
        msgEl.classList.add("cw-ch-post");
        const views = 12 + i * 3;
        const meta = document.createElement("div");
        meta.className = "cw-ch-meta";
        meta.innerHTML = `
          <div class="cw-ch-reacts">
            <button type="button" onclick="this.textContent='❤️ '+(parseInt(this.textContent.replace(/\\D/g,'')||0)+1)">❤️ 1</button>
            <button type="button" onclick="this.textContent='🔥 '+(parseInt(this.textContent.replace(/\\D/g,'')||0)+1)">🔥 1</button>
            <button type="button" onclick="this.textContent='👍 '+(parseInt(this.textContent.replace(/\\D/g,'')||0)+1)">👍 1</button>
          </div>
          <span>👁️ ${views} ${tr("views")}</span>
        `;
        msgEl.appendChild(meta);
      });

      // Если пользователь не владелец канала — скрываем поле ввода
      const barEl = document.getElementById("bar");
      if (barEl && !isOwner) {
        barEl.innerHTML = `<div class="blk" style="font-size:13px">🔇 ${tr("onlyAdmin")}</div>`;
      } else if (barEl && isOwner) {
        const tx = barEl.querySelector("#tx");
        if (tx) tx.placeholder = tr("postPh");
      }
    }

    // =========================================================================
    // 2. СОВМЕСТНЫЕ ИГРЫ В РЕАЛЬНОМ ВРЕМЕНИ: ДОМИНО, РИСОВАЛКА, ДУРАК
    // =========================================================================
    const gameModal = document.createElement("div");
    gameModal.id = "cwGameModal";
    gameModal.innerHTML = `
      <div class="gm-top">
        <button class="ic" id="bGmClose">←</button>
        <b id="gmTitle" style="font-size:17px;flex:1">🎮 Game</b>
        <span id="gmStatus" class="saver-pill">ONLINE</span>
      </div>
      <div class="gm-body" id="gmBody"></div>
    `;
    document.body.appendChild(gameModal);

    let activeGameCh = null;
    document.getElementById("bGmClose").onclick = () => {
      gameModal.style.display = "none";
      if (activeGameCh) {
        SB.removeChannel(activeGameCh);
        activeGameCh = null;
      }
    };

    // Добавляем плитку «🎮 Игры» в хаб приложений (#bApps)
    const bApps = document.getElementById("bApps");
    bApps.addEventListener("click", () => {
      setTimeout(() => {
        const grid = document.querySelector("#dlg .apps-grid");
        if (!grid || document.getElementById("appGamesHub")) return;
        const tile = document.createElement("button");
        tile.id = "appGamesHub";
        tile.className = "app-tile";
        tile.innerHTML = `<div class="app-ico">🎮</div><div class="app-name">${tr("games")}</div><span class="app-tag ok">3 PLAY</span>`;
        tile.onclick = () => {
          document.getElementById("dlg").close();
          openGamesLauncher();
        };
        grid.insertBefore(tile, grid.firstChild);
      }, 30);
    });

    function openGamesLauncher() {
      const d = document.getElementById("dlg");
      d.innerHTML = `
        <h2 style="margin:0 0 8px">🎮 ${tr("gamesHub")}</h2>
        <div class="apps-grid">
          <button class="app-tile" data-gm="domino"><div class="app-ico">🁣</div><div class="app-name">${tr("domino")}</div></button>
          <button class="app-tile" data-gm="draw"><div class="app-ico">🎨</div><div class="app-name">${tr("draw")}</div></button>
          <button class="app-tile" data-gm="durak"><div class="app-ico">🃏</div><div class="app-name">${tr("durak")}</div></button>
        </div>
        <div class="acts"><button class="txt" id="no">✕</button></div>
      `;
      d.showModal();
      d.querySelector("#no").onclick = () => d.close();
      d.querySelectorAll("[data-gm]").forEach((btn) => {
        btn.onclick = () => {
          const gameType = btn.dataset.gm;
          d.close();
          pickFriendForGame(gameType);
        };
      });
    }

    async function pickFriendForGame(gameType) {
      const { data: sess } = await SB.auth.getSession();
      const myId = sess?.session?.user?.id;
      const roomId = "gm_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);

      // Если сейчас открыт личный чат — сразу отправляем приглашение собеседнику
      const activeRow = document.querySelector("#chats .row.on");
      if (activeRow && !channelRegistry[activeRow.dataset.id]) {
        const cid = activeRow.dataset.id;
        await SB.from("messages").insert({
          chat_id: cid,
          kind: "t",
          body: `🎮 ${tr(gameType)} — ${tr("joinGame")} #CW_GAME:${gameType}:${roomId}`
        });
        startMultiplayerGame(gameType, roomId, true, myId);
        return;
      }

      // Иначе запускаем локально/соло-комнату с кодом
      startMultiplayerGame(gameType, roomId, true, myId);
    }

    // Перехват ссылок-приглашений #CW_GAME:type:roomId в ленте сообщений
    function bindGameInviteLinks() {
      document.querySelectorAll("#ms .m").forEach((m) => {
        if (m.dataset.gmParsed) return;
        const txt = m.textContent || "";
        const match = txt.match(/#CW_GAME:(domino|draw|durak):(gm_[a-zA-Z0-9_]+)/);
        if (match) {
          m.dataset.gmParsed = "1";
          const [, gType, rId] = match;
          const btn = document.createElement("button");
          btn.className = "btn";
          btn.style.cssText = "display:block;margin-top:6px;padding:7px 14px;font-size:13px";
          btn.textContent = `${tr("joinGame")} (${tr(gType)})`;
          btn.onclick = async () => {
            const { data: sess } = await SB.auth.getSession();
            startMultiplayerGame(gType, rId, false, sess?.session?.user?.id);
          };
          m.appendChild(btn);
        }
      });
    }

    function startMultiplayerGame(gameType, roomId, isHost, myId) {
      gameModal.style.display = "flex";
      document.getElementById("gmTitle").textContent = "🎮 " + tr(gameType);
      if (activeGameCh) SB.removeChannel(activeGameCh);

      const ch = SB.channel("game:" + roomId, { config: { broadcast: { self: true } } });
      activeGameCh = ch;

      if (gameType === "domino") setupDominoGame(ch, isHost, myId);
      else if (gameType === "draw") setupDrawGame(ch, isHost, myId);
      else if (gameType === "durak") setupDurakGame(ch, isHost, myId);
    }

    // --- ИГРА 1: ДОМИНО (28 костей 0-6, базар, стыковка слева/справа) ---
    function setupDominoGame(ch, isHost, myId) {
      const body = document.getElementById("gmBody");
      let state = {
        board: [],
        bazar: [],
        hands: {},
        turn: isHost ? myId : null
      };

      if (isHost) {
        const deck = [];
        for (let i = 0; i <= 6; i++) for (let j = i; j <= 6; j++) deck.push([i, j]);
        deck.sort(() => Math.random() - 0.5);
        state.hands[myId] = deck.splice(0, 7);
        state.bazar = deck;
      }

      const render = () => {
        const myHand = state.hands[myId] || [];
        const myTurn = !state.turn || state.turn === myId;
        document.getElementById("gmStatus").textContent = myTurn ? tr("yourTurn") : tr("oppTurn");

        body.innerHTML = `
          <div class="dom-board">
            ${
              state.board.length
                ? state.board
                    .map((t) => `<div class="dom-tile"><div class="dom-half">${t[0]}</div><div class="dom-half">${t[1]}</div></div>`)
                    .join("")
                : `<span style="opacity:.75">🁣 Положите первую кость</span>`
            }
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span>${tr("bazar")}: <b>${state.bazar.length}</b></span>
            <button class="btn" id="domDraw" style="padding:7px 14px;font-size:13px" ${state.bazar.length ? "" : "disabled"}>➕ ${tr("bazar")}</button>
          </div>
          <div class="dom-hand">
            ${myHand
              .map(
                (t, idx) =>
                  `<button class="dom-tile" data-idx="${idx}"><div class="dom-half">${t[0]}</div><div class="dom-half">${t[1]}</div></button>`
              )
              .join("")}
          </div>
        `;

        document.getElementById("domDraw").onclick = () => {
          if (!state.bazar.length) return;
          const tile = state.bazar.pop();
          state.hands[myId] = state.hands[myId] || [];
          state.hands[myId].push(tile);
          ch.send({ type: "broadcast", event: "state", payload: state });
        };

        body.querySelectorAll("[data-idx]").forEach((btn) => {
          btn.onclick = () => {
            const idx = +btn.dataset.idx;
            const tile = myHand[idx];
            if (!state.board.length) {
              state.board.push(tile);
              myHand.splice(idx, 1);
            } else {
              const leftEnd = state.board[0][0];
              const rightEnd = state.board[state.board.length - 1][1];
              if (tile[1] === leftEnd) {
                state.board.unshift(tile);
                myHand.splice(idx, 1);
              } else if (tile[0] === leftEnd) {
                state.board.unshift([tile[1], tile[0]]);
                myHand.splice(idx, 1);
              } else if (tile[0] === rightEnd) {
                state.board.push(tile);
                myHand.splice(idx, 1);
              } else if (tile[1] === rightEnd) {
                state.board.push([tile[1], tile[0]]);
                myHand.splice(idx, 1);
              } else {
                return;
              }
            }
            const otherId = Object.keys(state.hands).find((id) => id !== myId);
            if (otherId) state.turn = otherId;
            if (!myHand.length) alert(tr("win"));
            ch.send({ type: "broadcast", event: "state", payload: state });
          };
        });
      };

      ch.on("broadcast", { event: "state" }, ({ payload }) => {
        state = payload;
        if (!state.hands[myId] && state.bazar.length >= 7) {
          state.hands[myId] = state.bazar.splice(0, 7);
          ch.send({ type: "broadcast", event: "state", payload: state });
          return;
        }
        render();
      }).subscribe((s) => {
        if (s === "SUBSCRIBED") render();
      });
    }

    // --- ИГРА 2: СОВМЕСТНАЯ РИСОВАЛКА (Live Canvas + Угадывание слов) ---
    function setupDrawGame(ch, isHost, myId) {
      const WORDS = ["Солнце", "Ракета", "Кот", "Машина", "Гитара", "Пицца", "Замок", "Самолёт", "Дракон", "Космос"];
      const secretWord = WORDS[Math.floor(Math.random() * WORDS.length)];
      const body = document.getElementById("gmBody");

      body.innerHTML = `
        <div class="draw-wrap">
          ${isHost ? `<div class="saver-pill" style="font-size:13px;padding:6px 12px">🎯 Слово: <b>${secretWord}</b></div>` : ""}
          <canvas id="cwDrawCanvas" width="600" height="320"></canvas>
          <div class="draw-tools">
            <button class="col-dot" data-c="#111111" style="background:#111111"></button>
            <button class="col-dot" data-c="#e53935" style="background:#e53935"></button>
            <button class="col-dot" data-c="#fdd835" style="background:#fdd835"></button>
            <button class="col-dot" data-c="#1e88e5" style="background:#1e88e5"></button>
            <button class="col-dot" data-c="#43a047" style="background:#43a047"></button>
            <button class="txt" id="drClear">🗑️ ${tr("clearCanvas")}</button>
          </div>
          <div style="display:flex;gap:6px">
            <input class="f" id="drGuessInp" style="margin:0" placeholder="${tr("guessPh")}">
            <button class="btn" id="drGuessBtn">${tr("send")}</button>
          </div>
          <div id="drChat" style="max-height:110px;overflow:auto;font-size:13px"></div>
        </div>
      `;

      const cv = document.getElementById("cwDrawCanvas");
      const ctx = cv.getContext("2d");
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      let color = "#111111";
      let drawing = false;
      let prevPt = null;

      body.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => (color = b.dataset.c)));

      const getPos = (e) => {
        const r = cv.getBoundingClientRect();
        return {
          x: ((e.clientX - r.left) / r.width) * cv.width,
          y: ((e.clientY - r.top) / r.height) * cv.height
        };
      };

      const drawSeg = (p1, p2, col) => {
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      };

      cv.onpointerdown = (e) => {
        drawing = true;
        prevPt = getPos(e);
      };
      cv.onpointermove = (e) => {
        if (!drawing) return;
        const curPt = getPos(e);
        drawSeg(prevPt, curPt, color);
        ch.send({ type: "broadcast", event: "stroke", payload: { p1: prevPt, p2: curPt, color } });
        prevPt = curPt;
      };
      window.addEventListener("pointerup", () => (drawing = false));

      document.getElementById("drClear").onclick = () => {
        ctx.clearRect(0, 0, cv.width, cv.height);
        ch.send({ type: "broadcast", event: "clear", payload: {} });
      };

      document.getElementById("drGuessBtn").onclick = () => {
        const val = document.getElementById("drGuessInp").value.trim();
        if (!val) return;
        document.getElementById("drGuessInp").value = "";
        ch.send({ type: "broadcast", event: "guess", payload: { text: val } });
      };

      ch.on("broadcast", { event: "stroke" }, ({ payload }) => drawSeg(payload.p1, payload.p2, payload.color))
        .on("broadcast", { event: "clear" }, () => ctx.clearRect(0, 0, cv.width, cv.height))
        .on("broadcast", { event: "guess" }, ({ payload }) => {
          const log = document.getElementById("drChat");
          const ok = isHost && payload.text.toLowerCase() === secretWord.toLowerCase();
          log.innerHTML += `<div>💬 ${esc(payload.text)} ${ok ? "🎉 <b>УГАДАЛ!</b>" : ""}</div>`;
          log.scrollTop = log.scrollHeight;
        })
        .subscribe();
    }

    // --- ИГРА 3: ДУРАК (36 карт, козырь, атака и отбой) ---
    function setupDurakGame(ch, isHost, myId) {
      const SUITS = ["♠", "♣", "♥", "♦"];
      const RANKS = [
        { r: 6, l: "6" },
        { r: 7, l: "7" },
        { r: 8, l: "8" },
        { r: 9, l: "9" },
        { r: 10, l: "10" },
        { r: 11, l: "J" },
        { r: 12, l: "Q" },
        { r: 13, l: "K" },
        { r: 14, l: "A" }
      ];
      const body = document.getElementById("gmBody");

      let state = {
        deck: [],
        trump: "♠",
        table: [], // [{ atk, def }]
        hands: {},
        attacker: isHost ? myId : null
      };

      if (isHost) {
        const d = [];
        SUITS.forEach((s) => RANKS.forEach((rk) => d.push({ s, r: rk.r, l: rk.l })));
        d.sort(() => Math.random() - 0.5);
        state.trump = d[d.length - 1].s;
        state.hands[myId] = d.splice(0, 6);
        state.deck = d;
      }

      const canBeat = (atk, def, trump) => {
        if (def.s === atk.s && def.r > atk.r) return true;
        if (def.s === trump && atk.s !== trump) return true;
        return false;
      };

      const render = () => {
        const myCards = state.hands[myId] || [];
        const isAttacker = state.attacker === myId;
        document.getElementById("gmStatus").textContent = `Козырь: ${state.trump} · Колода: ${state.deck.length}`;

        body.innerHTML = `
          <div class="durak-table">
            ${
              state.table.length
                ? state.table
                    .map(
                      (pair) => `
              <div class="card-pair">
                <div class="p-card ${pair.atk.s === "♥" || pair.atk.s === "♦" ? "red" : ""}">${pair.atk.l}${pair.atk.s}</div>
                ${
                  pair.def
                    ? `<div class="p-card ${pair.def.s === "♥" || pair.def.s === "♦" ? "red" : ""}">${pair.def.l}${pair.def.s}</div>`
                    : `<span style="font-size:11px;opacity:.7">?</span>`
                }
              </div>`
                    )
                    .join("")
                : `<span style="opacity:.75">🃏 Стол пуст (${isAttacker ? tr("yourTurn") : tr("oppTurn")})</span>`
            }
          </div>
          <div style="display:flex;gap:8px;justify-content:center">
            <button class="btn" id="dkPass" style="padding:8px 16px;font-size:13px">✅ ${tr("passTurn")}</button>
            <button class="txt" id="dkTake" style="font-size:13px">📥 ${tr("takeCard")}</button>
          </div>
          <div class="dom-hand">
            ${myCards
              .map(
                (c, i) =>
                  `<button class="p-card ${c.s === "♥" || c.s === "♦" ? "red" : ""}" data-ci="${i}">${c.l}${c.s}</button>`
              )
              .join("")}
          </div>
        `;

        // Добор карт до 6 из колоды
        const refillHands = () => {
          Object.keys(state.hands).forEach((pid) => {
            while (state.hands[pid].length < 6 && state.deck.length) {
              state.hands[pid].push(state.deck.shift());
            }
          });
        };

        // Бито (очистить стол и передать ход)
        document.getElementById("dkPass").onclick = () => {
          if (!state.table.length) return;
          state.table = [];
          refillHands();
          const otherId = Object.keys(state.hands).find((id) => id !== myId);
          if (otherId) state.attacker = otherId;
          ch.send({ type: "broadcast", event: "durak", payload: state });
        };

        // Взять карты со стола
        document.getElementById("dkTake").onclick = () => {
          if (!state.table.length) return;
          state.table.forEach((p) => {
            myCards.push(p.atk);
            if (p.def) myCards.push(p.def);
          });
          state.table = [];
          refillHands();
          const otherId = Object.keys(state.hands).find((id) => id !== myId);
          if (otherId) state.attacker = otherId;
          ch.send({ type: "broadcast", event: "durak", payload: state });
        };

        // Ход или защита картой
        body.querySelectorAll("[data-ci]").forEach((btn) => {
          btn.onclick = () => {
            const idx = +btn.dataset.ci;
            const card = myCards[idx];
            const openPair = state.table.find((p) => !p.def);

            if (!openPair) {
              // Атака / подкидывание
              if (state.table.length) {
                const ranksOnTable = new Set();
                state.table.forEach((p) => {
                  ranksOnTable.add(p.atk.r);
                  if (p.def) ranksOnTable.add(p.def.r);
                });
                if (!ranksOnTable.has(card.r)) return;
              }
              state.table.push({ atk: card, def: null });
              myCards.splice(idx, 1);
            } else {
              // Отбиваемся от открытой карты
              if (!canBeat(openPair.atk, card, state.trump)) return;
              openPair.def = card;
              myCards.splice(idx, 1);
            }

            if (!myCards.length && !state.deck.length) alert(tr("win"));
            ch.send({ type: "broadcast", event: "durak", payload: state });
          };
        });
      };

      ch.on("broadcast", { event: "durak" }, ({ payload }) => {
        state = payload;
        if (!state.hands[myId] && state.deck.length >= 6) {
          state.hands[myId] = state.deck.splice(0, 6);
          ch.send({ type: "broadcast", event: "durak", payload: state });
          return;
        }
        render();
      }).subscribe((s) => {
        if (s === "SUBSCRIBED") render();
      });
    }

    // =========================================================================
    // Инициализация наблюдателей за DOM
    // =========================================================================
    loadChannelRegistry().then(() => {
      mountChannelTabs();
      filterChatRows();
    });

    const appObserver = new MutationObserver(() => {
      mountChannelTabs();
      filterChatRows();
      enhanceActiveChannelView();
      bindGameInviteLinks();
    });
    appObserver.observe(document.getElementById("app"), { childList: true, subtree: true });
  }
})();
