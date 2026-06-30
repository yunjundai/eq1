const i18n = {
  zh: {
    schoolName: "竹仁國小",
    gameTitle: "地震防災任務",
    startTitle: "地震防災任務",
    startText: "完成觀察、反應、排序與路線判斷，安全抵達操場集合點。",
    startButton: "開始任務",
    restartButton: "再玩一次",
    sceneLabel: "場景",
    scoreLabel: "分數",
    timeLabel: "時間",
    mistakeLabel: "提醒",
    langButton: "English",
    soundOn: "音效開啟",
    soundOff: "音效關閉",
    finalGood: "安全達人",
    finalOk: "防災小隊員",
    finalPractice: "再練習一次",
    finalGoodText: "你冷靜完成竹仁國小地震防災任務，做得很穩。",
    finalOkText: "你抵達集合點了，再熟悉幾個判斷會更安全。",
    finalPracticeText: "你完成了任務。再玩一次，把危險選項換成安全行動。",
    reviewSafe: "震中口訣：趴下、掩護、穩住，保護頭頸。",
    reviewOrder: "疏散順序：等待搖晃停止，排隊護頭，走樓梯，到集合點報到。",
    reviewDanger: "遠離窗戶、書櫃、電梯與可能掉落的物品。",
    reviewCheckin: "到操場後要報到，讓老師確認每個人都安全。",
    timeUp: "時間到了，老師提醒你再練習一次疏散流程。",
    nextHint: "完成！前往下一關。",
    scenes: {
      classroom: "教室",
      hallway: "走廊",
      stairs: "樓梯",
      playground: "操場集合點"
    },
    phases: {
      prep: "觀察挑戰",
      quake: "反應挑戰",
      order: "順序挑戰",
      route: "路線判斷",
      finish: "集合點報到"
    },
    sequenceSlots: ["第一步", "第二步", "第三步"]
  },
  en: {
    schoolName: "Zhuren Elementary School",
    gameTitle: "Earthquake Safety Mission",
    startTitle: "Earthquake Safety Mission",
    startText: "Complete observation, reaction, ordering, and route challenges to reach the assembly field safely.",
    startButton: "Start Mission",
    restartButton: "Play Again",
    sceneLabel: "Scene",
    scoreLabel: "Score",
    timeLabel: "Time",
    mistakeLabel: "Tips",
    langButton: "繁體中文",
    soundOn: "Sound on",
    soundOff: "Sound off",
    finalGood: "Safety Expert",
    finalOk: "Safety Teammate",
    finalPractice: "Practice Again",
    finalGoodText: "You completed Zhuren Elementary School's earthquake safety mission calmly and safely.",
    finalOkText: "You reached the assembly point. A little more practice will make your choices safer.",
    finalPracticeText: "You finished the mission. Try again and replace risky choices with safe actions.",
    reviewSafe: "During shaking: Drop, Cover, and Hold On to protect your head and neck.",
    reviewOrder: "Evacuation order: wait for shaking to stop, line up, use stairs, then check in.",
    reviewDanger: "Stay away from windows, cabinets, elevators, and falling objects.",
    reviewCheckin: "At the field, check in so teachers can confirm everyone is safe.",
    timeUp: "Time is up. Your teacher asks you to practice the evacuation route again.",
    nextHint: "Done! Moving to the next challenge.",
    scenes: {
      classroom: "Classroom",
      hallway: "Hallway",
      stairs: "Stairs",
      playground: "Assembly Field"
    },
    phases: {
      prep: "Observation",
      quake: "Reaction",
      order: "Order Challenge",
      route: "Route Choice",
      finish: "Check In"
    },
    sequenceSlots: ["Step 1", "Step 2", "Step 3"]
  }
};

