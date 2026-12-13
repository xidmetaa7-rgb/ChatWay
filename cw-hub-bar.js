(function () {
  const STYLE_ID = "cw-hub-bar-style";
  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = `
      .cw-input-wrap {
        display: flex;
        align-items: center;
        flex: 1;
        min-width: 0;
        order: 1;
        padding-left: 6px;
      }
      .cw-input-wrap input[type="text"] {
        width: 100%;
        min-width: 0;
        flex: 1;
      }
      .cw-hub-cluster {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        flex-direction: row-reverse;
        order: 2;
        gap: 4px;
        flex: none;
        position: relative;
      }
      .cw-hub-drawer {
        display: none;
        flex-direction: row;
        align-items: center;
        gap: 4px;
        padding: 2px 6px;
        border-radius: 999px;
        background: var(--sch);
        border: 1px solid var(--ol);
      }
      .cw-hub-drawer.open {
        display: flex;
      }
      .cw-hub-btn {
        order: 3;
        border-radius: 50%;
        font-size: 20px;
        font-weight: 700;
      }
      .cw-hub-btn.open {
        background: var(--pc);
        color: var(--opc);
      }
      #bSend.cw-send-end {
        order: 4;
      }
      /* Защита левого края поля ввода от плавающих элементов / бейджа Netlify */
      #bar {
        position: relative;
        z-index: 5;
        padding-left: max(6px, env(safe-area-inset-left));
      }
      @media (max-width: 720px) {
        body.chat .cw-input-wrap {
          padding-left: 4px;
        }
      }
    `;
    document.head.appendChild(st);
  }

  function dodgeLeftOverlays() {
    const barEl = document.querySelector("#bar .bar");
    if (!barEl) return;
    const rect = barEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    document.querySelectorAll("body > *").forEach((el) => {
      if (
        el.id === "app" ||
        el.id === "auth" ||
        el.id === "call" ||
        el.id === "browserModal" ||
        el.id === "webAppModal" ||
        el.id === "toast" ||
        el.id === "dlg" ||
        el.id === "splash" ||
        el.tagName === "SCRIPT" ||
        el.tagName === "STYLE"
      ) {
        return;
      }
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const overlaps =
        r.left < rect.right &&
        r.right > rect.left &&
        r.top < rect.bottom &&
        r.bottom > rect.top;
      if (overlaps && r.left < window.innerWidth * 0.5) {
        el.style.bottom = Math.ceil(window.innerHeight - rect.top + 10) + "px";
        el.style.zIndex = "4";
      }
    });
  }

  function mountSingleHubButton() {
    const barContainer = document.querySelector("#bar .bar");
    if (!barContainer || barContainer.dataset.cwHubReady === "1") return;

    const tx = barContainer.querySelector("#tx");
    const bSend = barContainer.querySelector("#bSend");
    const bMic = barContainer.querySelector("#bMic");
    const bAtt = barContainer.querySelector("#bAtt");
    const bLoc = barContainer.querySelector("#bLoc");
    const bStk = barContainer.querySelector("#bStk");

    if (!tx || !bSend) return;

    const inputWrap = document.createElement("div");
    inputWrap.className = "cw-input-wrap";
    inputWrap.appendChild(tx);

    const cluster = document.createElement("div");
    cluster.className = "cw-hub-cluster";

    const drawer = document.createElement("div");
    drawer.className = "cw-hub-drawer";
    drawer.id = "cwHubDrawer";

    const hubBtn = document.createElement("button");
    hubBtn.type = "button";
    hubBtn.className = "ic cw-hub-btn";
    hubBtn.id = "cwHubBtn";
    hubBtn.title = "Меню вложений";
    hubBtn.textContent = "➕";

    [bMic, bAtt, bLoc, bStk].forEach((btn) => {
      if (btn) drawer.appendChild(btn);
    });

    hubBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = drawer.classList.toggle("open");
      hubBtn.classList.toggle("open", isOpen);
      hubBtn.textContent = isOpen ? "✕" : "➕";
    });

    drawer.addEventListener("click", (e) => {
      const clickedBtn = e.target.closest("button");
      if (!clickedBtn) return;
      if (clickedBtn.id !== "bMic") {
        setTimeout(() => {
          drawer.classList.remove("open");
          hubBtn.classList.remove("open");
          hubBtn.textContent = "➕";
        }, 60);
      }
    });

    bSend.classList.add("cw-send-end");

    cluster.appendChild(hubBtn);
    cluster.appendChild(drawer);

    barContainer.innerHTML = "";
    barContainer.appendChild(inputWrap);
    barContainer.appendChild(cluster);
    barContainer.appendChild(bSend);
    barContainer.dataset.cwHubReady = "1";

    dodgeLeftOverlays();
  }

  document.addEventListener("click", (e) => {
    const drawer = document.getElementById("cwHubDrawer");
    const hubBtn = document.getElementById("cwHubBtn");
    if (!drawer || !hubBtn) return;
    if (!drawer.contains(e.target) && !hubBtn.contains(e.target)) {
      drawer.classList.remove("open");
      hubBtn.classList.remove("open");
      hubBtn.textContent = "➕";
    }
  });

  const barHost = document.getElementById("bar");
  if (barHost) {
    const obs = new MutationObserver(() => {
      const inner = barHost.querySelector(".bar");
      if (inner && inner.dataset.cwHubReady !== "1") {
        mountSingleHubButton();
      }
      dodgeLeftOverlays();
    });
    obs.observe(barHost, { childList: true, subtree: true });
  }

  window.addEventListener("resize", dodgeLeftOverlays, { passive: true });
  mountSingleHubButton();
  dodgeLeftOverlays();
})();
