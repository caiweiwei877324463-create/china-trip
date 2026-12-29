(() => {
  const data = window.TRIP_DATA;
  const chapterById = Object.fromEntries(data.chapters.map(ch => [ch.id, ch]));

  function buildDefaultChaptersState() {
    const obj = {};
    data.chapters.forEach(ch => {
      obj[ch.id] = {
        currentCityId: ch.cities[0].id,
        unlockedCities: [ch.cities[0].id],
        foundHotspots: {},
        completedCities: []
      };
    });
    return obj;
  }

  const defaultState = {
    activeChapterId: "gd",
    companion: "olaf",
    crownOn: false,
    vehicle: "train",
    item: "camera",
    foundEggs: [],
    polaroids: [],
    packedSnacks: [],
    chapters: buildDefaultChaptersState()
  };

  let state = loadState();
  let activeView = "cabin";
  let activeCityId = getActiveChapter().cities[0].id;
  let activeHotspot = null;
  let activePhotoIdx = 0;
  let pendingCelebrateCity = null;
  let isMoving = false;
  let isMuted = false;
  let audioCtx = null;

  const voicePlayer = document.getElementById("voicePlayer");

  function loadState() {
    try {
      const rawV3 = JSON.parse(localStorage.getItem("frozen_trip_v3") || "null");
      if (rawV3 && rawV3.chapters) {
        const mergedChapters = buildDefaultChaptersState();
        Object.keys(mergedChapters).forEach(cid => {
          if (rawV3.chapters[cid]) mergedChapters[cid] = { ...mergedChapters[cid], ...rawV3.chapters[cid] };
        });
        return { ...defaultState, ...rawV3, chapters: mergedChapters };
      }
      // 无缝继承 V2/V3.1 广东存档
      const rawV2 = JSON.parse(localStorage.getItem("frozen_trip_v2") || "null");
      if (rawV2 && Array.isArray(rawV2.unlockedCities)) {
        const chState = buildDefaultChaptersState();
        chState.gd = {
          currentCityId: rawV2.currentCityId || "guangzhou",
          unlockedCities: rawV2.unlockedCities,
          foundHotspots: rawV2.foundHotspots || {},
          completedCities: rawV2.completedCities || []
        };
        return {
          ...defaultState,
          companion: rawV2.companion || "olaf",
          crownOn: Boolean(rawV2.crownOn),
          vehicle: rawV2.vehicle || "train",
          item: rawV2.item || "camera",
          foundEggs: rawV2.foundEggs || [],
          polaroids: rawV2.polaroids || [],
          packedSnacks: rawV2.packedSnacks || [],
          chapters: chState
        };
      }
    } catch (_) {}
    return { ...defaultState, chapters: buildDefaultChaptersState() };
  }

  function saveState() {
    try {
      localStorage.setItem("frozen_trip_v3", JSON.stringify(state));
    } catch (_) {}
  }

  function getActiveChapter() {
    return chapterById[state.activeChapterId] || data.chapters[0];
  }

  function getChState(chId = state.activeChapterId) {
    return state.chapters[chId] || state.chapters.gd;
  }

  function getCityById(cityId) {
    for (const ch of data.chapters) {
      const found = ch.cities.find(c => c.id === cityId);
      if (found) return found;
    }
    return null;
  }

  function getTotalCompletedCount() {
    return data.chapters.reduce((acc, ch) => acc + (getChState(ch.id).completedCities || []).length, 0);
  }

  function unlockAudioEngine() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (_) {}
  }

  function playChime(type = "sparkle") {
    if (isMuted) return;
    try {
      unlockAudioEngine();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const presets = {
        unlock: { notes: [523.25, 659.25, 783.99, 1046.5], wave: "triangle", step: 0.1 },
        train: { notes: [330, 440, 554.37, 659.25], wave: "sawtooth", step: 0.08 },
        sleigh: { notes: [880, 1046.5, 987.77, 1318.5], wave: "sine", step: 0.09 },
        balloon: { notes: [392, 493.88, 587.33, 783.99], wave: "triangle", step: 0.13 },
        shutter: { notes: [1200, 700], wave: "square", step: 0.05 },
        sparkle: { notes: [587.33, 880], wave: "triangle", step: 0.09 }
      };
      const cfg = presets[type] || presets.sparkle;
      cfg.notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = cfg.wave;
        osc.frequency.setValueAtTime(freq, now + idx * cfg.step);
        gain.gain.setValueAtTime(type === "train" ? 0.07 : 0.12, now + idx * cfg.step);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * cfg.step + 0.34);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now + idx * cfg.step);
        osc.stop(now + idx * cfg.step + 0.35);
      });
    } catch (_) {}
  }

  function setSpeakingUI(on) {
    document.getElementById("storyGuideImg")?.classList.toggle("speaking", on);
    document.getElementById("modalGuideImg")?.classList.toggle("speaking", on);
  }

  function stopAudio() {
    if (voicePlayer) {
      voicePlayer.onended = null;
      voicePlayer.onerror = null;
      voicePlayer.pause();
      voicePlayer.currentTime = 0;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeakingUI(false);
  }

  function playAudio(src, fallbackText, onFinish) {
    stopAudio();
    const finishSafe = () => {
      setSpeakingUI(false);
      if (typeof onFinish === "function") onFinish();
    };
    if (isMuted || !voicePlayer) {
      setTimeout(finishSafe, 400);
      return;
    }
    setSpeakingUI(true);
    voicePlayer.src = src;
    voicePlayer.onended = finishSafe;
    voicePlayer.onerror = () => speakFallback(fallbackText, finishSafe);
    const p = voicePlayer.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => speakFallback(fallbackText, finishSafe));
    }
  }

  function speakFallback(text, onFinish) {
    if (isMuted || !("speechSynthesis" in window) || !text) {
      setSpeakingUI(false);
      if (typeof onFinish === "function") onFinish();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.92;
    u.pitch = 1.12;
    u.onend = () => {
      setSpeakingUI(false);
      if (typeof onFinish === "function") onFinish();
    };
    window.speechSynthesis.speak(u);
  }

  function spawnSparkles(x, y, icons = ["❄️", "✨", "⭐", "💖"], count = 12) {
    const layer = document.getElementById("sparkleLayer");
    const cx = x || window.innerWidth / 2;
    const cy = y || window.innerHeight / 2;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "sparkle-dot";
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 34 + Math.random() * 68;
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 920);
    }
  }

  function syncBadges() {
    const total = getTotalCompletedCount();
    document.getElementById("albumBadge").textContent = total;
    const mob = document.getElementById("albumBadgeMobile");
    if (mob) mob.textContent = total;
  }

  function renderChapterBar() {
    const ch = getActiveChapter();
    document.getElementById("brandSubtitle").textContent = ch.subtitle;

    const bar = document.getElementById("chapterBar");
    bar.classList.toggle("hidden", activeView === "scene");

    const wrap = document.getElementById("chapterPills");
    wrap.innerHTML = "";
    data.chapters.forEach(c => {
      const done = (getChState(c.id).completedCities || []).length;
      const btn = document.createElement("button");
      btn.className = `chapter-pill ${c.id === state.activeChapterId ? "active" : ""}`;
      btn.innerHTML = `<span>${c.emoji} ${c.badge} · ${c.name}</span><span class="ch-prog">${done}/${c.cities.length}</span>`;
      btn.onclick = (e) => {
        if (isMoving || state.activeChapterId === c.id) return;
        state.activeChapterId = c.id;
        saveState();
        playChime("sparkle");
        spawnSparkles(e.clientX, e.clientY, [c.emoji, "✨", "❄️"], 12);
        renderChapterBar();
        if (activeView === "cabin") renderCabin();
        if (activeView === "route") {
          renderRouteMap();
          const curCity = getCityById(getChState().currentCityId) || c.cities[0];
          centerScrollOnPoint("routeScrollBox", curCity.x);
        }
        if (activeView === "album") renderAlbum();
      };
      wrap.appendChild(btn);
    });
  }

  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".view-panel").forEach(v => v.classList.remove("active"));
    document.querySelectorAll("[data-view]").forEach(b => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    const map = { cabin: "viewCabin", route: "viewRoute", scene: "viewScene", album: "viewAlbum" };
    document.getElementById(map[viewName])?.classList.add("active");
    renderChapterBar();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewName === "cabin") renderCabin();
    if (viewName === "route") {
      renderRouteMap();
      const ch = getActiveChapter();
      const curCity = getCityById(getChState().currentCityId) || ch.cities[0];
      centerScrollOnPoint("routeScrollBox", curCity.x);
    }
    if (viewName === "album") renderAlbum();
  }

  function centerScrollOnPoint(scrollBoxId, xPercent) {
    const box = document.getElementById(scrollBoxId);
    if (!box) return;
    setTimeout(() => {
      const targetLeft = (box.scrollWidth * (xPercent / 100)) - box.clientWidth / 2;
      box.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }, 80);
  }

  // ==================== 1. 冰雪小屋 ====================
  function renderCabin() {
    const ch = getActiveChapter();
    const chState = getChState();
    const activeGuide = data.guides[state.companion] || data.guides.olaf;
    const allDone = chState.completedCities.length >= ch.cities.length;

    document.querySelectorAll("#companionAvatars .comp-btn").forEach(btn => {
      const isMe = btn.dataset.char === state.companion;
      btn.classList.toggle("active", isMe);
      const hat = btn.querySelector(".crown-hat");
      if (hat) hat.classList.toggle("hidden", !(isMe && allDone && state.crownOn));
    });

    const crownBtn = document.getElementById("btnToggleCrown");
    if (allDone) {
      crownBtn.classList.remove("hidden");
      crownBtn.textContent = state.crownOn ? `👑 摘下${ch.crownName}` : `👑 戴上${ch.crownName}`;
    } else {
      crownBtn.classList.add("hidden");
    }

    const vWrap = document.getElementById("vehicleOptions");
    const iWrap = document.getElementById("itemOptions");
    vWrap.innerHTML = "";
    iWrap.innerHTML = "";

    data.vehicles.forEach(v => {
      const btn = document.createElement("button");
      btn.className = `choice-tile ${state.vehicle === v.id ? "selected" : ""}`;
      btn.innerHTML = `<span class="c-emoji">${v.emoji}</span><div class="c-name">${v.name}</div><div class="c-desc">${v.desc}</div>`;
      btn.onclick = (e) => {
        state.vehicle = v.id;
        saveState();
        playChime(v.id);
        spawnSparkles(e.clientX, e.clientY, [v.emoji, "✨", "❄️"], 10);
        renderCabin();
      };
      vWrap.appendChild(btn);
    });

    data.items.forEach(it => {
      const btn = document.createElement("button");
      btn.className = `choice-tile ${state.item === it.id ? "selected" : ""}`;
      btn.innerHTML = `<span class="c-emoji">${it.emoji}</span><div class="c-name">${it.name}</div><div class="c-desc">${it.desc}</div>`;
      btn.onclick = (e) => {
        state.item = it.id;
        saveState();
        playChime("sparkle");
        spawnSparkles(e.clientX, e.clientY, [it.emoji, "✨", "⭐"], 10);
        renderCabin();
      };
      iWrap.appendChild(btn);
    });

    const curV = data.vehicles.find(v => v.id === state.vehicle) || data.vehicles[0];
    const curI = data.items.find(i => i.id === state.item) || data.items[0];
    document.getElementById("packedSummary").textContent =
      `${activeGuide.name} · ${curV.emoji} ${curV.name} + ${curI.emoji} ${curI.name}`;
    document.getElementById("btnDepartLabel").textContent = `✨ 打包好了，出发去${ch.name}！`;

    document.getElementById("pantryTitle").textContent = `🎁 ${ch.name}特产百宝箱`;
    const foodGrid = document.getElementById("foodGrid");
    const toyGrid = document.getElementById("toyGrid");
    foodGrid.innerHTML = "";
    toyGrid.innerHTML = "";
    let ownedCount = 0;

    ch.cities.forEach(city => {
      const owned = chState.completedCities.includes(city.id);
      if (owned) ownedCount++;
      const sv = city.souvenir;
      const isToy = sv.type === "toy";
      const slot = document.createElement("div");
      slot.className = `pantry-slot ${owned ? "owned" : ""} ${isToy ? "is-toy" : ""}`;
      slot.innerHTML = `
        <span class="sv-emoji">${sv.emoji}</span>
        <div class="sv-name">${owned ? sv.name : city.name + (isToy ? "玩具" : "美食")}</div>
        ${owned ? `<div class="sv-act">${isToy ? "🎮 点我玩一玩" : "😋 点我喂伙伴"}</div>` : ""}
      `;
      if (owned) slot.onclick = (e) => handleSouvenirInteract(city, e);
      (isToy ? toyGrid : foodGrid).appendChild(slot);
    });

    document.getElementById("pantryCount").textContent = `${ownedCount} / ${ch.cities.length}`;
    syncBadges();
  }

  function handleSouvenirInteract(city, e) {
    const sv = city.souvenir;
    const activeGuide = data.guides[state.companion] || data.guides.olaf;
    const activeBtn = document.querySelector(`#companionAvatars .comp-btn[data-char="${state.companion}"]`);
    if (activeBtn) {
      activeBtn.classList.remove("happy-jump");
      void activeBtn.offsetWidth;
      activeBtn.classList.add("happy-jump");
    }

    document.getElementById("cabinSpeech").textContent = `${activeGuide.name}：“${sv.reaction}”`;
    playAudio(sv.audio, sv.reaction);

    if (sv.type === "toy") {
      playToyAnimation(sv.id);
      spawnSparkles(e.clientX, e.clientY, [sv.emoji, "✨", "🌟", "🫧"], 16);
    } else {
      spawnSparkles(e.clientX, e.clientY, [sv.emoji, "💖", "😋", "✨"], 14);
    }
  }

  function playToyAnimation(souvenirId) {
    const stage = document.getElementById("toyPlayStage");
    stage.innerHTML = "";
    if (souvenirId === "sv_drone") {
      const el = document.createElement("div");
      el.className = "flying-drone";
      el.textContent = "🛸✨";
      stage.appendChild(el);
      setTimeout(() => el.remove(), 3300);
    } else if (souvenirId === "sv_whale") {
      const el = document.createElement("div");
      el.className = "bouncing-whale";
      el.textContent = "🐳💦";
      stage.appendChild(el);
      for (let i = 0; i < 8; i++) {
        setTimeout(() => spawnSparkles(window.innerWidth * 0.4, window.innerHeight * 0.45, ["🫧", "💧", "❄️", "🐳"], 6), i * 260);
      }
      setTimeout(() => el.remove(), 2900);
    } else if (souvenirId === "sv_xiuqiu") {
      const el = document.createElement("div");
      el.className = "tossing-xiuqiu";
      el.textContent = "🧶🎀";
      stage.appendChild(el);
      for (let i = 0; i < 6; i++) {
        setTimeout(() => spawnSparkles(window.innerWidth * 0.5, window.innerHeight * 0.35, ["🧶", "🌈", "✨", "🌺"], 7), i * 320);
      }
      setTimeout(() => el.remove(), 2800);
    } else if (souvenirId === "sv_minicar") {
      const el = document.createElement("div");
      el.className = "zipping-car";
      el.textContent = "🚗🌸";
      stage.appendChild(el);
      for (let i = 0; i < 7; i++) {
        setTimeout(() => spawnSparkles(window.innerWidth * (0.2 + i * 0.1), window.innerHeight * 0.6, ["🌸", "🎵", "✨"], 6), i * 260);
      }
      setTimeout(() => el.remove(), 2900);
    }
  }

  // ==================== 2. 手绘路线大地图 ====================
  function renderRouteMap() {
    const ch = getActiveChapter();
    const chState = getChState();
    const cities = ch.cities;
    const curGuide = data.guides[state.companion] || data.guides.olaf;
    const curV = data.vehicles.find(v => v.id === state.vehicle) || data.vehicles[0];
    const curI = data.items.find(i => i.id === state.item) || data.items[0];

    document.getElementById("routeMapImg").src = ch.routeMap;
    document.getElementById("routeCharBadge").textContent = curGuide.name;
    document.getElementById("routeVehicleBadge").textContent = `${curV.emoji} ${curV.name}`;
    document.getElementById("routeItemBadge").textContent = `${curI.emoji} ${curI.name}`;
    document.getElementById("tokenVehicle").textContent = curV.emoji;
    document.getElementById("tokenAvatar").src = curGuide.img;

    const token = document.getElementById("travelerToken");
    token.classList.remove("mode-train", "mode-sleigh", "mode-balloon");
    token.classList.add(`mode-${curV.id}`);

    const linesLayer = document.getElementById("routeLinesLayer");
    linesLayer.innerHTML = "";
    const NS = "http://www.w3.org/2000/svg";
    for (let i = 0; i < cities.length - 1; i++) {
      const a = cities[i];
      const b = cities[i + 1];
      const mx = (a.x + b.x) / 2 + (i % 2 === 0 ? 4 : -4);
      const my = (a.y + b.y) / 2 - 3;
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`);
      const isUnlockedEdge = chState.unlockedCities.includes(b.id);
      path.setAttribute("class", isUnlockedEdge ? "route-path-unlocked" : "route-path-locked");
      linesLayer.appendChild(path);
    }

    const nodesLayer = document.getElementById("cityNodesLayer");
    const stepsBar = document.getElementById("routeSteps");
    nodesLayer.innerHTML = "";
    stepsBar.innerHTML = "";

    const nextIdx = chState.unlockedCities.length < cities.length ? chState.unlockedCities.length : -1;
    const lastUnlockedId = chState.unlockedCities[chState.unlockedCities.length - 1];
    const lastUnlockedDone = chState.completedCities.includes(lastUnlockedId) ||
      (chState.foundHotspots[lastUnlockedId] && chState.foundHotspots[lastUnlockedId].length >= 1);

    cities.forEach((city, idx) => {
      const unlocked = chState.unlockedCities.includes(city.id);
      const completed = chState.completedCities.includes(city.id);
      const isNextReady = idx === nextIdx && lastUnlockedDone;
      const foundNum = (chState.foundHotspots[city.id] || []).length;

      const pin = document.createElement("div");
      pin.className = `city-pin ${completed ? "completed" : unlocked ? "unlocked" : isNextReady ? "next-target" : "locked"}`;
      pin.style.left = `${city.x}%`;
      pin.style.top = `${city.y}%`;

      let subText = "";
      if (completed) subText = "⭐ 已集齐 4/4";
      else if (unlocked) subText = `🔍 寻宝 ${foundNum}/4`;
      else if (isNextReady) subText = "✨ 点我解锁！";
      else subText = "☁️ 先玩上一站";

      pin.innerHTML = `
        <div class="pin-bubble">
          <span>${unlocked || isNextReady ? city.emoji : "🔒"}</span>
          ${!unlocked ? '<span class="fog-cloud">☁️</span>' : ""}
        </div>
        <div class="pin-label">${city.badge} · ${city.name}</div>
        <div class="pin-sub">${subText}</div>
      `;

      pin.onclick = (e) => handleCityPinClick(city, unlocked, isNextReady, e);
      nodesLayer.appendChild(pin);

      const chip = document.createElement("button");
      chip.className = `step-chip ${completed ? "completed" : unlocked ? "unlocked" : ""}`;
      chip.textContent = `${city.emoji} ${city.name}${completed ? " ✓" : unlocked ? "" : " 🔒"}`;
      chip.onclick = (e) => handleCityPinClick(city, unlocked, isNextReady, e);
      stepsBar.appendChild(chip);
    });

    const curCity = getCityById(chState.currentCityId) || cities[0];
    token.style.left = `${curCity.x}%`;
    token.style.top = `${curCity.y}%`;

    const tipEl = document.getElementById("routeTip");
    if (nextIdx !== -1 && lastUnlockedDone) {
      tipEl.textContent = `✨ 快点击发光的【${cities[nextIdx].name}】，坐着${curV.name}出发解锁吧！`;
    } else if (nextIdx === -1) {
      tipEl.textContent = `🎉 ${ch.name} 5 城全部解锁啦！回小屋可以戴上${ch.crownName}哦！`;
    } else {
      const lastCity = getCityById(lastUnlockedId) || cities[0];
      tipEl.textContent = `先点进【${lastCity.name}】找画里的宝藏，就能解锁下一站哦！`;
    }
  }

  function handleCityPinClick(city, unlocked, isNextReady, event) {
    if (isMoving) return;
    const chState = getChState();
    if (unlocked) {
      if (chState.currentCityId !== city.id) travelToCity(city, false);
      else openCityScene(city.id);
      return;
    }
    if (isNextReady) {
      travelToCity(city, true);
    } else {
      spawnSparkles(event.clientX, event.clientY, ["☁️", "❄️"], 6);
      const lastUnlockedId = chState.unlockedCities[chState.unlockedCities.length - 1];
      const lastCity = getCityById(lastUnlockedId);
      document.getElementById("routeTip").textContent =
        `☁️ 【${city.name}】还藏在云雾里呢！先去【${lastCity?.name || "上一站"}】玩一下就会开路啦！`;
    }
  }

  function spawnVehicleTrail(fromCity, toCity, vehicleId) {
    const fxLayer = document.getElementById("travelFxLayer");
    const iconsMap = {
      train: ["💨", "⚡", "✨"],
      sleigh: ["❄️", "✨", "🦌", "🌟"],
      balloon: ["☁️", "🌈", "✨", "🎈"]
    };
    const icons = iconsMap[vehicleId] || iconsMap.train;
    const steps = 10;
    for (let i = 1; i <= steps; i++) {
      setTimeout(() => {
        const t = i / steps;
        const px = fromCity.x + (toCity.x - fromCity.x) * t;
        const py = fromCity.y + (toCity.y - fromCity.y) * t - (vehicleId === "balloon" ? Math.sin(t * Math.PI) * 8 : 0);
        const dot = document.createElement("span");
        dot.className = "trail-particle";
        dot.textContent = icons[i % icons.length];
        dot.style.left = `${px}%`;
        dot.style.top = `${py}%`;
        fxLayer.appendChild(dot);
        setTimeout(() => dot.remove(), 1100);
      }, i * 165);
    }
  }

  function travelToCity(targetCity, isNewUnlock) {
    isMoving = true;
    const ch = getActiveChapter();
    const chState = getChState();
    const fromCity = getCityById(chState.currentCityId) || ch.cities[0];
    const curV = data.vehicles.find(v => v.id === state.vehicle) || data.vehicles[0];
    playChime(curV.id);
    centerScrollOnPoint("routeScrollBox", targetCity.x);
    spawnVehicleTrail(fromCity, targetCity, curV.id);

    const token = document.getElementById("travelerToken");
    token.style.left = `${targetCity.x}%`;
    token.style.top = `${targetCity.y}%`;
    document.getElementById("routeTip").textContent = `${curV.emoji} ${curV.moveText}【${targetCity.name}】...`;

    const dur = curV.id === "balloon" ? 2150 : 1900;
    setTimeout(() => {
      chState.currentCityId = targetCity.id;
      if (isNewUnlock && !chState.unlockedCities.includes(targetCity.id)) {
        chState.unlockedCities.push(targetCity.id);
      }
      saveState();
      isMoving = false;

      if (isNewUnlock) {
        playChime("unlock");
        spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, ["❄️", "✨", "🎉", targetCity.emoji], 22);
        renderRouteMap();
        playAudio("audio_trip/unlock_city.mp3", `叮咚！解锁新城市${targetCity.name}！`, () => {
          openCityScene(targetCity.id);
        });
      } else {
        openCityScene(targetCity.id);
      }
    }, dur);
  }

  // ==================== 3. 全景手绘探索图 + 真实世界对比卡 ====================
  function openCityScene(cityId) {
    const city = getCityById(cityId);
    if (!city) return;
    activeCityId = cityId;
    activeHotspot = null;
    pendingCelebrateCity = null;
    stopAudio();

    document.getElementById("sceneEmoji").textContent = city.emoji;
    document.getElementById("sceneTitle").textContent = city.title;
    document.getElementById("sceneImg").src = city.scene;
    document.getElementById("sceneMagicPill").textContent =
      state.item === "magnifier" ? "🔍 放大镜已照出第5彩蛋！" :
      state.item === "camera" ? "📷 相机就绪：实景卡可拍照" :
      "🍱 餐盒就绪：美食点可打包";

    document.getElementById("storyGuideImg").src = (data.guides[state.companion] || data.guides.elsa).img;
    document.getElementById("storyCategory").textContent = `✨ ${city.name}手绘×实景寻宝`;
    document.getElementById("storyHeadline").textContent = `欢迎来到${city.name}！戳画里发光气泡看真实世界照片吧～`;
    document.getElementById("storyText").textContent =
      state.item === "magnifier"
        ? `你的「🔍 历史放大镜」生效啦！除了 4 个必找宝藏，画里还多出了 1 个金色隐藏彩蛋哦！`
        : `戳开 4 个闪光气泡即可集齐明信片！（提示：回小屋带上「🔍 历史放大镜」还能照出隐藏第 5 彩蛋哦！）`;
    document.getElementById("btnReplayStory").classList.add("hidden");
    document.getElementById("btnOpenRealCard").classList.add("hidden");
    document.getElementById("btnClaimPostcard").classList.add("hidden");

    renderHotspots(city);
    switchView("scene");
    centerScrollOnPoint("sceneScrollBox", 50);
  }

  function renderHotspots(city) {
    const ch = getActiveChapter();
    const chState = getChState();
    const layer = document.getElementById("hotspotsLayer");
    layer.innerHTML = "";
    const foundList = chState.foundHotspots[city.id] || [];

    city.hotspots.forEach(hs => {
      const isFound = foundList.includes(hs.id);
      const btn = document.createElement("button");
      btn.className = `hotspot-btn ${isFound ? "found" : ""}`;
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.innerHTML = `
        <div class="hs-orb">${hs.emoji}</div>
        <span class="hs-tag">${isFound ? "⭐ " : ""}${hs.title}</span>
      `;
      btn.onclick = (e) => handleHotspotClick(city, hs, false, e);
      layer.appendChild(btn);
    });

    if (state.item === "magnifier" && city.hiddenEgg) {
      const egg = city.hiddenEgg;
      const eggFound = state.foundEggs.includes(egg.id);
      const btn = document.createElement("button");
      btn.className = `hotspot-btn secret-egg ${eggFound ? "found" : ""}`;
      btn.style.left = `${egg.x}%`;
      btn.style.top = `${egg.y}%`;
      btn.innerHTML = `
        <div class="hs-orb">🔍</div>
        <span class="hs-tag">${eggFound ? "🌟 " : "✨ "}${egg.title}</span>
      `;
      btn.onclick = (e) => handleHotspotClick(city, egg, true, e);
      layer.appendChild(btn);
    }

    const stars = "★".repeat(foundList.length) + "☆".repeat(city.hotspots.length - foundList.length);
    document.getElementById("starDots").textContent = stars;

    const nextBtn = document.getElementById("btnGoNextCity");
    const curIdx = ch.cities.findIndex(c => c.id === city.id);
    if (foundList.length >= 1 && curIdx >= 0 && curIdx < ch.cities.length - 1) {
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = `出发去${ch.cities[curIdx + 1].name}！`;
    } else {
      nextBtn.classList.add("hidden");
    }
  }

  function handleHotspotClick(city, hs, isEgg, event) {
    const chState = getChState();
    activeHotspot = hs;
    activePhotoIdx = 0;
    spawnSparkles(event.clientX, event.clientY, [hs.emoji, "❄️", "✨", "⭐"], 14);
    playChime("sparkle");

    const guide = data.guides[hs.guide] || data.guides.elsa;
    document.getElementById("storyGuideImg").src = guide.img;
    document.getElementById("storyCategory").textContent = hs.category;
    document.getElementById("storyHeadline").textContent = `${hs.emoji} ${hs.title}`;
    document.getElementById("storyText").textContent = hs.text;
    document.getElementById("btnReplayStory").classList.remove("hidden");
    document.getElementById("btnOpenRealCard").classList.remove("hidden");

    let triggerCelebrateAfterAudio = false;
    if (isEgg) {
      if (!state.foundEggs.includes(hs.id)) {
        state.foundEggs.push(hs.id);
        saveState();
        renderHotspots(city);
      }
    } else {
      if (!chState.foundHotspots[city.id]) chState.foundHotspots[city.id] = [];
      if (!chState.foundHotspots[city.id].includes(hs.id)) {
        chState.foundHotspots[city.id].push(hs.id);
        saveState();
        renderHotspots(city);
      }
      if (chState.foundHotspots[city.id].length === city.hotspots.length && !chState.completedCities.includes(city.id)) {
        chState.completedCities.push(city.id);
        saveState();
        syncBadges();
        pendingCelebrateCity = city;
        triggerCelebrateAfterAudio = true;
        document.getElementById("btnClaimPostcard").classList.remove("hidden");
      }
    }

    openHotspotModal(city, hs, triggerCelebrateAfterAudio);

    playAudio(hs.audio, hs.text, () => {
      if (pendingCelebrateCity && pendingCelebrateCity.id === city.id) {
        const cToShow = pendingCelebrateCity;
        setTimeout(() => {
          if (pendingCelebrateCity && pendingCelebrateCity.id === cToShow.id) {
            closeHotspotModal();
            showCelebrateModal(cToShow);
          }
        }, 650);
      }
    });
  }

  function openHotspotModal(city, hs, showClaimBtn) {
    const ch = getActiveChapter();
    const photos = (hs.realPhotos && hs.realPhotos.length > 0) ? hs.realPhotos : [city.scene];
    activePhotoIdx = 0;
    updateModalPhoto(photos);

    const guide = data.guides[hs.guide] || data.guides.elsa;
    document.getElementById("modalGuideImg").src = guide.img;
    document.getElementById("modalCategory").textContent = hs.category;
    document.getElementById("modalTitle").textContent = `${hs.emoji} ${hs.title}`;
    document.getElementById("modalStoryText").textContent = hs.text;
    document.getElementById("modalRealFact").textContent = hs.realFact || "这是真实世界里的漂亮风景哦！";
    document.getElementById("btnModalDialect").textContent = ch.dialectBtn;
    document.getElementById("dialectLabel").textContent = `${ch.dialectLabel}：`;
    document.getElementById("dialectTipBox").classList.add("hidden");

    const magicBtn = document.getElementById("btnModalMagicAction");
    if (state.item === "camera") {
      const alreadyShot = state.polaroids.some(p => p.id === hs.id);
      magicBtn.classList.remove("hidden");
      magicBtn.textContent = alreadyShot ? "📷 已存入拍立得相册 ✓" : "📷 咔嚓拍拍立得";
      magicBtn.onclick = (e) => {
        playChime("shutter");
        const flash = document.getElementById("cameraFlash");
        flash.classList.remove("hidden");
        setTimeout(() => flash.classList.add("hidden"), 460);
        if (!state.polaroids.some(p => p.id === hs.id)) {
          state.polaroids.push({ id: hs.id, title: `${city.name} · ${hs.title}`, img: photos[activePhotoIdx] });
          saveState();
        }
        magicBtn.textContent = "📷 已存入拍立得相册 ✓";
        spawnSparkles(e.clientX, e.clientY, ["📷", "✨", "⭐", "💖"], 14);
      };
    } else if (state.item === "lunchbox" && hs.isFood) {
      const packed = state.packedSnacks.includes(hs.id);
      magicBtn.classList.remove("hidden");
      magicBtn.textContent = packed ? "🍱 已装进馋嘴小餐盒 ✓" : "🍱 装进馋嘴小餐盒";
      magicBtn.onclick = (e) => {
        playChime("sparkle");
        if (!state.packedSnacks.includes(hs.id)) {
          state.packedSnacks.push(hs.id);
          saveState();
        }
        magicBtn.textContent = "🍱 已装进馋嘴小餐盒 ✓";
        spawnSparkles(e.clientX, e.clientY, [hs.emoji, "🍱", "😋", "💖"], 16);
      };
    } else {
      magicBtn.classList.add("hidden");
    }

    const claimBtn = document.getElementById("btnModalClaim");
    claimBtn.classList.toggle("hidden", !showClaimBtn && !pendingCelebrateCity);

    document.getElementById("hotspotModal").classList.remove("hidden");
  }

  function updateModalPhoto(photos) {
    document.getElementById("realPhotoImg").src = photos[activePhotoIdx];
    const hasMulti = photos.length > 1;
    document.getElementById("btnPrevPhoto").classList.toggle("hidden", !hasMulti);
    document.getElementById("btnNextPhoto").classList.toggle("hidden", !hasMulti);
    const counter = document.getElementById("photoCounter");
    counter.classList.toggle("hidden", !hasMulti);
    counter.textContent = `${activePhotoIdx + 1} / ${photos.length}`;
  }

  function closeHotspotModal() {
    document.getElementById("hotspotModal").classList.add("hidden");
  }

  function showCelebrateModal(city) {
    pendingCelebrateCity = null;
    document.getElementById("btnClaimPostcard").classList.add("hidden");
    playChime("unlock");
    spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, ["🎉", "❄️", "⭐", city.souvenir.emoji], 26);
    document.getElementById("celTitle").textContent = `🎉 太棒啦！${city.name}宝藏全找到！`;
    document.getElementById("celImg").src = city.scene;
    document.getElementById("celDesc").textContent = `📮 寄回了一张手绘明信片：《${city.postcardTitle}》`;
    const svTypeTxt = city.souvenir.type === "toy" ? "好玩的宝贝" : "好吃的美食";
    document.getElementById("celReward").textContent = `🎁 获得${svTypeTxt}：${city.souvenir.emoji} ${city.souvenir.name}（已放进冰雪小屋！）`;
    document.getElementById("celebrateModal").classList.remove("hidden");
    playAudio("audio_trip/city_complete.mp3", "太棒啦！这座城市的四个宝藏你全都找到啦！");
  }

  // ==================== 4. 明信片与拍立得手账 ====================
  function renderAlbum() {
    const ch = getActiveChapter();
    const chState = getChState();
    document.getElementById("albumChapterHead").textContent = `🎨 ${ch.name} · 城市手绘明信片`;

    const grid = document.getElementById("albumGrid");
    grid.innerHTML = "";
    ch.cities.forEach(city => {
      const done = chState.completedCities.includes(city.id);
      const card = document.createElement("div");
      card.className = `postcard-item ${done ? "" : "locked"}`;
      card.innerHTML = `
        <div class="pc-img-wrap">
          ${done ? `<img src="${city.scene}" alt="${city.name}明信片" loading="lazy" />` : `<span class="pc-lock-icon">📮</span>`}
        </div>
        <div class="pc-body">
          <h3>${city.emoji} ${city.name} · ${done ? "已寄回明信片" : "等待出发探索"}</h3>
          <p>${done ? city.postcardTitle + " · 特产：" + city.souvenir.emoji + city.souvenir.name : "在" + city.name + "手绘画里找到全部 4 个宝藏即可解锁！"}</p>
        </div>
      `;
      if (done) card.onclick = () => openCityScene(city.id);
      grid.appendChild(card);
    });

    const pGrid = document.getElementById("polaroidGrid");
    pGrid.innerHTML = "";
    document.getElementById("polaroidCount").textContent = `${state.polaroids.length} 张`;
    if (state.polaroids.length === 0) {
      pGrid.innerHTML = `<div class="polaroid-empty">还没有拍立得照片呢～在小屋书包里带上「📷 魔法小相机」，点开画里的景点实景卡就能咔嚓拍照收藏啦！</div>`;
    } else {
      state.polaroids.forEach(p => {
        const el = document.createElement("div");
        el.className = "polaroid-item";
        el.innerHTML = `<img src="${p.img}" alt="${p.title}" loading="lazy" /><div class="polaroid-cap">📷 ${p.title}</div>`;
        pGrid.appendChild(el);
      });
    }
  }

  // ==================== 事件绑定 ====================
  document.getElementById("btnStartAdventure").addEventListener("click", (e) => {
    unlockAudioEngine();
    spawnSparkles(e.clientX, e.clientY, ["❄️", "✨", "🎉", "🚄"], 20);
    const splash = document.getElementById("splashOverlay");
    splash.classList.add("fade-out");
    setTimeout(() => splash.classList.add("hidden"), 380);
    const g = data.guides[state.companion] || data.guides.olaf;
    document.getElementById("cabinSpeech").textContent = `${g.name}：“${g.greeting}”`;
    playAudio(g.audio, g.greeting);
  });

  document.querySelectorAll("#companionAvatars .comp-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const charId = btn.dataset.char;
      state.companion = charId;
      saveState();
      const g = data.guides[charId];
      document.getElementById("cabinSpeech").textContent = `${g.name}：“${g.greeting}”`;
      btn.classList.remove("happy-jump");
      void btn.offsetWidth;
      btn.classList.add("happy-jump");
      spawnSparkles(e.clientX, e.clientY, ["❄️", "✨", "💖", "⭐"], 14);
      renderCabin();
      playAudio(g.audio, g.greeting);
    });
  });

  document.getElementById("btnToggleCrown").addEventListener("click", (e) => {
    state.crownOn = !state.crownOn;
    saveState();
    playChime("unlock");
    spawnSparkles(e.clientX, e.clientY, ["👑", "✨", "⭐"], 16);
    renderCabin();
  });

  document.getElementById("btnCabinVoice").addEventListener("click", () => {
    const g = data.guides[state.companion] || data.guides.olaf;
    document.getElementById("cabinSpeech").textContent = `${g.name}：“${g.greeting}”`;
    playAudio(g.audio, g.greeting);
  });

  document.getElementById("btnMuteToggle").addEventListener("click", () => {
    isMuted = !isMuted;
    document.getElementById("btnMuteToggle").textContent = isMuted ? "🔇" : "🔊";
    if (isMuted) stopAudio();
  });

  document.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      stopAudio();
      switchView(btn.dataset.view);
    });
  });

  document.getElementById("btnDepart").addEventListener("click", (e) => {
    const curV = data.vehicles.find(v => v.id === state.vehicle) || data.vehicles[0];
    spawnSparkles(e.clientX, e.clientY, [curV.emoji, "❄️", "✨", "🎒"], 16);
    playChime(curV.id);
    switchView("route");
  });

  document.getElementById("btnBackCabin").addEventListener("click", () => switchView("cabin"));
  document.getElementById("btnSceneBack").addEventListener("click", () => { stopAudio(); switchView("route"); });

  document.getElementById("btnReplayStory").addEventListener("click", () => {
    if (activeHotspot) playAudio(activeHotspot.audio, activeHotspot.text);
  });

  document.getElementById("btnOpenRealCard").addEventListener("click", () => {
    if (activeHotspot) openHotspotModal(getCityById(activeCityId), activeHotspot, Boolean(pendingCelebrateCity));
  });

  document.getElementById("btnClaimPostcard").addEventListener("click", () => {
    if (pendingCelebrateCity) {
      closeHotspotModal();
      showCelebrateModal(pendingCelebrateCity);
    }
  });

  document.getElementById("btnGoNextCity").addEventListener("click", () => { stopAudio(); switchView("route"); });

  document.getElementById("btnCloseHotspot").addEventListener("click", closeHotspotModal);
  document.getElementById("hotspotModal").addEventListener("click", (e) => {
    if (e.target.id === "hotspotModal") closeHotspotModal();
  });

  document.getElementById("btnPrevPhoto").addEventListener("click", () => {
    if (!activeHotspot?.realPhotos?.length) return;
    activePhotoIdx = (activePhotoIdx - 1 + activeHotspot.realPhotos.length) % activeHotspot.realPhotos.length;
    updateModalPhoto(activeHotspot.realPhotos);
  });

  document.getElementById("btnNextPhoto").addEventListener("click", () => {
    if (!activeHotspot?.realPhotos?.length) return;
    activePhotoIdx = (activePhotoIdx + 1) % activeHotspot.realPhotos.length;
    updateModalPhoto(activeHotspot.realPhotos);
  });

  document.getElementById("btnModalReplay").addEventListener("click", () => {
    if (activeHotspot) playAudio(activeHotspot.audio, activeHotspot.text);
  });

  document.getElementById("btnModalDialect").addEventListener("click", (e) => {
    const ch = getActiveChapter();
    const tip = ch.dialectTip;
    const box = document.getElementById("dialectTipBox");
    document.getElementById("dialectText").textContent = `“${tip.phrase}”（${tip.pronunciation}）`;
    box.classList.remove("hidden");
    spawnSparkles(e.clientX, e.clientY, ["🗣️", "✨", "🎵"], 10);
    playAudio(tip.audio, tip.phrase);
  });

  document.getElementById("btnModalClaim").addEventListener("click", () => {
    if (pendingCelebrateCity) {
      closeHotspotModal();
      showCelebrateModal(pendingCelebrateCity);
    }
  });

  document.getElementById("btnCelRoute").addEventListener("click", () => {
    document.getElementById("celebrateModal").classList.add("hidden");
    stopAudio();
    switchView("route");
  });

  document.getElementById("btnCelCabin").addEventListener("click", () => {
    document.getElementById("celebrateModal").classList.add("hidden");
    stopAudio();
    switchView("cabin");
  });

  // 飘雪背景
  function initSnow() {
    const canvas = document.getElementById("snowCanvas");
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    const flakes = Array.from({ length: 36 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1.5 + Math.random() * 2.8,
      vy: 0.4 + Math.random() * 0.8,
      vx: -0.25 + Math.random() * 0.5,
      alpha: 0.25 + Math.random() * 0.48
    }));
    function loop() {
      ctx.clearRect(0, 0, w, h);
      flakes.forEach(f => {
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 249, 255, ${f.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  }

  renderChapterBar();
  renderCabin();
  initSnow();
})();