const missions = [
  {
    scene: "classroom",
    image: "assets/classroom.png",
    phase: "prep",
    mode: "hotspot",
    title: { zh: "觀察教室，找出 3 個安全準備", en: "Find 3 safety preparations in the classroom" },
    text: { zh: "這關是探索型任務。點選避難包、固定書櫃和安全出口。", en: "This is an exploration task. Tap the emergency kit, secured cabinet, and safe exit." },
    required: ["kit", "cabinet", "exit"],
    hotspots: [
      { id: "kit", label: { zh: "避難包", en: "Emergency kit" }, x: 86, y: 56, w: 12, h: 24, correct: true, good: { zh: "很好，避難包要放在容易拿到的位置。", en: "Good. The emergency kit should be easy to reach." } },
      { id: "cabinet", label: { zh: "固定書櫃", en: "Secure cabinet" }, x: 74, y: 18, w: 16, h: 40, correct: true, good: { zh: "正確，櫃子固定好可以降低倒塌風險。", en: "Correct. Secured cabinets are less likely to fall." } },
      { id: "exit", label: { zh: "安全出口", en: "Safe exit" }, x: 84, y: 20, w: 12, h: 32, correct: true, good: { zh: "記住出口位置，震後要聽從老師指示離開。", en: "Remember the exit. After shaking stops, follow your teacher." } },
      { id: "window", label: { zh: "靠近窗戶", en: "Near window" }, x: 4, y: 12, w: 18, h: 35, correct: false, bad: { zh: "窗戶玻璃可能破裂，地震時要遠離。", en: "Window glass can break. Stay away during shaking." } }
    ]
  },
  {
    scene: "classroom",
    image: "assets/classroom.png",
    phase: "quake",
    mode: "choice",
    quake: true,
    title: { zh: "地震來了，快速選出保護動作", en: "The quake starts. Pick the protective action" },
    text: { zh: "這關是反應型任務。選錯會扣分，但可以再選。", en: "This is a reaction task. Wrong choices lose points, but you can try again." },
    choices: [
      { id: "duck", label: { zh: "躲到桌下：趴下、掩護、穩住", en: "Under a desk: Drop, Cover, Hold On" }, correct: true, good: { zh: "正確！保護頭頸並抓住桌腳，等搖晃停止。", en: "Correct. Protect your head and neck, hold the desk, and wait." } },
      { id: "run", label: { zh: "立刻衝出教室", en: "Run out now" }, correct: false, bad: { zh: "搖晃中奔跑容易跌倒或被掉落物擊中。", en: "Running during shaking can cause falls or injuries." } },
      { id: "window", label: { zh: "站到窗邊看外面", en: "Stand by the window" }, correct: false, bad: { zh: "窗邊很危險，玻璃可能破裂。", en: "Windows are dangerous because glass may break." } },
      { id: "shelf", label: { zh: "靠近書櫃拿東西", en: "Grab things near the cabinet" }, correct: false, bad: { zh: "書櫃和高處物品可能倒下或掉落。", en: "Cabinets and high objects may fall." } }
    ]
  },
  {
    scene: "hallway",
    image: "assets/hallway.png",
    phase: "order",
    mode: "sequence",
    title: { zh: "把震後疏散步驟排對", en: "Put the evacuation steps in order" },
    text: { zh: "這關是排序型任務。依序點選正確步驟，下面會填入流程格。", en: "This is an ordering task. Tap the steps in order and fill the flow slots." },
    sequence: ["wait", "line", "stairs"],
    choices: [
      { id: "line", label: { zh: "排隊、護頭、不推擠", en: "Line up, protect head, no pushing" }, good: { zh: "第二步正確：排隊並護頭。", en: "Step 2 correct: line up and protect your head." } },
      { id: "bag", label: { zh: "回教室拿私人用品", en: "Go back for belongings" }, bad: { zh: "不要回頭拿東西，先保護生命安全。", en: "Do not go back for belongings. Safety first." } },
      { id: "wait", label: { zh: "確認搖晃停止", en: "Confirm shaking has stopped" }, good: { zh: "第一步正確：等搖晃停止再行動。", en: "Step 1 correct: wait until shaking stops." } },
      { id: "stairs", label: { zh: "跟著隊伍往樓梯", en: "Follow the line to the stairs" }, good: { zh: "第三步正確：依序前往樓梯。", en: "Step 3 correct: move toward the stairs in order." } }
    ]
  },
  {
    scene: "stairs",
    image: "assets/stairs.png",
    phase: "route",
    mode: "route",
    title: { zh: "選出安全下樓路線", en: "Choose the safe way downstairs" },
    text: { zh: "這關是路線判斷。直接點場景中的安全路線，避開危險選項。", en: "This is a route challenge. Tap the safe route in the scene and avoid risky options." },
    required: ["handrail", "stairsDown"],
    hotspots: [
      { id: "handrail", label: { zh: "扶好扶手", en: "Hold handrail" }, x: 33, y: 42, w: 20, h: 16, correct: true, good: { zh: "很好，扶好扶手能降低跌倒風險。", en: "Good. Holding the handrail reduces fall risk." } },
      { id: "stairsDown", label: { zh: "慢慢走樓梯", en: "Walk downstairs" }, x: 38, y: 58, w: 24, h: 18, correct: true, good: { zh: "正確，慢慢走樓梯，不奔跑也不推擠。", en: "Correct. Walk down slowly without running or pushing." } },
      { id: "elevator", label: { zh: "搭電梯", en: "Use elevator" }, x: 86, y: 13, w: 12, h: 42, correct: false, bad: { zh: "地震後電梯可能故障或受困，不能搭電梯。", en: "Elevators may stop after an earthquake. Do not use them." } },
      { id: "jump", label: { zh: "跳下階梯", en: "Jump steps" }, x: 42, y: 74, w: 18, h: 12, correct: false, bad: { zh: "跳階梯容易跌倒受傷。", en: "Jumping on stairs can cause injuries." } }
    ]
  },
  {
    scene: "playground",
    image: "assets/playground.png",
    phase: "finish",
    mode: "hotspot",
    title: { zh: "抵達操場，完成最後報到", en: "Reach the field and check in" },
    text: { zh: "最後是確認型任務。點集合區和報到點，讓老師確認安全。", en: "Final confirmation task. Tap the assembly area and check-in point." },
    required: ["assembly", "checkin"],
    hotspots: [
      { id: "assembly", label: { zh: "集合區", en: "Assembly area" }, x: 34, y: 52, w: 26, h: 25, correct: true, good: { zh: "抵達空曠集合區，遠離建築物和牆面。", en: "You reached an open area away from buildings and walls." } },
      { id: "checkin", label: { zh: "報到點", en: "Check-in point" }, x: 66, y: 44, w: 20, h: 23, correct: true, good: { zh: "完成報到，老師可以確認你的安全。", en: "Check-in complete. Your teacher can confirm you are safe." } },
      { id: "building", label: { zh: "回建築物", en: "Back to building" }, x: 2, y: 17, w: 28, h: 30, correct: false, bad: { zh: "震後不要自行回到建築物，先在集合點等待。", en: "Do not return to buildings by yourself after a quake." } }
    ]
  }
];

