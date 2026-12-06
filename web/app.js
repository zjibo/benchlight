/* ==========================================================================
   Benchlight · 小坐 — Complete User Journey Web Product Demo (v1.0)
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY_PASSES = "benchlight_passes_v1";
  const STORAGE_KEY_TRIALS = "benchlight_free_trials_v1";

  const BENCHES = [
    {
      id: "ocean",
      mood: "dusk",
      maxSeats: 7,
      shardNo: "#03",
      coords: "47.60°N, 124.37°W",
      video: "./media/ocean_loop.mp4",
      poster: "./media/ocean_poster.jpg",
      audio: "./media/ocean_audio.mp3",
      peers: ["Tokyo", "Reykjavík", "Lisbon", "Vancouver"],
      zh: {
        name: "卡拉洛奇 · 暮色海岸长椅",
        tag: "傍晚放空",
        desc: "太平洋粉橙余晖海平线，慢浪拍打黑礁与鹅卵石退潮立体声",
        enter: "走过去坐下 →",
        echoDefault: "太平洋的晚潮替你收下了白天的喧嚣。礁石淋了一整天浪，潮退之后依然安稳如初。",
        echoWithNote: (note) => `关于「${note}」——晚潮已经替你带去远海了。眼前那块黑礁石被浪拍打千百次也只是静静待着，今晚先放过自己吧。`
      },
      en: {
        name: "Kalaloch Dusk Bluff Bench",
        tag: "Dusk Unwind",
        desc: "Pacific twilight horizon, slow surf over sea stacks & stereo receding pebbles",
        enter: "Take a seat →",
        echoDefault: "The Pacific dusk tide took the noise of the day with it. Let the evening stay light.",
        echoWithNote: (note) => `About "${note}" — the receding tide has carried it offshore. Like the sea stacks in the surf, you only need to rest tonight.`
      }
    },
    {
      id: "forest",
      mood: "day",
      maxSeats: 7,
      shardNo: "#02",
      coords: "46.93°N, 121.86°W",
      video: "./media/forest_loop.mp4",
      poster: "./media/forest_poster.jpg",
      audio: "./media/forest_audio.mp3",
      peers: ["Kyoto", "Zurich", "Seattle"],
      zh: {
        name: "莫维奇 · 烟雨松林湖畔",
        tag: "焦虑降温",
        desc: "雷尼尔山薄雾穿过针叶林，山雨落入静湖与偶有远林鸟鸣",
        enter: "走过去坐下 →",
        echoDefault: "山间细雨把空气洗得很凉爽。有些紧绷不必立刻解开，淋一场安静的雾就够了。",
        echoWithNote: (note) => `你留下的「${note}」，已融进松林的雨雾里。湖面承接千万滴雨也不曾乱了分寸，慢一点走也没关系。`
      },
      en: {
        name: "Mowich Misty Pine Lake",
        tag: "Cool Anxiety",
        desc: "Alpine mist through evergreens, steady mountain rain on calm water & distant birdsong",
        enter: "Take a seat →",
        echoDefault: "Mountain rain washed the air clean. Not every knot needs untying today.",
        echoWithNote: (note) => `Your note "${note}" dissolved into the pine mist. The lake takes every raindrop and still returns to calm.`
      }
    },
    {
      id: "meadow",
      mood: "day",
      maxSeats: 7,
      shardNo: "#01",
      coords: "50.17°N, 119.27°W",
      video: "./media/meadow_loop.mp4",
      poster: "./media/meadow_poster.jpg",
      audio: "./media/meadow_audio.mp3",
      peers: ["Melbourne", "Copenhagen", "Taipei", "Oslo"],
      zh: {
        name: "卡拉马尔卡 · 晴风草坡湖岸",
        tag: "午休回血",
        desc: "白日通透天光下的开阔湖湾，金草随微风轻摆与清澈溪流声",
        enter: "走过去坐下 →",
        echoDefault: "风吹过岸坡草梢的时候，草只是顺着风弯一下腰。下午的事，留给下午再说。",
        echoWithNote: (note) => `那句「${note}」已被湖风吹散在山坡外。像岸边的草一样顺着风松一松劲，喘匀这口气再出发。`
      },
      en: {
        name: "Kalamalka Sunlit Bluff Bench",
        tag: "Daytime Breather",
        desc: "Open daylight cove, golden hillside grasses swaying in breeze & clear brook water",
        enter: "Take a seat →",
        echoDefault: "When wind crosses the bluff, the grass simply bends and lets it pass.",
        echoWithNote: (note) => `"${note}" drifted out across the bright cove. Bend softly with the wind like the bluff grass and catch your breath.`
      }
    },
    {
      id: "lake",
      mood: "dusk",
      maxSeats: 9,
      shardNo: "#01",
      coords: "49.86°N, 119.49°W",
      video: "./media/lake_loop.mp4",
      poster: "./media/lake_poster.jpg",
      audio: "./media/lake_audio.mp3",
      peers: ["Montreal", "Edinburgh", "Seoul", "Vienna", "Porto"],
      zh: {
        name: "奥肯那根 · 垂柳镜湖雪山岸",
        tag: "止息内耗",
        desc: "低垂柳枝如安静屋檐，镜面湖水映照远方雪山与浅滩轻拍声",
        enter: "走过去坐下 →",
        echoDefault: "水静下来的时候，远山自然就清晰了。你刚才给自己留出的这几分钟很珍贵。",
        echoWithNote: (note) => `把「${note}」轻轻放在岸边石头上吧。湖水不急着追赶对岸，心静下来，答案自己会浮出来。`
      },
      en: {
        name: "Okanagan Willow Mirror Shore",
        tag: "Quiet Overthinking",
        desc: "Hanging willow canopy, mirror water reflecting distant peaks & gentle shore lap",
        enter: "Take a seat →",
        echoDefault: "When the surface settles, the distant mountains appear on their own.",
        echoWithNote: (note) => `Set "${note}" down beside the shore stones. The mirror lake never rushes toward the far bank.`
      }
    },
    {
      id: "night_rain",
      mood: "night",
      maxSeats: 9,
      shardNo: "#02",
      coords: "28.12°N, 15.43°W",
      video: "./media/night_rain_loop.mp4",
      poster: "./media/night_rain_poster.jpg",
      audio: "./media/night_rain_audio.mp3",
      peers: ["London", "Taipei", "Berlin", "Singapore"],
      zh: {
        name: "拉斯帕尔马斯 · 深夜雨窗港湾",
        tag: "深夜助眠",
        desc: "夜色港湾远灯隔着雨珠微茫闪烁，连绵夜雨与极远林间低雷",
        enter: "走过去坐下 →",
        echoDefault: "夜雨替你把门外的催促都挡在了玻璃外。今夜没有任何消息需要你立刻回复。",
        echoWithNote: (note) => `「${note}」已经留在窗外的夜雨里了。灯火再忙也是窗外的事，今晚只管安心睡个好觉。`
      },
      en: {
        name: "Las Palmas Night Rain Window",
        tag: "Late-Night Sleep",
        desc: "Warm harbor lights blurred through night raindrops, steady rain & distant soft thunder",
        enter: "Take a seat →",
        echoDefault: "The night rain kept every demand outside the glass. Nothing needs your reply tonight.",
        echoWithNote: (note) => `"${note}" stayed outside in the rain. Let the harbor lights blur and give tonight back to sleep.`
      }
    },
    {
      id: "snow",
      mood: "night",
      maxSeats: 9,
      shardNo: "#01",
      coords: "58.38°N, 11.45°E",
      video: "./media/snow_loop.mp4",
      poster: "./media/snow_poster.jpg",
      audio: "./media/snow_audio.mp3",
      peers: ["Stockholm", "Helsinki", "Sapporo"],
      zh: {
        name: "通托普 · 十二月静雪松林",
        tag: "冬夜静心",
        desc: "北欧覆雪松枝与无声飘落的慢雪，极静冬林微风声（助眠可叠壁炉柴火）",
        enter: "走过去坐下 →",
        echoDefault: "十二月的雪落下来没有一点声音，把一整年的嘈杂都轻轻盖住了。",
        echoWithNote: (note) => `那句「${note}」，已经被十二月的新雪温柔盖住。冬天本来就是允许万物慢下来歇息的季节。`
      },
      en: {
        name: "Tuntorp December Snow Pines",
        tag: "Winter Stillness",
        desc: "Snow-laden Nordic pines, silent falling flakes & hushed winter air",
        enter: "Take a seat →",
        echoDefault: "December snow falls without a sound, softly blanketing a noisy year.",
        echoWithNote: (note) => `"${note}" rests quietly beneath fresh December snow. Winter was made for slowing down.`
      }
    }
  ];

  const BREATH_PATTERNS = [
    {
      id: "4-6",
      zh: "放松减压 4-6",
      en: "Relax 4-6",
      phases: [
        { type: "in", sec: 4, zh: "缓亮吸气 (4s)", en: "Inhale with light (4s)" },
        { type: "out", sec: 6, zh: "慢暗松肩呼气 (6s)", en: "Long exhale, drop shoulders (6s)" }
      ]
    },
    {
      id: "box",
      zh: "平复心慌 4-4-4-4",
      en: "Box 4-4-4-4",
      phases: [
        { type: "in", sec: 4, zh: "吸气点亮 (4s)", en: "Inhale (4s)" },
        { type: "hold", sec: 4, zh: "温润屏息 (4s)", en: "Hold softly (4s)" },
        { type: "out", sec: 4, zh: "缓慢呼气 (4s)", en: "Exhale (4s)" },
        { type: "rest", sec: 4, zh: "安静停驻 (4s)", en: "Rest empty (4s)" }
      ]
    },
    {
      id: "4-7-8",
      zh: "深度安神 4-7-8",
      en: "Calm 4-7-8",
      phases: [
        { type: "in", sec: 4, zh: "鼻吸聚光 (4s)", en: "Inhale quietly (4s)" },
        { type: "hold", sec: 7, zh: "安稳屏息 (7s)", en: "Hold gently (7s)" },
        { type: "out", sec: 8, zh: "长呼沉向椅背 (8s)", en: "Slow exhale into bench (8s)" }
      ]
    }
  ];

  const SIT_DURS = [
    { sec: 45, zh: "45秒 · 体验", en: "45s · Try" },
    { sec: 300, zh: "5 分钟", en: "5 min" },
    { sec: 900, zh: "15 分钟", en: "15 min" },
    { sec: 0, zh: "随心不限时", en: "Open-ended" }
  ];

  const MINDFUL_DURS = [
    { sec: 90, zh: "90秒 · 浓缩全流程", en: "90s · Full Demo" },
    { sec: 300, zh: "5 分钟", en: "5 min" },
    { sec: 600, zh: "10 分钟", en: "10 min" }
  ];

  const SLEEP_DURS = [
    { sec: 45, zh: "45秒 · 快速预览熄灯", en: "45s · Fast Preview" },
    { sec: 900, zh: "15 分钟", en: "15 min" },
    { sec: 1800, zh: "30 分钟", en: "30 min" }
  ];

  const MINDFUL_STEPS_COPY = {
    step1: {
      phaseZh: "第一步 · 睁眼借光松肩",
      phaseEn: "Step 1 · Soft Gaze & Unclench",
      cueZh: "先不用急着闭眼。让视线虚虚地落在长椅边这盏微光上……光亮起时吸气，光暗下时，让端着的肩膀顺着呼气往椅背上沉。",
      cueEn: "No rush to close your eyes. Rest a soft gaze on your warm bench light — inhale as it brightens, drop your shoulders as it dims."
    },
    step2: {
      phaseZh: "第二步 · 半垂眼或合眼内观",
      phaseEn: "Step 2 · Half-Lidded or Eyes Closed",
      cueZh: "现在，你可以让眼皮半垂着看这团暖意，也可以顺势轻轻合上眼……吸气时像把微暖收进胸口，呼气时感觉身体实实在在落在长椅上。",
      cueEn: "Keep your eyelids half-lowered on the glow, or let them close — draw warmth inward on the inhale, feel your weight on the bench on the exhale."
    },
    recalls: [
      {
        phaseZh: "第三步 · 声光轻叩防走神召回",
        phaseEn: "Step 3 · Gentle Chime & Light Recall",
        cueZh: "如果刚才念头飘去想别的事了，完全没关系……听一听此刻的水声与风声，把注意力温柔带回这盏呼吸的微光里。",
        cueEn: "If your mind wandered off, that is completely okay — hear the natural sound right now, and gently return to this breathing light."
      },
      {
        phaseZh: "第三步 · 身体微觉察召回",
        phaseEn: "Step 3 · Body Softening Recall",
        cueZh: "留意一下眉心和咬肌，是不是又不知不觉用力了？趁着下一次微光变暗，把它彻底松开。",
        cueEn: "Notice your brow and jaw — if tension crept back in, let it melt away as the light dims."
      }
    ]
  };

  // App State
  const state = {
    lang: "zh",
    moodFilter: "all",
    isPro: false,
    freeTrialsLeft: loadFreeTrials(),
    passes: loadPasses(),
    pendingProCallback: null,

    // Active Sanctuary Session
    inSanctuary: false,
    bench: BENCHES[0],
    mode: "sit", // "sit" | "mindful" | "sleep"
    selfLit: false,
    soloMode: false,
    peers: [],
    nodCooldownUntil: 0,

    sitDurSec: 45,
    mindfulDurSec: 90,
    sleepDurSec: 45,
    extraSec: 0,
    breathPatternId: "4-6",
    voiceCueEnabled: false,

    sessionStartMs: 0,
    modeStartMs: 0,
    bellFired: false,
    mindfulStepStage: 0,
    lastRecallIndex: -1,
    heartNote: "",
    lastGeneratedPass: null
  };

  function loadPasses() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PASSES);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function savePasses() {
    try {
      localStorage.setItem(STORAGE_KEY_PASSES, JSON.stringify(state.passes));
    } catch (_) {}
  }

  function loadFreeTrials() {
    try {
      const v = localStorage.getItem(STORAGE_KEY_TRIALS);
      return v !== null ? Math.max(0, parseInt(v, 10)) : 3;
    } catch (_) {
      return 3;
    }
  }

  function saveFreeTrials() {
    try {
      localStorage.setItem(STORAGE_KEY_TRIALS, String(state.freeTrialsLeft));
    } catch (_) {}
  }

  // ==================== AUDIO & SUBTLE WOOD SETTLE ENGINE ====================
  const ambientAudio = new Audio();
  ambientAudio.loop = true;
  const hearthAudio = new Audio("./media/hearth_fire.mp3");
  hearthAudio.loop = true;
  const chimeAudio = new Audio("./media/wind_chime.mp3");
  const bellAudio = new Audio("./media/distant_bell.mp3");

  let audioCtx = null;
  let fadeTimer = null;
  let rafId = null;
  let nodCooldownTimer = null;
  let autoLightTimer = null;

  function playWoodSettle() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(112, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.17);
      filter.type = "lowpass";
      filter.frequency.value = 240;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch (_) {}
  }

  function playChimeSoft(vol = 0.42) {
    try {
      chimeAudio.currentTime = 0;
      chimeAudio.volume = vol;
      chimeAudio.play().catch(() => {});
    } catch (_) {}
  }

  function playDistantBell() {
    try {
      bellAudio.currentTime = 0;
      bellAudio.volume = 0.65;
      bellAudio.play().catch(() => {});
    } catch (_) {}
  }

  function speakShortCue(text) {
    if (!state.voiceCueEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = state.lang === "zh" ? "zh-CN" : "en-US";
      u.rate = 0.85;
      u.pitch = 0.94;
      u.volume = 0.55;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function startAmbientSound(src) {
    if (fadeTimer) clearInterval(fadeTimer);
    ambientAudio.src = src;
    const targetVol = Number(document.getElementById("ambientVolSlider").value) / 100;
    ambientAudio.volume = 0.02;
    ambientAudio.play().catch(() => {});
    let step = 0;
    fadeTimer = setInterval(() => {
      step++;
      ambientAudio.volume = Math.min(targetVol, (step / 18) * targetVol);
      if (step >= 18) clearInterval(fadeTimer);
    }, 90);
  }

  function stopAllAudio() {
    if (fadeTimer) clearInterval(fadeTimer);
    ambientAudio.pause();
    hearthAudio.pause();
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  // ==================== PRO ACCESS & FREE TRIAL GATE ====================
  function requireProOrTrial(onAllowed) {
    if (state.isPro) {
      onAllowed(false);
      return;
    }
    if (state.freeTrialsLeft > 0) {
      state.freeTrialsLeft -= 1;
      saveFreeTrials();
      renderCorridorHeader();
      onAllowed(true);
      return;
    }
    state.pendingProCallback = () => onAllowed(false);
    document.getElementById("proModal").classList.remove("hidden");
  }

  // ==================== CORRIDOR (VIEW 1) RENDERING ====================
  const $ = (id) => document.getElementById(id);

  function renderCorridorHeader() {
    const zh = state.lang === "zh";
    $("brandTitle").textContent = zh ? "Benchlight · 小坐" : "Benchlight";
    $("brandSlogan").textContent = zh
      ? "坐一会儿，点亮心中的光 · Sit awhile, light up within"
      : "Sit awhile on a real bench on Earth · Light up within";
    $("lblPassbookBtn").textContent = zh ? "微光票册" : "Passbook";
    $("passbookCountBadge").textContent = String(state.passes.length);

    const tierBtn = $("tierStatusBtn");
    if (state.isPro) {
      $("lblTierStatus").textContent = zh ? "✦ Pro 守光人已开启" : "✦ Pro Lightkeeper Active";
      tierBtn.classList.add("pro-active");
      $("lblRoleSwitch").textContent = zh ? "切回免费身份预览" : "Switch to Free Tier";
    } else {
      $("lblTierStatus").textContent = zh
        ? `免费体验券 · 剩 ${state.freeTrialsLeft} 次`
        : `Free Trials · ${state.freeTrialsLeft} left`;
      tierBtn.classList.remove("pro-active");
      $("lblRoleSwitch").textContent = zh ? "一键预览 Pro 身份" : "Preview Pro Tier";
    }

    $("corridorHeading").textContent = zh
      ? "选一张真实世界的长椅，推门直接坐下"
      : "Pick a real-world bench and take a quiet seat";
    $("corridorSub").textContent = zh
      ? "全部 6 张真实长椅永久免费开放 · 100% 固定三脚架实拍与野外立体声收音 · 免登录零打扰"
      : "All 6 real benches 100% free forever · Locked-off camera footage & stereo field recordings · Zero login";
    $("corridorFootLeft").textContent = zh
      ? "外皮「纯静坐」永远零人声不唠叨；想深度减压或入睡时，可在长椅内切入「微光正念」或「睡前助眠舱」。"
      : "Pure Sit stays 100% voice-free; switch seamlessly into Light Mindfulness or Sleep Cabin whenever needed.";
    $("corridorFootRight").textContent = zh
      ? "每张长椅限 7–9 人并肩 · 满员自动分流新长椅"
      : "Capped at 7–9 companions per bench · Auto-sharded";
  }

  function renderMoodFilters() {
    const filters = [
      { id: "all", zh: "全部 6 张长椅", en: "All 6 Benches" },
      { id: "day", zh: "白天喘息 · 降温", en: "Daytime Breather" },
      { id: "dusk", zh: "傍晚放空 · 止耗", en: "Dusk Unwind" },
      { id: "night", zh: "深夜听雨 · 冬雪助眠", en: "Night & Winter Sleep" }
    ];
    const wrap = $("moodFilterBar");
    wrap.innerHTML = "";
    filters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip ${state.moodFilter === f.id ? "active" : ""}`;
      btn.textContent = f[state.lang];
      btn.addEventListener("click", () => {
        state.moodFilter = f.id;
        renderMoodFilters();
        renderBenchGrid();
      });
      wrap.appendChild(btn);
    });
  }

  function renderBenchGrid() {
    const grid = $("benchCardsGrid");
    grid.innerHTML = "";
    const list = state.moodFilter === "all"
      ? BENCHES
      : BENCHES.filter((b) => b.mood === state.moodFilter);

    list.forEach((b) => {
      const copy = b[state.lang];
      const seatLabel = state.lang === "zh"
        ? `${b.shardNo} 号椅 · ${b.peers.length + 1}/${b.maxSeats} 在坐`
        : `${b.shardNo} · ${b.peers.length + 1}/${b.maxSeats} seated`;
      const card = document.createElement("button");
      card.type = "button";
      card.id = `benchCard-${b.id}`;
      card.className = "bench-card";
      card.innerHTML = `
        <div class="bench-media-wrap">
          <img src="${b.poster}" alt="${copy.name}" loading="lazy" />
          <div class="bench-card-top-tags">
            <span class="mood-tag">${copy.tag}</span>
            <span class="seat-pill"><span class="seat-pill-dot"></span>${seatLabel}</span>
          </div>
        </div>
        <div class="bench-card-body">
          <div class="bench-card-title">${copy.name}</div>
          <p class="bench-card-desc">${copy.desc}</p>
          <div class="bench-card-foot">
            <span class="bench-coords">${b.coords}</span>
            <span class="enter-link">${copy.enter}</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => enterSanctuary(b));
      grid.appendChild(card);
    });
  }

  // ==================== SANCTUARY (VIEW 2) & 3-ZONE ENGINE ====================
  function triggerRailRipple() {
    const ripple = $("railRipple");
    ripple.classList.remove("animate");
    void ripple.offsetWidth;
    ripple.classList.add("animate");
  }

  function renderBenchRail() {
    const row = $("seatLightsRow");
    row.innerHTML = "";
    const max = state.bench.maxSeats;
    const selfIdx = 2;
    const peerSlots = [0, 4, 1, 5, 6, 3, 7, 8].filter((idx) => idx !== selfIdx);
    const activePeerSlots = new Set();
    if (!state.soloMode) {
      for (let i = 0; i < state.peers.length && i < peerSlots.length; i++) {
        activePeerSlots.add(peerSlots[i]);
      }
    }

    for (let i = 0; i < max; i++) {
      const dot = document.createElement("span");
      if (i === selfIdx) {
        dot.id = "selfSeatLight";
        dot.className = `seat-dot ${state.selfLit ? "self-lit" : "self-unlit"}`;
        dot.title = state.lang === "zh" ? "属于你的微光（轻触点亮）" : "Your Benchlight";
        dot.addEventListener("click", () => {
          if (!state.selfLit) kindleSelfLight();
        });
      } else if (activePeerSlots.has(i)) {
        dot.className = "seat-dot peer";
      } else {
        dot.className = "seat-dot";
      }
      row.appendChild(dot);
    }

    updatePresenceCaption();
    $("soloBenchBtn").classList.toggle("active", state.soloMode);
    $("soloBenchBtn").textContent = state.lang === "zh"
      ? (state.soloMode ? "独处包场中" : "独处包场 · Pro")
      : (state.soloMode ? "Solo Bench On" : "Solo Bench · Pro");
  }

  function updatePresenceCaption(overrideMsg) {
    if (overrideMsg) {
      $("presenceStatusText").textContent = overrideMsg;
      return;
    }
    const zh = state.lang === "zh";
    if (!state.selfLit) {
      $("presenceStatusText").textContent = zh
        ? "轻触虚线圆点，点亮你面前的长椅微光"
        : "Tap the dashed circle to kindle your bench light";
      return;
    }
    if (state.soloMode) {
      $("presenceStatusText").textContent = zh
        ? "独处包场中 · 此刻整张长椅只有你与眼前的风景"
        : "Solo bench active · Just you and the horizon";
      return;
    }
    const cities = state.peers.slice(0, 3).join(" · ");
    $("presenceStatusText").textContent = zh
      ? `此刻有 ${state.peers.length} 盏微光与你并肩静坐（${cities}）`
      : `${state.peers.length} lights quietly beside you (${cities})`;
  }

  function kindleSelfLight() {
    if (state.selfLit) return;
    state.selfLit = true;
    playWoodSettle();
    triggerRailRipple();
    renderBenchRail();
  }

  function enterSanctuary(bench) {
    state.inSanctuary = true;
    state.bench = bench;
    state.mode = "sit";
    state.selfLit = false;
    state.soloMode = false;
    state.peers = [...bench.peers];
    state.extraSec = 0;
    state.bellFired = false;
    state.heartNote = "";
    state.sessionStartMs = Date.now();
    state.modeStartMs = Date.now();

    $("corridorView").classList.add("hidden");
    $("sanctuaryView").classList.remove("hidden");
    $("gentleBellBar").classList.add("hidden");
    $("heartNoteDissolveToast").classList.add("hidden");
    $("heartNoteForm").classList.add("hidden");
    $("heartNoteCollapsed").classList.remove("hidden");
    $("heartNoteInput").value = "";

    const video = $("povVideo");
    video.classList.remove("settled", "mindful-dim");
    video.poster = bench.poster;
    video.src = bench.video;
    video.load();
    video.play().catch(() => {});
    requestAnimationFrame(() => {
      setTimeout(() => video.classList.add("settled"), 90);
    });

    startAmbientSound(bench.audio);
    playWoodSettle();
    applySanctuaryText();
    applyModeUI();
    renderBenchRail();

    // Auto-kindle user's warm light gently after 2.2s if they simply lean back
    if (autoLightTimer) clearTimeout(autoLightTimer);
    autoLightTimer = setTimeout(() => {
      if (state.inSanctuary && !state.selfLit) kindleSelfLight();
    }, 2200);

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tickSanctuaryLoop);
  }

  function applySanctuaryText() {
    const zh = state.lang === "zh";
    $("activePlaceName").textContent = state.bench[state.lang].name;
    $("activePlaceCoords").textContent = state.bench.coords;
    $("fullscreenToggleBtn").textContent = zh ? "满屏看景" : "Fullscreen";
    $("exitFullscreenFloatBtn").textContent = zh ? "退出满屏" : "Exit Fullscreen";
    $("leaveBenchBtn").textContent = zh ? "起身离开" : "Stand Up";
    $("lblTabSit").textContent = zh ? "纯静坐 · 放空" : "Just Sit";
    $("lblTabMindful").textContent = zh ? "微光正念 · 调息" : "Light Mindfulness";
    $("lblTabSleep").textContent = zh ? "睡前助眠 · 熄灯" : "Sleep Cabin";
    $("lblSitDur").textContent = zh ? "小坐时长：" : "Duration:";
    $("lblAmbientVol").textContent = zh ? "现场原声" : "Field Sound";
    $("lblBreathPattern").textContent = zh ? "呼吸节律：" : "Rhythm:";
    $("lblMindfulDur").textContent = zh ? "练习时长：" : "Session:";
    $("testRecallBtn").textContent = zh ? "试听「走神声光召回」" : "Test Recall Chime";
    $("voiceCueToggleBtn").textContent = zh
      ? `人声短口令：${state.voiceCueEnabled ? "开" : "关"}`
      : `Voice Cue: ${state.voiceCueEnabled ? "On" : "Off"}`;
    $("lblSleepDur").textContent = zh ? "助眠定时：" : "Sleep Timer:";
    $("lblHearthMix").textContent = zh ? "叠加壁炉柴火声" : "Hearth Fire Mix";
    $("heartNoteHint").textContent = zh
      ? "心里堵着事？写几个字随风散去，不在坐中打扰，起身时留在纪念票根上。"
      : "Carrying a worry? Release a short note into the wind — echoed quietly on your souvenir pass when you leave.";
    $("openHeartNoteBtn").textContent = zh ? "留一句心事随风散去" : "Release a Note";
    $("sendHeartNoteBtn").textContent = zh ? "随风散去" : "Let It Drift";
    $("cancelHeartNoteBtn").textContent = zh ? "收起" : "Close";
    $("stayLongerBtn").textContent = zh ? "再多坐 5 分钟" : "+5 Minutes";
    $("finishAndCollectBtn").textContent = zh ? "起身 · 收下小坐纪念票" : "Stand Up · Collect Pass";
    updateNodButtonLabel();
    renderSubOptionChips();
  }

  function renderSubOptionChips() {
    // 1. Sit duration options
    const sitWrap = $("sitDurOptions");
    sitWrap.innerHTML = "";
    SIT_DURS.forEach((d) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `opt-chip ${state.sitDurSec === d.sec ? "active" : ""}`;
      b.textContent = d[state.lang];
      b.addEventListener("click", () => {
        state.sitDurSec = d.sec;
        state.modeStartMs = Date.now();
        state.extraSec = 0;
        state.bellFired = false;
        $("gentleBellBar").classList.add("hidden");
        renderSubOptionChips();
      });
      sitWrap.appendChild(b);
    });

    // 2. Breath patterns
    const bpWrap = $("breathPatternOptions");
    bpWrap.innerHTML = "";
    BREATH_PATTERNS.forEach((bp) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `opt-chip ${state.breathPatternId === bp.id ? "active" : ""}`;
      b.textContent = bp[state.lang];
      b.addEventListener("click", () => {
        state.breathPatternId = bp.id;
        renderSubOptionChips();
      });
      bpWrap.appendChild(b);
    });

    // 3. Mindful durations
    const mdWrap = $("mindfulDurOptions");
    mdWrap.innerHTML = "";
    MINDFUL_DURS.forEach((d) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `opt-chip ${state.mindfulDurSec === d.sec ? "active" : ""}`;
      b.textContent = d[state.lang];
      b.addEventListener("click", () => {
        state.mindfulDurSec = d.sec;
        state.modeStartMs = Date.now();
        state.extraSec = 0;
        state.bellFired = false;
        state.mindfulStepStage = 0;
        state.lastRecallIndex = -1;
        $("gentleBellBar").classList.add("hidden");
        renderSubOptionChips();
      });
      mdWrap.appendChild(b);
    });

    // 4. Sleep durations
    const sdWrap = $("sleepDurOptions");
    sdWrap.innerHTML = "";
    SLEEP_DURS.forEach((d) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `opt-chip ${state.sleepDurSec === d.sec ? "active" : ""}`;
      b.textContent = d[state.lang];
      b.addEventListener("click", () => {
        state.sleepDurSec = d.sec;
        state.modeStartMs = Date.now();
        state.extraSec = 0;
        state.bellFired = false;
        $("gentleBellBar").classList.add("hidden");
        renderSubOptionChips();
      });
      sdWrap.appendChild(b);
    });
  }

  function switchMode(targetMode) {
    if (targetMode === state.mode) return;
    const activate = (usedFreeTrial) => {
      state.mode = targetMode;
      state.modeStartMs = Date.now();
      state.extraSec = 0;
      state.bellFired = false;
      state.mindfulStepStage = 0;
      state.lastRecallIndex = -1;
      $("gentleBellBar").classList.add("hidden");
      if (!state.selfLit) kindleSelfLight();
      applyModeUI();

      if (usedFreeTrial) {
        const msg = state.lang === "zh"
          ? `已使用 1 张免费体验券开启（剩余 ${state.freeTrialsLeft} 次）`
          : `1 free trial used (${state.freeTrialsLeft} remaining)`;
        updatePresenceCaption(msg);
        setTimeout(() => {
          if (state.inSanctuary) updatePresenceCaption();
        }, 3600);
      }
    };

    if (targetMode === "sit") {
      activate(false);
    } else {
      requireProOrTrial(activate);
    }
  }

  function applyModeUI() {
    $("tabJustSit").classList.toggle("active", state.mode === "sit");
    $("tabMindfulness").classList.toggle("active", state.mode === "mindful");
    $("tabSleepCabin").classList.toggle("active", state.mode === "sleep");

    $("panelJustSit").classList.toggle("hidden", state.mode !== "sit");
    $("panelMindfulness").classList.toggle("hidden", state.mode !== "mindful");
    $("panelSleepCabin").classList.toggle("hidden", state.mode !== "sleep");

    const video = $("povVideo");
    const theater = $("theaterUnit");
    const sleepVeil = $("sleepDimVeil");

    if (state.mode === "sit") {
      video.classList.remove("mindful-dim");
      theater.classList.remove("mindful-glow");
      sleepVeil.style.opacity = "0";
      document.documentElement.style.setProperty("--self-light-scale", "1");
      hearthAudio.pause();
    } else if (state.mode === "mindful") {
      video.classList.add("mindful-dim");
      theater.classList.add("mindful-glow");
      sleepVeil.style.opacity = "0";
      hearthAudio.pause();
      setMindfulStepCopy(1, true);
    } else if (state.mode === "sleep") {
      video.classList.remove("mindful-dim");
      theater.classList.remove("mindful-glow");
      document.documentElement.style.setProperty("--self-light-scale", "1");
      hearthAudio.volume = Number($("hearthMixSlider").value) / 100;
      hearthAudio.play().catch(() => {});
    }
  }

  function setMindfulStepCopy(stepNum, speak) {
    const zh = state.lang === "zh";
    if (stepNum === 1) {
      $("mindfulPhaseLabel").textContent = zh ? MINDFUL_STEPS_COPY.step1.phaseZh : MINDFUL_STEPS_COPY.step1.phaseEn;
      $("mindfulCueText").textContent = zh ? MINDFUL_STEPS_COPY.step1.cueZh : MINDFUL_STEPS_COPY.step1.cueEn;
      if (speak) speakShortCue($("mindfulCueText").textContent);
    } else if (stepNum === 2) {
      $("mindfulPhaseLabel").textContent = zh ? MINDFUL_STEPS_COPY.step2.phaseZh : MINDFUL_STEPS_COPY.step2.phaseEn;
      $("mindfulCueText").textContent = zh ? MINDFUL_STEPS_COPY.step2.cueZh : MINDFUL_STEPS_COPY.step2.cueEn;
      if (speak) speakShortCue($("mindfulCueText").textContent);
    }
  }

  function fireMindfulRecall(recallIdx) {
    const item = MINDFUL_STEPS_COPY.recalls[recallIdx % MINDFUL_STEPS_COPY.recalls.length];
    const zh = state.lang === "zh";
    playChimeSoft(0.48);
    triggerRailRipple();
    $("mindfulPhaseLabel").textContent = zh ? item.phaseZh : item.phaseEn;
    $("mindfulCueText").textContent = zh ? item.cueZh : item.cueEn;
    speakShortCue($("mindfulCueText").textContent);
  }

  // ==================== 60FPS SANCTUARY RUNTIME LOOP ====================
  function tickSanctuaryLoop() {
    if (!state.inSanctuary) return;
    const now = Date.now();
    const modeElapsed = (now - state.modeStartMs) / 1000;

    let targetDur = 0;
    if (state.mode === "sit") targetDur = state.sitDurSec;
    else if (state.mode === "mindful") targetDur = state.mindfulDurSec;
    else if (state.mode === "sleep") targetDur = state.sleepDurSec;

    const totalTarget = targetDur > 0 ? targetDur + state.extraSec : 0;
    if (totalTarget > 0) {
      const pct = Math.min(100, (modeElapsed / totalTarget) * 100);
      $("railHorizonProgress").style.width = `${pct.toFixed(1)}%`;
    } else {
      $("railHorizonProgress").style.width = "0%";
    }

    // Mode-specific real-time sensory logic
    if (state.mode === "mindful") {
      // 1. Compute breathing light scale & halo
      const bp = BREATH_PATTERNS.find((p) => p.id === state.breathPatternId) || BREATH_PATTERNS[0];
      const cycleSec = bp.phases.reduce((acc, ph) => acc + ph.sec, 0);
      let rem = modeElapsed % cycleSec;
      let curPhase = bp.phases[0];
      for (const ph of bp.phases) {
        if (rem <= ph.sec) {
          curPhase = ph;
          break;
        }
        rem -= ph.sec;
      }
      const prog = Math.min(1, Math.max(0, rem / curPhase.sec));
      let scale = 1.0;
      if (curPhase.type === "in") scale = 0.88 + 0.54 * Math.sin(prog * Math.PI * 0.5);
      else if (curPhase.type === "hold") scale = 1.42;
      else if (curPhase.type === "out") scale = 1.42 - 0.54 * Math.sin(prog * Math.PI * 0.5);
      else scale = 0.88;

      document.documentElement.style.setProperty("--self-light-scale", scale.toFixed(3));
      const glowAlpha = (0.12 + (scale - 0.88) * 0.42).toFixed(3);
      document.documentElement.style.setProperty("--breath-glow", `rgba(246, 196, 103, ${glowAlpha})`);
      $("mindfulBreathReadout").textContent = curPhase[state.lang];

      // 2. Step 1 -> Step 2 -> Periodic Light-Tap Recall
      const isShortDemo = totalTarget <= 100;
      const step2At = isShortDemo ? 22 : 75;
      const recallStart = isShortDemo ? 48 : 135;
      const recallEvery = isShortDemo ? 26 : 90;

      if (state.mindfulStepStage === 0) {
        state.mindfulStepStage = 1;
      } else if (state.mindfulStepStage === 1 && modeElapsed >= step2At) {
        state.mindfulStepStage = 2;
        setMindfulStepCopy(2, true);
      }

      if (modeElapsed >= recallStart && (!totalTarget || modeElapsed < totalTarget - 6)) {
        const rIdx = Math.floor((modeElapsed - recallStart) / recallEvery);
        if (rIdx > state.lastRecallIndex) {
          state.lastRecallIndex = rIdx;
          fireMindfulRecall(rIdx);
        }
      }
    } else if (state.mode === "sleep" && totalTarget > 0) {
      const p = Math.min(1, modeElapsed / totalTarget);
      const veilOpacity = Math.min(0.96, p * 0.96);
      $("sleepDimVeil").style.opacity = veilOpacity.toFixed(3);
      const brightPct = Math.max(4, Math.round((1 - veilOpacity) * 100));
      $("sleepDimPercentReadout").textContent = state.lang === "zh"
        ? `当前画面亮度 ${brightPct}%`
        : `Screen brightness ${brightPct}%`;

      // Smooth audio fade-out in final 20% of sleep timer
      if (p > 0.8) {
        const fadeFactor = Math.max(0, (1 - p) / 0.2);
        const baseAmb = Number($("ambientVolSlider").value) / 100;
        const baseHearth = Number($("hearthMixSlider").value) / 100;
        ambientAudio.volume = baseAmb * fadeFactor;
        hearthAudio.volume = baseHearth * fadeFactor;
      }
    }

    // Check gentle time completion
    if (totalTarget > 0 && !state.bellFired && modeElapsed >= totalTarget) {
      state.bellFired = true;
      if (state.mode === "sleep") {
        stopAllAudio();
        $("povVideo").pause();
        $("sleepStatusBadge").textContent = state.lang === "zh" ? "已安静停播 · 晚安" : "Audio faded out · Goodnight";
      } else {
        playDistantBell();
        // Smoothly restore clear bright view after Light Mindfulness completes!
        if (state.mode === "mindful") {
          $("povVideo").classList.remove("mindful-dim");
          $("theaterUnit").classList.remove("mindful-glow");
        }
      }
      $("gentleBellText").textContent = state.lang === "zh"
        ? (state.mode === "mindful" ? "远处钟声轻响，这场微光正念圆满结束了，视野已缓缓复明。" : "远处传来小镇钟声，约定的小坐时间到了。")
        : (state.mode === "mindful" ? "A distant bell marks the end of your mindful sit — the view is clear again." : "A distant town bell softly marks your planned sit.");
      $("gentleBellBar").classList.remove("hidden");
    }

    rafId = requestAnimationFrame(tickSanctuaryLoop);
  }

  // ==================== STAND UP & SOUVENIR PASS + PNG EXPORT ====================
  function leaveSanctuary(forceShowTicket) {
    const elapsedSec = Math.max(1, Math.round((Date.now() - state.sessionStartMs) / 1000));
    const finishedMode = state.mode;
    const bench = state.bench;
    const note = state.heartNote.trim();
    const peerCount = state.soloMode ? 0 : state.peers.length;

    state.inSanctuary = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (autoLightTimer) clearTimeout(autoLightTimer);
    stopAllAudio();
    $("povVideo").pause();
    exitCinemaFullscreen();

    $("sanctuaryView").classList.add("hidden");
    $("corridorView").classList.remove("hidden");

    if (forceShowTicket || elapsedSec >= 5 || note.length > 0) {
      const zh = state.lang === "zh";
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;
      const durStr = mins > 0
        ? (zh ? `${mins}分${secs}秒` : `${mins}m ${secs}s`)
        : (zh ? `${secs} 秒` : `${secs}s`);
      const modeName = finishedMode === "mindful"
        ? (zh ? "微光正念" : "Light Mindful")
        : finishedMode === "sleep"
          ? (zh ? "睡前助眠" : "Sleep Cabin")
          : (zh ? "纯静坐" : "Just Sit");
      const peerStr = state.soloMode
        ? (zh ? "独处包场" : "Solo Bench")
        : (zh ? `${peerCount} 盏微光` : `${peerCount} lights`);

      const copy = bench[state.lang];
      const reflection = note ? copy.echoWithNote(note) : copy.echoDefault;

      const record = {
        id: Date.now(),
        benchId: bench.id,
        poster: bench.poster,
        placeZh: bench.zh.name,
        placeEn: bench.en.name,
        coords: bench.coords,
        elapsedSec,
        durStr,
        mode: finishedMode,
        modeName,
        peerStr,
        note,
        reflection,
        createdAt: new Date().toLocaleString(zh ? "zh-CN" : "en-US", {
          month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
        })
      };

      state.lastGeneratedPass = record;
      state.passes.unshift(record);
      savePasses();
      renderCorridorHeader();
      openPassModal(record);
    } else {
      renderCorridorHeader();
    }
  }

  function openPassModal(rec) {
    const zh = state.lang === "zh";
    $("passModalTitle").textContent = zh ? "心中的光，已温暖点亮" : "A Quiet Light Within";
    $("passModalSubtitle").textContent = `${rec.createdAt} · Benchlight Souvenir Pass`;
    $("ticketPhoto").src = rec.poster;
    $("ticketPlaceName").textContent = zh ? rec.placeZh : rec.placeEn;
    $("ticketPlaceCoords").textContent = rec.coords;
    $("lblTicketDur").textContent = zh ? "停留时长" : "Duration";
    $("ticketDurVal").textContent = rec.durStr;
    $("lblTicketMode").textContent = zh ? "小坐方式" : "Mode";
    $("ticketModeVal").textContent = rec.modeName;
    $("lblTicketPeers").textContent = zh ? "并肩微光" : "Beside You";
    $("ticketPeersVal").textContent = rec.peerStr;
    $("ticketStubOrigin").textContent = rec.note
      ? (zh ? `票根回响 · 回应你随风散去的心事` : `Ticket Stub Echo · For your released note`)
      : (zh ? "票根回响 · 当刻长椅留白" : "Ticket Stub Echo");
    $("ticketStubReflection").textContent = rec.reflection;
    $("downloadTicketPngBtn").textContent = zh ? "保存高清纪念票 PNG" : "Download Souvenir PNG";
    $("closePassModalBtn").textContent = zh ? "收入票册 · 返回走廊" : "Save to Passbook";
    $("passModal").classList.remove("hidden");
  }

  function downloadSouvenirPng() {
    const rec = state.lastGeneratedPass;
    if (!rec) return;
    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 560;
    const g = c.getContext("2d");

    g.fillStyle = "#100E0C";
    g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = "rgba(246, 196, 103, 0.35)";
    g.lineWidth = 2;
    g.strokeRect(18, 18, c.width - 36, c.height - 36);

    const img = $("ticketPhoto");
    if (img && img.complete && img.naturalWidth > 0) {
      g.drawImage(img, 36, 36, c.width - 72, 240);
    }

    g.fillStyle = "#F3EFEA";
    g.font = "600 28px Georgia, serif";
    g.fillText(state.lang === "zh" ? rec.placeZh : rec.placeEn, 44, 322);

    g.fillStyle = "#9C9288";
    g.font = "16px monospace";
    g.fillText(`${rec.coords}  ·  ${rec.createdAt}  ·  ${rec.modeName} (${rec.durStr})`, 44, 354);

    g.strokeStyle = "rgba(246, 196, 103, 0.45)";
    g.beginPath();
    g.moveTo(44, 382);
    g.lineTo(c.width - 44, 382);
    g.stroke();

    g.fillStyle = "#F6C467";
    g.font = "italic 20px Georgia, serif";
    const text = rec.reflection;
    const maxChars = state.lang === "zh" ? 36 : 68;
    for (let i = 0, line = 0; i < text.length && line < 3; i += maxChars, line++) {
      g.fillText(text.slice(i, i + maxChars), 44, 424 + line * 32);
    }

    g.fillStyle = "#7D746B";
    g.font = "14px sans-serif";
    g.fillText("Benchlight · 小坐 — Sit awhile, light up within.", 44, 520);

    const link = document.createElement("a");
    link.download = `benchlight-pass-${rec.benchId}.png`;
    link.href = c.toDataURL("image/png");
    link.click();
  }

  // ==================== PASSBOOK JOURNAL MODAL ====================
  function openPassbookModal() {
    const zh = state.lang === "zh";
    $("passbookTitle").textContent = zh ? "我的微光票册" : "My Benchlight Passbook";
    $("statTotalSits").textContent = String(state.passes.length);
    const totalSec = state.passes.reduce((s, p) => s + (p.elapsedSec || 0), 0);
    $("statTotalMins").textContent = totalSec >= 60 ? `${Math.ceil(totalSec / 60)}m` : `${totalSec}s`;
    const uniquePlaces = new Set(state.passes.map((p) => p.benchId)).size;
    $("statBenchesVisited").textContent = `${uniquePlaces} / 6`;

    const listWrap = $("passbookHistoryList");
    listWrap.innerHTML = "";
    if (state.passes.length === 0) {
      listWrap.innerHTML = `<div class="presence-status" style="padding:18px 4px;">${
        zh ? "还没有小坐记录。选一张真实长椅坐一会儿，起身时会自动为你留存纪念票。" : "No souvenir passes yet. Sit awhile on any bench to collect your first pass."
      }</div>`;
    } else {
      state.passes.forEach((p) => {
        const row = document.createElement("div");
        row.className = "pass-history-item";
        row.innerHTML = `
          <img class="pass-history-thumb" src="${p.poster}" alt="" />
          <div style="flex:1; min-width:0;">
            <div style="display:flex; justify-content:space-between; gap:8px;">
              <strong style="font-size:13px; color:var(--text-primary);">${zh ? p.placeZh : p.placeEn}</strong>
              <span class="bench-coords" style="font-size:11px; color:var(--text-muted);">${p.createdAt} · ${p.modeName} · ${p.durStr}</span>
            </div>
            <p style="font-size:12px; color:var(--text-secondary); margin-top:4px;">${p.reflection}</p>
          </div>
        `;
        listWrap.appendChild(row);
      });
    }
    $("passbookModal").classList.remove("hidden");
  }

  // ==================== QUIET NOD & FULLSCREEN HELPERS ====================
  function updateNodButtonLabel() {
    const btn = $("quietNodBtn");
    const rem = Math.ceil((state.nodCooldownUntil - Date.now()) / 1000);
    const zh = state.lang === "zh";
    if (rem > 0) {
      btn.disabled = true;
      btn.textContent = zh ? `微光余韵 · ${rem}s` : `Resting · ${rem}s`;
    } else {
      btn.disabled = false;
      btn.textContent = zh ? "轻轻点头致意" : "Quiet Nod";
    }
  }

  function enterCinemaFullscreen() {
    const unit = $("theaterUnit");
    $("exitFullscreenFloatBtn").classList.remove("hidden");
    if (unit.requestFullscreen) {
      unit.requestFullscreen().catch(() => {});
    }
  }

  function exitCinemaFullscreen() {
    $("exitFullscreenFloatBtn").classList.add("hidden");
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  // ==================== EVENT LISTENERS ====================
  $("openPassbookBtn").addEventListener("click", openPassbookModal);
  $("closePassbookBtn").addEventListener("click", () => $("passbookModal").classList.add("hidden"));

  $("tierStatusBtn").addEventListener("click", () => $("proModal").classList.remove("hidden"));
  $("demoRoleToggleBtn").addEventListener("click", () => {
    state.isPro = !state.isPro;
    renderCorridorHeader();
  });

  $("langSwitchBtn").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    renderCorridorHeader();
    renderMoodFilters();
    renderBenchGrid();
    if (state.inSanctuary) {
      applySanctuaryText();
      renderBenchRail();
    }
  });

  $("leaveBenchBtn").addEventListener("click", () => leaveSanctuary(true));
  $("finishAndCollectBtn").addEventListener("click", () => leaveSanctuary(true));
  $("stayLongerBtn").addEventListener("click", () => {
    state.extraSec += 300;
    state.bellFired = false;
    $("gentleBellBar").classList.add("hidden");
    if (state.mode === "mindful") {
      $("povVideo").classList.add("mindful-dim");
      $("theaterUnit").classList.add("mindful-glow");
    }
  });

  $("fullscreenToggleBtn").addEventListener("click", enterCinemaFullscreen);
  $("exitFullscreenFloatBtn").addEventListener("click", exitCinemaFullscreen);
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) $("exitFullscreenFloatBtn").classList.add("hidden");
  });

  $("tabJustSit").addEventListener("click", () => switchMode("sit"));
  $("tabMindfulness").addEventListener("click", () => switchMode("mindful"));
  $("tabSleepCabin").addEventListener("click", () => switchMode("sleep"));

  $("ambientVolSlider").addEventListener("input", (e) => {
    ambientAudio.volume = Number(e.target.value) / 100;
  });

  $("hearthMixSlider").addEventListener("input", (e) => {
    hearthAudio.volume = Number(e.target.value) / 100;
    if (state.mode === "sleep" && hearthAudio.paused) {
      hearthAudio.play().catch(() => {});
    }
  });

  $("testRecallBtn").addEventListener("click", () => {
    state.lastRecallIndex += 1;
    fireMindfulRecall(Math.max(0, state.lastRecallIndex));
  });

  $("voiceCueToggleBtn").addEventListener("click", () => {
    state.voiceCueEnabled = !state.voiceCueEnabled;
    applySanctuaryText();
    if (state.voiceCueEnabled) speakShortCue($("mindfulCueText").textContent);
  });

  $("quietNodBtn").addEventListener("click", () => {
    if (Date.now() < state.nodCooldownUntil) return;
    if (!state.selfLit) kindleSelfLight();
    playChimeSoft(0.38);
    triggerRailRipple();
    state.nodCooldownUntil = Date.now() + 30000;
    updateNodButtonLabel();
    if (nodCooldownTimer) clearInterval(nodCooldownTimer);
    nodCooldownTimer = setInterval(() => {
      updateNodButtonLabel();
      if (Date.now() >= state.nodCooldownUntil) clearInterval(nodCooldownTimer);
    }, 1000);

    if (!state.soloMode && state.peers.length > 0) {
      const replyCity = state.peers[Math.floor(Math.random() * state.peers.length)];
      setTimeout(() => {
        if (!state.inSanctuary) return;
        playChimeSoft(0.24);
        triggerRailRipple();
        updatePresenceCaption(
          state.lang === "zh"
            ? `来自 ${replyCity} 的同坐者轻轻点亮微光向你回礼`
            : `A companion in ${replyCity} offered a quiet nod back`
        );
        setTimeout(() => {
          if (state.inSanctuary) updatePresenceCaption();
        }, 4200);
      }, 2100);
    }
  });

  $("soloBenchBtn").addEventListener("click", () => {
    if (state.soloMode) {
      state.soloMode = false;
      renderBenchRail();
      return;
    }
    requireProOrTrial(() => {
      state.soloMode = true;
      renderBenchRail();
    });
  });

  $("openHeartNoteBtn").addEventListener("click", () => {
    $("heartNoteCollapsed").classList.add("hidden");
    $("heartNoteForm").classList.remove("hidden");
    $("heartNoteInput").focus();
  });

  $("cancelHeartNoteBtn").addEventListener("click", () => {
    $("heartNoteForm").classList.add("hidden");
    $("heartNoteCollapsed").classList.remove("hidden");
  });

  $("heartNoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = $("heartNoteInput").value.trim();
    if (!val) return;
    state.heartNote = val;
    $("heartNoteForm").classList.add("hidden");
    const toast = $("heartNoteDissolveToast");
    toast.textContent = state.lang === "zh"
      ? "字迹已随风散入眼前风景，不打扰此刻清静 · 起身时将在纪念票根为你留存回响"
      : "Your note drifted into the breeze — a quiet reflection awaits on your souvenir pass when you stand up";
    toast.classList.remove("hidden");
    setTimeout(() => {
      toast.classList.add("hidden");
      $("heartNoteCollapsed").classList.remove("hidden");
      $("openHeartNoteBtn").textContent = state.lang === "zh" ? "已留下一句心事 ✦" : "Note Released ✦";
    }, 3600);
  });

  $("downloadTicketPngBtn").addEventListener("click", downloadSouvenirPng);
  $("closePassModalBtn").addEventListener("click", () => $("passModal").classList.add("hidden"));

  $("unlockProDemoBtn").addEventListener("click", () => {
    state.isPro = true;
    $("proModal").classList.add("hidden");
    renderCorridorHeader();
    if (state.pendingProCallback) {
      const cb = state.pendingProCallback;
      state.pendingProCallback = null;
      cb();
    }
  });

  $("closeProModalBtn").addEventListener("click", () => {
    state.pendingProCallback = null;
    $("proModal").classList.add("hidden");
  });

  // Boot
  renderCorridorHeader();
  renderMoodFilters();
  renderBenchGrid();
})();
