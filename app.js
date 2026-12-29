(() => {
  const REGION_COLORS = {
    "东北": "#7dd3fc",
    "华北": "#c4b5fd",
    "华东": "#6ee7b7",
    "华中": "#fda4af",
    "华南": "#fdba74",
    "西南": "#f9a8d4",
    "西北": "#fde047"
  };

  const GUIDES = {
    elsa: { name: "❄️ 冰雪姐姐", img: "images/guide_elsa.jpg", role: "冰雪姐姐讲解" },
    anna: { name: "🧭 元气妹妹", img: "images/guide_anna.jpg", role: "元气妹妹讲解" },
    olaf: { name: "⛄ 开心小雪人", img: "images/guide_olaf.jpg", role: "开心小雪人讲解" }
  };

  const provinces = window.PROVINCES_DATA || [];
  const mapData = window.CHINA_MAP_DATA || { features: [], scsPaths: [] };
  const provinceById = Object.fromEntries(provinces.map(p => [p.id, p]));

  // 状态管理
  let stampedIds = new Set(JSON.parse(localStorage.getItem("frozen_china_stamps") || "[]"));
  let activeRegion = "ALL";
  let currentProvince = null;
  let currentAudio = null;
  let quizMode = false;
  let quizTarget = null;
  let quizRound = 1;
  let quizMisses = 0;

  // 缩放与平移
  let zoom = 1;
  let panX = 0;
  let panY = 0;

  // DOM 引用
  const provincesLayer = document.getElementById("provincesLayer");
  const labelsLayer = document.getElementById("labelsLayer");
  const stampsLayer = document.getElementById("stampsLayer");
  const scsPathsLayer = document.getElementById("scsPathsLayer");
  const mapPanGroup = document.getElementById("mapPanGroup");
  const stampCountEl = document.getElementById("stampCount");

  const dockAvatar = document.getElementById("dockAvatar");
  const dockName = document.getElementById("dockName");
  const dockText = document.getElementById("dockText");

  const provinceModal = document.getElementById("provinceModal");
  const storyVisual = document.getElementById("storyVisual");
  const modalEmoji = document.getElementById("modalEmoji");
  const modalTitle = document.getElementById("modalTitle");
  const modalRegion = document.getElementById("modalRegion");
  const modalGuideImg = document.getElementById("modalGuideImg");
  const modalGuideName = document.getElementById("modalGuideName");
  const modalStory = document.getElementById("modalStory");
  const modalAnimal = document.getElementById("modalAnimal");
  const modalLandmark = document.getElementById("modalLandmark");
  const modalFood = document.getElementById("modalFood");
  const modalShape = document.getElementById("modalShape");
  const btnPlayAudio = document.getElementById("btnPlayAudio");
  const playBtnText = document.getElementById("playBtnText");
  const btnStamp = document.getElementById("btnStamp");
  const stampBtnText = document.getElementById("stampBtnText");

  const passportModal = document.getElementById("passportModal");
  const passportGrid = document.getElementById("passportGrid");
  const passportCount = document.getElementById("passportCount");

  const quizBanner = document.getElementById("quizBanner");
  const quizScore = document.getElementById("quizScore");
  const quizPrompt = document.getElementById("quizPrompt");

  // 离线语音播放器（优先本地 MP3，失败自动降级浏览器中文朗读）
  function stopAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    btnPlayAudio.classList.remove("playing");
    dockAvatar.classList.remove("speaking");
    playBtnText.textContent = "听冰雪伙伴讲故事";
  }

  function playVoice(audioFile, fallbackText, guideKey = "elsa") {
    stopAudio();
    const g = GUIDES[guideKey] || GUIDES.elsa;
    dockAvatar.src = g.img;
    dockName.textContent = g.name;
    if (fallbackText) dockText.textContent = fallbackText;

    const audio = new Audio(audioFile);
    currentAudio = audio;
    dockAvatar.classList.add("speaking");
    btnPlayAudio.classList.add("playing");
    playBtnText.textContent = "正在讲故事...";

    audio.onended = () => {
      dockAvatar.classList.remove("speaking");
      btnPlayAudio.classList.remove("playing");
      playBtnText.textContent = "再听一遍故事";
    };

    audio.onerror = () => {
      speakFallback(fallbackText);
    };

    audio.play().catch(() => {
      speakFallback(fallbackText);
    });
  }

  function speakFallback(text) {
    if (!("speechSynthesis" in window) || !text) {
      dockAvatar.classList.remove("speaking");
      btnPlayAudio.classList.remove("playing");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.92;
    u.pitch = 1.15;
    u.onend = () => {
      dockAvatar.classList.remove("speaking");
      btnPlayAudio.classList.remove("playing");
      playBtnText.textContent = "再听一遍故事";
    };
    window.speechSynthesis.speak(u);
  }

  // 点击魔法雪花粒子特效
  function spawnSparkles(x, y, count = 10) {
    const layer = document.getElementById("sparkleLayer");
    const icons = ["❄️", "✨", "⭐", "💎", "🌸"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "sparkle-dot";
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 36 + Math.random() * 68;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 900);
    }
  }

  // 渲染 SVG 中国地图
  function renderMap() {
    const NS = "http://www.w3.org/2000/svg";
    provincesLayer.innerHTML = "";
    labelsLayer.innerHTML = "";
    stampsLayer.innerHTML = "";
    scsPathsLayer.innerHTML = "";

    mapData.features.forEach(ft => {
      const p = provinceById[ft.id];
      if (!p) return;

      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", ft.d);
      path.setAttribute("data-id", p.id);
      path.setAttribute("data-region", p.region);
      path.setAttribute("fill", REGION_COLORS[p.region] || "#7dd3fc");
      path.setAttribute("fill-opacity", "0.84");
      path.setAttribute("class", "province-path");
      path.addEventListener("click", (e) => handleProvinceClick(p.id, e));
      provincesLayer.appendChild(path);

      const text = document.createElementNS(NS, "text");
      text.setAttribute("x", ft.cx);
      text.setAttribute("y", ft.cy);
      text.setAttribute("data-id", p.id);
      text.setAttribute("data-region", p.region);
      text.setAttribute("class", "province-label");
      text.textContent = p.short;
      labelsLayer.appendChild(text);

      // 印章星标占位
      const star = document.createElementNS(NS, "text");
      star.setAttribute("x", ft.cx);
      star.setAttribute("y", ft.cy - 14);
      star.setAttribute("data-stamp-id", p.id);
      star.setAttribute("class", "stamp-star");
      star.textContent = stampedIds.has(p.id) ? "❄️" : "";
      stampsLayer.appendChild(star);
    });

    // 渲染南海诸岛
    (mapData.scsPaths || []).forEach(d => {
      const sp = document.createElementNS(NS, "path");
      sp.setAttribute("d", d);
      sp.setAttribute("class", "scs-path");
      scsPathsLayer.appendChild(sp);
    });

    refreshMapStates();
  }

  function refreshMapStates() {
    stampCountEl.textContent = stampedIds.size;
    document.querySelectorAll(".province-path").forEach(el => {
      const id = el.getAttribute("data-id");
      const region = el.getAttribute("data-region");
      const dimmed = activeRegion !== "ALL" && region !== activeRegion;
      el.classList.toggle("dimmed", dimmed);
      el.classList.toggle("stamped", stampedIds.has(id));
    });
    document.querySelectorAll(".province-label").forEach(el => {
      const region = el.getAttribute("data-region");
      el.classList.toggle("dimmed", activeRegion !== "ALL" && region !== activeRegion);
    });
    document.querySelectorAll(".stamp-star").forEach(el => {
      const id = el.getAttribute("data-stamp-id");
      el.textContent = stampedIds.has(id) ? "❄️" : "";
    });
  }

  function handleProvinceClick(id, event) {
    const p = provinceById[id];
    if (!p) return;

    if (event && event.clientX) {
      spawnSparkles(event.clientX, event.clientY, 12);
    }

    if (quizMode && quizTarget) {
      handleQuizAnswer(p);
      return;
    }

    openProvinceModal(p);
  }

  // 打开省份故事卡
  function openProvinceModal(p) {
    currentProvince = p;
    const g = GUIDES[p.guide] || GUIDES.elsa;

    modalEmoji.textContent = p.emoji;
    modalTitle.textContent = p.name;
    modalRegion.textContent = `${p.region}大区`;
    modalGuideImg.src = g.img;
    modalGuideName.textContent = g.role;
    modalStory.textContent = p.story;
    modalAnimal.textContent = p.animal;
    modalLandmark.textContent = p.landmark;
    modalFood.textContent = p.food;
    modalShape.textContent = p.shape;

    if (p.image) {
      storyVisual.innerHTML = `<img src="${p.image}" alt="${p.name}冰雪卡通插画" class="featured-art" />`;
    } else {
      storyVisual.innerHTML = `
        <div class="storybook-fallback">
          <div class="fallback-guide-ring">
            <img src="${g.img}" alt="${g.name}" />
            <div class="fallback-big-emoji">${p.emoji}</div>
          </div>
          <div class="fallback-caption">${g.name}带你游 · ${p.short}</div>
        </div>
      `;
    }

    updateStampButton(p.id);
    provinceModal.classList.remove("hidden");
    playVoice(`audio/${p.id}.mp3`, p.story, p.guide);
  }

  function updateStampButton(id) {
    const isStamped = stampedIds.has(id);
    btnStamp.classList.toggle("stamped", isStamped);
    stampBtnText.textContent = isStamped ? "已获得雪花印章 ✨" : "点亮雪花印章！";
  }

  function saveStamps() {
    localStorage.setItem("frozen_china_stamps", JSON.stringify([...stampedIds]));
    refreshMapStates();
  }

  // 寻宝小游戏：小雪人找找看
  function clearHints() {
    document.querySelectorAll(".province-path.hint-pulse").forEach(el => el.classList.remove("hint-pulse"));
  }

  function startQuiz() {
    quizMode = true;
    quizRound = 1;
    activeRegion = "ALL";
    document.querySelectorAll(".region-chip").forEach(c => c.classList.toggle("active", c.dataset.region === "ALL"));
    refreshMapStates();
    quizBanner.classList.remove("hidden");
    nextQuizQuestion();
  }

  function nextQuizQuestion() {
    clearHints();
    quizMisses = 0;
    // 优先抽选有精绘插画的热门省份或随机省份
    const idx = Math.floor(Math.random() * provinces.length);
    quizTarget = provinces[idx];
    quizScore.textContent = quizRound;
    quizPrompt.textContent = `“${quizTarget.quiz}”`;
    dockAvatar.src = GUIDES.olaf.img;
    dockName.textContent = GUIDES.olaf.name;
    dockText.textContent = `快在地图上点一点找到它吧！点错两次我会给你魔法提示哦！`;
    speakFallback(quizTarget.quiz);
  }

  function showQuizHint() {
    if (!quizTarget) return;
    clearHints();
    const targetPath = document.querySelector(`.province-path[data-id="${quizTarget.id}"]`);
    if (targetPath) targetPath.classList.add("hint-pulse");
    dockText.textContent = `魔法提示：它在【${quizTarget.region}】，闪闪发光的地方就是【${quizTarget.short}】哦！`;
  }

  function handleQuizAnswer(clickedProvince) {
    if (clickedProvince.id === quizTarget.id) {
      clearHints();
      stampedIds.add(clickedProvince.id);
      saveStamps();
      spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 24);
      playVoice("audio/quiz_correct.mp3", `哇哦，答对啦！就是${clickedProvince.name}！`, "olaf");
      quizRound += 1;
      setTimeout(() => {
        if (quizMode) openProvinceModal(clickedProvince);
      }, 950);
    } else {
      quizMisses += 1;
      playVoice("audio/quiz_wrong.mp3", `你点的是${clickedProvince.short}，差一点点哦，再找找看！`, "anna");
      if (quizMisses >= 2) {
        showQuizHint();
      }
    }
  }

  function exitQuiz() {
    quizMode = false;
    quizTarget = null;
    clearHints();
    quizBanner.classList.add("hidden");
    stopAudio();
    dockAvatar.src = GUIDES.elsa.img;
    dockName.textContent = GUIDES.elsa.name;
    dockText.textContent = "回到自由探索模式啦！点任意省份听故事吧～";
  }

  // 雪花旅行护照
  function openPassport() {
    passportCount.textContent = stampedIds.size;
    passportGrid.innerHTML = "";
    provinces.forEach(p => {
      const unlocked = stampedIds.has(p.id);
      const cell = document.createElement("div");
      cell.className = `passport-cell ${unlocked ? "unlocked" : ""}`;
      cell.innerHTML = `
        <span class="p-emoji">${p.emoji}</span>
        <div class="p-name">${p.short}</div>
        <div class="p-status">${unlocked ? "❄️ 已点亮" : "🔒 去探索"}</div>
      `;
      cell.addEventListener("click", () => {
        passportModal.classList.add("hidden");
        openProvinceModal(p);
      });
      passportGrid.appendChild(cell);
    });
    passportModal.classList.remove("hidden");
  }

  // 缩放与还原
  function applyTransform() {
    const cx = 500;
    const cy = 380;
    mapPanGroup.setAttribute(
      "transform",
      `translate(${cx + panX} ${cy + panY}) scale(${zoom}) translate(${-cx} ${-cy})`
    );
  }

  // 绑定按钮事件
  document.getElementById("btnWelcome").addEventListener("click", (e) => {
    spawnSparkles(e.clientX, e.clientY, 14);
    playVoice(
      "audio/welcome.mp3",
      "欢迎来到冰雪魔法中国地图，小探险家！我是冰雪姐姐，和小雪人一起去探索神奇的中国吧！",
      "elsa"
    );
  });

  document.getElementById("btnQuiz").addEventListener("click", () => {
    if (quizMode) exitQuiz();
    else startQuiz();
  });
  document.getElementById("btnQuizHint").addEventListener("click", showQuizHint);
  document.getElementById("btnQuizSkip").addEventListener("click", nextQuizQuestion);
  document.getElementById("btnQuizExit").addEventListener("click", exitQuiz);

  document.getElementById("btnPassport").addEventListener("click", openPassport);
  document.getElementById("btnClosePassport").addEventListener("click", () => {
    passportModal.classList.add("hidden");
  });

  document.getElementById("btnCloseModal").addEventListener("click", () => {
    provinceModal.classList.add("hidden");
    stopAudio();
    if (quizMode) nextQuizQuestion();
  });

  provinceModal.addEventListener("click", (e) => {
    if (e.target === provinceModal) {
      provinceModal.classList.add("hidden");
      stopAudio();
      if (quizMode) nextQuizQuestion();
    }
  });

  passportModal.addEventListener("click", (e) => {
    if (e.target === passportModal) passportModal.classList.add("hidden");
  });

  btnPlayAudio.addEventListener("click", () => {
    if (!currentProvince) return;
    playVoice(`audio/${currentProvince.id}.mp3`, currentProvince.story, currentProvince.guide);
  });

  btnStamp.addEventListener("click", (e) => {
    if (!currentProvince) return;
    const already = stampedIds.has(currentProvince.id);
    stampedIds.add(currentProvince.id);
    saveStamps();
    updateStampButton(currentProvince.id);
    spawnSparkles(e.clientX, e.clientY, 20);
    if (!already) {
      playVoice("audio/stamp_ok.mp3", "太棒啦！你点亮了一枚闪闪发光的雪花魔法印章！", "elsa");
    }
  });

  document.getElementById("btnZoomIn").addEventListener("click", () => {
    zoom = Math.min(2.6, +(zoom + 0.3).toFixed(2));
    applyTransform();
  });
  document.getElementById("btnZoomOut").addEventListener("click", () => {
    zoom = Math.max(0.9, +(zoom - 0.3).toFixed(2));
    if (zoom <= 1) { panX = 0; panY = 0; }
    applyTransform();
  });
  document.getElementById("btnZoomReset").addEventListener("click", () => {
    zoom = 1; panX = 0; panY = 0;
    applyTransform();
  });

  // 快捷城市点击
  document.querySelectorAll(".quick-pill").forEach(btn => {
    btn.addEventListener("click", (e) => handleProvinceClick(btn.dataset.id, e));
  });

  // 七大地理分区筛选
  document.querySelectorAll(".region-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      activeRegion = chip.dataset.region;
      document.querySelectorAll(".region-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      refreshMapStates();
    });
  });

  // 柔和飘雪动画
  function initSnow() {
    const canvas = document.getElementById("snowCanvas");
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const flakes = Array.from({ length: 56 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.5 + Math.random() * 3.2,
      vy: 0.4 + Math.random() * 0.9,
      vx: -0.3 + Math.random() * 0.6,
      alpha: 0.3 + Math.random() * 0.55
    }));

    function tick() {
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
      requestAnimationFrame(tick);
    }
    tick();
  }

  renderMap();
  initSnow();
})();