const state = {
  language: "zh",
  missionIndex: 0,
  score: 0,
  mistakes: 0,
  completed: new Set(),
  sequenceProgress: [],
  started: false,
  ended: false,
  seconds: 240,
  timerId: null,
  sound: true
};

const els = {
  langToggle: document.querySelector("#langToggle"),
  soundToggle: document.querySelector("#soundToggle"),
  sceneName: document.querySelector("#sceneName"),
  score: document.querySelector("#score"),
  timer: document.querySelector("#timer"),
  mistakes: document.querySelector("#mistakes"),
  phase: document.querySelector("#phase"),
  missionTitle: document.querySelector("#missionTitle"),
  missionText: document.querySelector("#missionText"),
  feedback: document.querySelector("#feedback"),
  choices: document.querySelector("#choices"),
  hotspots: document.querySelector("#hotspots"),
  sequenceTrack: document.querySelector("#sequenceTrack"),
  sceneArt: document.querySelector("#sceneArt"),
  stage: document.querySelector("#stage"),
  startScreen: document.querySelector("#startScreen"),
  endScreen: document.querySelector("#endScreen"),
  startGame: document.querySelector("#startGame"),
  restartGame: document.querySelector("#restartGame"),
  endingTitle: document.querySelector("#endingTitle"),
  endingText: document.querySelector("#endingText"),
  reviewList: document.querySelector("#reviewList")
};

function t(key) {
  return i18n[state.language][key];
}

function localize(value) {
  return typeof value === "string" ? value : value[state.language];
}

function updateStaticText() {
  document.documentElement.lang = state.language === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  els.langToggle.textContent = t("langButton");
  els.soundToggle.textContent = state.sound ? "♪" : "×";
  els.soundToggle.title = state.sound ? t("soundOn") : t("soundOff");
  els.soundToggle.setAttribute("aria-label", state.sound ? t("soundOn") : t("soundOff"));
}

function formatTime(total) {
  const minutes = String(Math.floor(total / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updateStatus() {
  const mission = missions[state.missionIndex] || missions[missions.length - 1];
  els.sceneName.textContent = t("scenes")[mission.scene];
  els.score.textContent = state.score;
  els.timer.textContent = formatTime(state.seconds);
  els.mistakes.textContent = state.mistakes;
}

function clearFeedback() {
  els.feedback.textContent = "";
  els.feedback.className = "feedback";
}

function setFeedback(message, good) {
  els.feedback.textContent = message;
  els.feedback.className = `feedback ${good ? "is-good" : "is-alert"}`;
}

function playTone(good) {
  if (!state.sound || !window.AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = good ? 660 : 180;
  oscillator.type = good ? "sine" : "triangle";
  gain.gain.setValueAtTime(0.04, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.18);
}

function renderMission(options = {}) {
  const mission = missions[state.missionIndex];
  const resetProgress = options.resetProgress !== false;
  if (resetProgress) {
    state.completed = new Set();
    state.sequenceProgress = [];
  }

  clearFeedback();
  els.sceneArt.src = mission.image;
  els.sceneArt.alt = `${t("scenes")[mission.scene]} ${t("gameTitle")}`;
  els.phase.textContent = t("phases")[mission.phase];
  els.missionTitle.textContent = localize(mission.title);
  els.missionText.textContent = localize(mission.text);
  els.stage.classList.toggle("is-quaking", Boolean(mission.quake));
  els.choices.innerHTML = "";
  els.hotspots.innerHTML = "";
  els.sequenceTrack.innerHTML = "";
  els.sequenceTrack.classList.add("is-hidden");

  if (mission.mode === "choice") renderChoices(mission);
  if (mission.mode === "hotspot" || mission.mode === "route") renderHotspots(mission);
  if (mission.mode === "sequence") renderSequence(mission);

  updateStaticText();
  updateStatus();
}

function renderChoices(mission) {
  mission.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = localize(choice.label);
    button.addEventListener("click", () => handleChoice(button, choice));
    els.choices.appendChild(button);
  });
}

function renderHotspots(mission) {
  mission.hotspots.forEach((hotspot) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hotspot";
    button.style.left = `${hotspot.x}%`;
    button.style.top = `${hotspot.y}%`;
    button.style.width = `${hotspot.w}%`;
    button.style.height = `${hotspot.h}%`;
    button.dataset.label = localize(hotspot.label);
    button.setAttribute("aria-label", localize(hotspot.label));
    const isDone = state.completed.has(hotspot.id);
    button.textContent = isDone ? "✓" : "!";
    button.classList.toggle("is-done", isDone);
    button.addEventListener("click", () => handleHotspot(button, hotspot, mission));
    els.hotspots.appendChild(button);
  });
}

function renderSequence(mission) {
  els.sequenceTrack.classList.remove("is-hidden");
  const slots = t("sequenceSlots");
  mission.sequence.forEach((id, index) => {
    const slot = document.createElement("div");
    const choice = mission.choices.find((item) => item.id === state.sequenceProgress[index]);
    slot.className = `sequence-step ${choice ? "is-filled" : ""}`;
    slot.textContent = choice ? localize(choice.label) : slots[index];
    els.sequenceTrack.appendChild(slot);
  });

  mission.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sequence-pill";
    button.textContent = localize(choice.label);
    button.disabled = state.sequenceProgress.includes(choice.id);
    button.addEventListener("click", () => handleSequence(button, choice, mission));
    els.choices.appendChild(button);
  });
}

function handleChoice(button, choice) {
  if (choice.correct) {
    button.classList.add("is-correct");
    state.score += 20;
    setFeedback(localize(choice.good), true);
    playTone(true);
    disableButtons();
    window.setTimeout(nextMission, 850);
    updateStatus();
    return;
  }
  markWrong(button, localize(choice.bad));
}

function handleSequence(button, choice, mission) {
  const expected = mission.sequence[state.sequenceProgress.length];
  if (choice.id !== expected) {
    markWrong(button, choice.bad ? localize(choice.bad) : localize(mission.choices.find((item) => item.id === expected).label));
    return;
  }

  state.sequenceProgress.push(choice.id);
  state.score += 12;
  playTone(true);
  updateStatus();
  renderMission({ resetProgress: false });
  setFeedback(localize(choice.good), true);

  if (state.sequenceProgress.length === mission.sequence.length) {
    state.score += 8;
    updateStatus();
    setFeedback(t("nextHint"), true);
    window.setTimeout(nextMission, 850);
  }
}

function handleHotspot(button, hotspot, mission) {
  if (!hotspot.correct) {
    markWrong(button, localize(hotspot.bad));
    return;
  }

  if (state.completed.has(hotspot.id)) return;
  state.completed.add(hotspot.id);
  button.classList.add("is-done");
  button.textContent = "✓";
  state.score += mission.mode === "route" ? 14 : 10;
  setFeedback(localize(hotspot.good), true);
  playTone(true);
  updateStatus();

  if (mission.required.every((id) => state.completed.has(id))) {
    setFeedback(t("nextHint"), true);
    window.setTimeout(nextMission, 850);
  }
}

function markWrong(button, message) {
  button.classList.add("is-wrong");
  state.score = Math.max(0, state.score - 5);
  state.mistakes += 1;
  setFeedback(message, false);
  playTone(false);
  updateStatus();
}

function disableButtons() {
  els.choices.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
  });
}

function nextMission() {
  if (state.missionIndex >= missions.length - 1) {
    endGame();
    return;
  }
  state.missionIndex += 1;
  renderMission({ resetProgress: true });
}

function startTimer() {
  window.clearInterval(state.timerId);
  state.timerId = window.setInterval(() => {
    if (!state.started || state.ended) return;
    state.seconds -= 1;
    updateStatus();
    if (state.seconds <= 0) {
      state.seconds = 0;
      setFeedback(t("timeUp"), false);
      endGame();
    }
  }, 1000);
}

function startGame() {
  state.started = true;
  state.ended = false;
  els.startScreen.classList.add("is-hidden");
  els.endScreen.classList.add("is-hidden");
  renderMission({ resetProgress: true });
  startTimer();
}

function resetGame() {
  state.missionIndex = 0;
  state.score = 0;
  state.mistakes = 0;
  state.completed = new Set();
  state.sequenceProgress = [];
  state.seconds = 240;
  state.started = false;
  state.ended = false;
  window.clearInterval(state.timerId);
  els.endScreen.classList.add("is-hidden");
  els.startScreen.classList.remove("is-hidden");
  renderMission({ resetProgress: true });
}

function endGame() {
  state.ended = true;
  state.started = false;
  window.clearInterval(state.timerId);
  els.stage.classList.remove("is-quaking");
  const titleKey = state.score >= 86 && state.mistakes <= 2 ? "finalGood" : state.score >= 58 ? "finalOk" : "finalPractice";
  const textKey = titleKey === "finalGood" ? "finalGoodText" : titleKey === "finalOk" ? "finalOkText" : "finalPracticeText";
  els.endingTitle.textContent = t(titleKey);
  els.endingText.textContent = t(textKey);
  els.reviewList.innerHTML = "";
  [t("reviewSafe"), t("reviewOrder"), t("reviewDanger"), t("reviewCheckin")].forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    els.reviewList.appendChild(li);
  });
  els.endScreen.classList.remove("is-hidden");
}

function switchLanguage() {
  state.language = state.language === "zh" ? "en" : "zh";
  updateStaticText();
  renderMission({ resetProgress: false });
  if (state.ended) endGame();
}

function toggleSound() {
  state.sound = !state.sound;
  updateStaticText();
}

els.startGame.addEventListener("click", startGame);
els.restartGame.addEventListener("click", resetGame);
els.langToggle.addEventListener("click", switchLanguage);
els.soundToggle.addEventListener("click", toggleSound);

renderMission({ resetProgress: true });
