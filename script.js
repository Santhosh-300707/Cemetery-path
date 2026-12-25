const titleScreen = document.querySelector("#title-screen");
const chapterScreen = document.querySelector("#chapter-screen");
const gameScreen = document.querySelector("#game-screen");
const startButton = document.querySelector("#start-button");
const backButton = document.querySelector("#back-button");
const enterLevelButton = document.querySelector("#enter-level");
const enterLevelTwoButton = document.querySelector("#enter-level-2");
const enterLevelThreeButton = document.querySelector("#chapter-three-card");
const settingsButton = document.querySelector("#settings-button");
const victoryScreen = document.querySelector("#victory-screen");
const victoryScore = document.querySelector("#victory-score");
const victoryLevels = document.querySelector("#victory-levels");
const victoryPlayAgainButton = document.querySelector("#victory-play-again");
const victoryMainMenuButton = document.querySelector("#victory-main-menu");
const settingsScreen = document.querySelector("#settings-screen");
const settingsBackButton = document.querySelector("#settings-back-button");
const settingMusicToggle = document.querySelector("#setting-music-toggle");
const settingMusicVolume = document.querySelector("#setting-music-volume");
const settingMusicVolumeValue = document.querySelector("#setting-music-volume-value");
const settingSfxToggle = document.querySelector("#setting-sfx-toggle");
const settingSfxVolume = document.querySelector("#setting-sfx-volume");
const settingSfxVolumeValue = document.querySelector("#setting-sfx-volume-value");
const settingFullscreenToggle = document.querySelector("#setting-fullscreen-toggle");
const continueGameButton = document.querySelector("#continue-game-button");
const chapterOneStatus = document.querySelector("#chapter-one-status");
const chapterTwoStatus = document.querySelector("#chapter-two-status");
const exitLevelButton = document.querySelector("#exit-level");
const pauseButton = document.querySelector("#pause-button");
const pauseMenu = document.querySelector("#pause-menu");
const resumeButton = document.querySelector("#resume-button");
const restartLevelButton = document.querySelector("#restart-level-button");
const retryButton = document.querySelector("#retry-button");
const titleButton = document.querySelector("#title-button");
const gameOverScreen = document.querySelector("#game-over-screen");
const levelCompleteScreen = document.querySelector("#level-complete-screen");
const gameArena = document.querySelector("#game-arena");
const shiftingPath = document.querySelector("#shifting-path");
const player = document.querySelector("#player");
const levelBoss = document.querySelector("#level-boss");
const bossHealthMeter = document.querySelector("#boss-health-meter");
const bossHealthFill = document.querySelector("#boss-health-fill");
const bossHealthValue = document.querySelector("#boss-health-value");
const bossPhaseLabel = document.querySelector("#boss-phase-label");
const bossAttackZone = document.querySelector("#boss-attack-zone");
const bossAttackWave = document.querySelector("#boss-attack-wave");
const bossWaveHazards = Array.from(document.querySelectorAll(".boss-wave-hazard"));
const chapterLabel = document.querySelector("#chapter-label");
const levelTitle = document.querySelector("#level-title");
const gameStatus = document.querySelector("#game-status");
const healthMeter = document.querySelector("#health-meter");
const healthFill = document.querySelector("#health-fill");
const healthValue = document.querySelector("#health-value");
const livesDisplay = document.querySelector("#lives-display");
const finalLives = document.querySelector("#final-lives");
const keyCountDisplay = document.querySelector("#key-count");
const treasureCountDisplay = document.querySelector("#treasure-count");
const scoreDisplay = document.querySelector("#score-count");
const finalScore = document.querySelector("#final-score");
const completionScore = document.querySelector("#completion-score");
const completionSummary = document.querySelector("#completion-summary");
const completionLevelLabel = document.querySelector("#completion-level-label");
const completionEyebrow = document.querySelector("#completion-eyebrow");
const completionCopy = document.querySelector("#completion-copy");
const nextLevelButton = document.querySelector("#next-level-button");
const soundToggle = document.querySelector("#sound-toggle");
const audioStatus = document.querySelector("#audio-status");
const announcement = document.querySelector("#screen-announcement");
const movementKeys = new Set();
const movementSpeed = 220;
const startingLives = 3;
const bossMaxHealth = 3;
const bossCycleDuration = 3.4;
const bossTelegraphDuration = 1.2;
const bossStrikeDuration = 0.62;
const levelConfigs = {
  1: {
    chapter: "CHAPTER 01",
    title: "THE GATE",
    completionTitle: "LEVEL ONE",
    completionEyebrow: "THE GATE REMEMBERS YOUR NAME",
    completionCopy: "The three keys turn. The cemetery releases its hold—for now.",
    status: "Find 3 keys to escape. Search for treasure and avoid ghosts.",
    arenaDescription: "The Gate cemetery. Move with WASD or the arrow keys, collect three keys to escape, find hidden treasure, and avoid ghosts.",
    pathWidth: 0.58,
    shiftAmplitude: 0.035,
    shiftSpeed: 0.55,
    keyPositions: [[0.4, 0.75], [0.6, 0.75], [0.5, 0.85]],
    treasurePositions: [[0.36, 0.88], [0.64, 0.88]],
  },
  2: {
    chapter: "CHAPTER 02",
    title: "THE HOLLOW",
    completionTitle: "LEVEL TWO",
    completionEyebrow: "THE HOLLOW FALLS SILENT",
    completionCopy: "The Hollow falls silent. The dead have not forgotten you.",
    status: "Find 3 keys, dodge moving hazards, and uncover secret paths (E). Then face the Hollow Keeper.",
    arenaDescription: "The Hollow cemetery. Move with WASD or the arrow keys, find three keys, dodge moving obstacles and wraiths, then defeat the Hollow Keeper with E while its core is exposed.",
    pathWidth: 0.5,
    shiftAmplitude: 0.05,
    shiftSpeed: 0.9,
    keyPositions: [[0.42, 0.77], [0.58, 0.77], [0.5, 0.9]],
    treasurePositions: [[0.4, 0.89], [0.6, 0.89]],
  },
  3: {
    chapter: "CHAPTER 03",
    title: "THE LAST LIGHT",
    completionTitle: "LEVEL THREE",
    completionEyebrow: "THE FOREST RELEASES ITS DEAD",
    completionCopy: "Beyond the broken fences and moonlit pines, the last light still flickers.",
    status: "Navigate the dark forest and abandoned cemetery. Collect 3 keys and avoid new spirits.",
    arenaDescription: "The Last Light dark forest and abandoned cemetery. Move with WASD or the arrow keys, collect three keys, and avoid spooky trees, gravestones, broken fences, and forest spirits.",
    pathWidth: 0.44,
    shiftAmplitude: 0.06,
    shiftSpeed: 1.15,
    keyPositions: [[0.36, 0.68], [0.64, 0.74], [0.5, 0.91]],
    treasurePositions: [[0.34, 0.88], [0.66, 0.88]],
  },
};
const ghostZones = Array.from(document.querySelectorAll(".ghost-zone"), (element, index) => ({
  element,
  level: Number(element.dataset.level || 1),
  name: element.dataset.name || "ghost",
  behavior: element.dataset.behavior || "patrol",
  baseX: Number(element.dataset.x),
  baseY: Number(element.dataset.y),
  alternateX: Number(element.dataset.altX || element.dataset.x),
  alternateY: Number(element.dataset.altY || element.dataset.y),
  blinkPeriod: Number(element.dataset.period || 4),
  phase: index * 2.1,
  x: Number(element.dataset.x),
  y: Number(element.dataset.y),
  phasing: false,
  lastUpdatedAt: 0,
}));
const obstacles = Array.from(document.querySelectorAll(".level-obstacle"), (element, index) => ({
  element,
  level: Number(element.dataset.level),
  name: element.dataset.name,
  baseX: Number(element.dataset.x),
  baseY: Number(element.dataset.y),
  driftX: Number(element.dataset.driftX || 0),
  driftY: Number(element.dataset.driftY || 0),
  phase: index * 1.7,
  x: Number(element.dataset.x),
  y: Number(element.dataset.y),
}));
const secretPassages = Array.from(document.querySelectorAll(".secret-passage"), (element) => ({
  element,
  level: Number(element.dataset.level),
  name: element.dataset.name,
  entryX: Number(element.dataset.entryX),
  entryY: Number(element.dataset.entryY),
  exitX: Number(element.dataset.exitX),
  exitY: Number(element.dataset.exitY),
  revealed: false,
}));
const keyItems = Array.from(document.querySelectorAll(".collectible--key"), (element) => ({
  element,
  x: Number(element.dataset.x),
  y: Number(element.dataset.y),
  collected: false,
}));
const treasureSites = Array.from(document.querySelectorAll(".treasure-site"), (element) => ({
  element,
  chest: element.querySelector(".treasure-chest"),
  x: Number(element.dataset.x),
  y: Number(element.dataset.y),
  revealed: false,
  collected: false,
}));
const collectibleItems = [...keyItems, ...treasureSites];
let activeGhostZones = ghostZones.filter((zone) => zone.level === 1);
let activeObstacles = [];
let activeSecretPassages = [];

let playerX = 0;
let playerY = 0;
let pathShift = 0;
let gameStartedAt = 0;
let previousFrameTime = 0;
let animationFrameId = 0;
let offPathSince = 0;
let nextImpactAt = 0;
let stunnedUntil = 0;
let health = 100;
let lives = startingLives;
let keysCollected = 0;
let treasuresCollected = 0;
let score = 0;
let levelCompleted = false;
let bossActive = false;
let bossDefeated = false;
let bossHealth = bossMaxHealth;
let bossStartedAt = 0;
let bossAttackIndex = -1;
let bossAttackPhase = "dormant";
let bossAttackPattern = "slam";
let bossTargetX = 0.5;
let bossTargetY = 0.8;
let bossAttackHit = false;
let bossHitThisCycle = false;
let bossHitUntil = 0;
let currentLevel = 1;
let isPaused = false;
let pausedAt = 0;
let audioContext = null;
let masterGain = null;
let ambientGain = null;
let sfxGain = null;
let ambientGain = null;
let noiseBuffer = null;
let ambientNoteTimer = 0;
let ambientNoteIndex = 0;
let lastFootstepAt = 0;
let nextGhostSoundAt = 0;
let soundEnabled = false;
let audioPreferenceChosen = false;

function showScreen(screenToShow, screenToHide, announcementText) {
  screenToHide.hidden = true;
  screenToShow.hidden = false;
  announcement.textContent = announcementText;
}

function setGameStatus(message) {
  if (gameStatus.textContent !== message) {
    gameStatus.textContent = message;
  }
}

function updateVitals() {
  healthMeter.setAttribute("aria-valuenow", String(health));
  healthMeter.dataset.level = health <= 30 ? "critical" : health <= 60 ? "low" : "healthy";
  healthFill.style.width = `${health}%`;
  healthValue.textContent = `${health}%`;
  livesDisplay.setAttribute("aria-label", `${lives} ${lives === 1 ? "life" : "lives"} remaining`);

  Array.from(livesDisplay.children).forEach((heart, index) => {
    const stillAlive = index < lives;
    heart.textContent = stillAlive ? "♥" : "♡";
    heart.classList.toggle("life-icon--lost", !stillAlive);
  });
}

function updateCollectionHud() {
  keyCountDisplay.textContent = `${keysCollected} / ${keyItems.length}`;
  treasureCountDisplay.textContent = `${treasuresCollected} / ${treasureSites.length}`;
  scoreDisplay.textContent = score.toLocaleString();
}

function resetCollectibles() {
  keysCollected = 0;
  treasuresCollected = 0;
  score = 0;
  const config = levelConfigs[currentLevel];

  keyItems.forEach((item, index) => {
    [item.x, item.y] = config.keyPositions[index];
    item.collected = false;
    item.element.hidden = false;
  });

  treasureSites.forEach((site, index) => {
    [site.x, site.y] = config.treasurePositions[index];
    site.revealed = false;
    site.collected = false;
    site.element.hidden = false;
    site.element.classList.remove("treasure-site--revealed");
    site.chest.hidden = true;
  });

  updateCollectionHud();
}

function resetSecretPassages() {
  for (const passage of secretPassages) {
    passage.revealed = false;
    passage.element.classList.remove("secret-passage--revealed");
  }
}

function resetActiveHazards() {
  for (const zone of activeGhostZones) {
    zone.x = zone.baseX;
    zone.y = zone.baseY;
    zone.phasing = false;
    zone.lastUpdatedAt = 0;
    zone.element.classList.remove("ghost-zone--phasing");
  }

  for (const obstacle of activeObstacles) {
    obstacle.x = obstacle.baseX;
    obstacle.y = obstacle.baseY;
  }
}

function configureLevel(level) {
  currentLevel = level;
  const config = levelConfigs[level];
  chapterLabel.textContent = config.chapter;
  levelTitle.textContent = config.title;
  gameArena.setAttribute("aria-label", config.arenaDescription);
  gameArena.classList.toggle("game-arena--level-two", level === 2);
  gameArena.classList.toggle("game-arena--level-three", level === 3);
  if (level === 3) {
    triggerScreenShake(380);
  }
  activeGhostZones = ghostZones.filter((zone) => zone.level === level);
  activeObstacles = obstacles.filter((obstacle) => obstacle.level === level);
  activeSecretPassages = secretPassages.filter((passage) => passage.level === level);
  resetActiveHazards();

  setGameStatus(config.status);
}

function distanceToItem(item) {
  return Math.hypot(
    playerX - item.x * gameArena.clientWidth,
    playerY - item.y * gameArena.clientHeight,
  );
}

function collectNearbyItems() {
  let scoreChanged = false;

  for (const site of treasureSites) {
    if (!site.revealed && distanceToItem(site) < 78) {
      site.revealed = true;
      site.element.classList.add("treasure-site--revealed");
      site.chest.hidden = false;
      setGameStatus("A buried cache glimmers nearby. Move over it to claim the treasure.");
      announcement.textContent = "A hidden treasure has been revealed nearby.";
    }
  }

  for (const item of keyItems) {
    if (!item.collected && distanceToItem(item) < 32) {
      item.collected = true;
      item.element.hidden = true;
      keysCollected += 1;
      score += 100;
      scoreChanged = true;
      setGameStatus(`Old key collected. +100 points. Keys: ${keysCollected} of ${keyItems.length}.`);
      announcement.textContent = `Key collected. ${keysCollected} of ${keyItems.length}. 100 points awarded.`;
    }
  }

  for (const site of treasureSites) {
    if (site.revealed && !site.collected && distanceToItem(site) < 34) {
      site.collected = true;
      site.element.hidden = true;
      treasuresCollected += 1;
      score += 250;
      scoreChanged = true;
      setGameStatus(`Hidden treasure found. +250 points. Score: ${score.toLocaleString()}.`);
      announcement.textContent = `Treasure found. ${treasuresCollected} of ${treasureSites.length}. 250 points awarded.`;
    }
  }

  if (scoreChanged) {
    updateCollectionHud();
  }
}

function resetBossEncounter() {
  bossActive = false;
  bossDefeated = false;
  bossHealth = bossMaxHealth;
  bossStartedAt = 0;
  bossAttackIndex = -1;
  bossAttackPhase = "dormant";
  bossAttackPattern = "slam";
  bossTargetX = 0.5;
  bossTargetY = 0.8;
  bossAttackHit = false;
  bossHitThisCycle = false;
  bossHitUntil = 0;
  gameArena.classList.remove("game-arena--boss-active");
  levelBoss.classList.remove("level-boss--vulnerable", "level-boss--struck");
  bossAttackZone.className = "boss-attack-zone";
  bossAttackWave.className = "boss-attack-wave";
  bossHealthMeter.setAttribute("aria-valuenow", String(bossHealth));
  bossHealthFill.style.width = "100%";
  bossHealthValue.textContent = `${bossHealth} / ${bossMaxHealth}`;
  bossPhaseLabel.textContent = "DORMANT";
  bossWaveHazards.forEach((hazard) => {
    hazard.style.left = "";
    hazard.style.top = "";
  });
}

function updateBossHealth() {
  bossHealthMeter.setAttribute("aria-valuenow", String(bossHealth));
  bossHealthFill.style.width = `${(bossHealth / bossMaxHealth) * 100}%`;
  bossHealthValue.textContent = `${bossHealth} / ${bossMaxHealth}`;
}

function startBossEncounter(timestamp) {
  bossActive = true;
  bossDefeated = false;
  bossHealth = bossMaxHealth;
  bossStartedAt = timestamp;
  bossAttackIndex = -1;
  bossAttackPhase = "dormant";
  bossAttackHit = false;
  bossHitThisCycle = false;
  updateBossHealth();
  gameArena.classList.add("game-arena--boss-active");
  setGameStatus("The three keys wake the Hollow Keeper. Dodge its marked attacks; strike with E when its core is exposed.");
  announcement.textContent = "Boss encounter: The Hollow Keeper. Dodge its attacks and press E near it while its core is exposed.";
}

function updateBossEncounter(timestamp) {
  if (!bossActive) {
    return;
  }

  if (!bossStartedAt) {
    bossStartedAt = timestamp;
  }

  const elapsed = (timestamp - bossStartedAt) / 1000;
  const attackIndex = Math.floor(elapsed / bossCycleDuration);
  const phaseElapsed = elapsed % bossCycleDuration;
  const width = gameArena.clientWidth;
  const height = gameArena.clientHeight;

  if (attackIndex !== bossAttackIndex) {
    bossAttackIndex = attackIndex;
    bossAttackPattern = attackIndex % 2 === 0 ? "slam" : "wave";
    bossTargetX = Math.max(0.16, Math.min(0.84, playerX / width));
    bossTargetY = Math.max(0.56, Math.min(0.91, playerY / height));
    bossAttackHit = false;
    bossHitThisCycle = false;
  }

  const phase = phaseElapsed < bossTelegraphDuration
    ? "telegraph"
    : phaseElapsed < bossTelegraphDuration + bossStrikeDuration
      ? "strike"
      : "recover";

  if (phase !== bossAttackPhase) {
    bossAttackPhase = phase;
    if (phase === "telegraph") {
      setGameStatus(
        bossAttackPattern === "slam"
          ? "The Keeper marks a grave-slam. Move out of the glowing circle."
          : "The Keeper summons a bone wave. Move out of the marked row.",
      );
      announcement.textContent = bossAttackPattern === "slam"
        ? "The Keeper is targeting a grave-slam. Dodge the marked circle."
        : "The Keeper is preparing a bone wave. Dodge the marked row.";
    } else if (phase === "strike") {
      setGameStatus("The Hollow Keeper attacks!");
    } else {
      setGameStatus("The Keeper staggers. Move close and press E to strike its exposed core.");
      announcement.textContent = "The Hollow Keeper is vulnerable. Press E near it to strike.";
    }
  }

  const bossDriftX = Math.sin(elapsed * 1.15) * 0.14;
  const bossStrikeY = phase === "strike" ? 0.035 : 0;
  levelBoss.style.left = `${width * (0.5 + bossDriftX)}px`;
  levelBoss.style.top = `${height * (0.52 + bossStrikeY)}px`;
  levelBoss.classList.toggle("level-boss--telegraph", phase === "telegraph");
  levelBoss.classList.toggle("level-boss--strike", phase === "strike");
  levelBoss.classList.toggle("level-boss--vulnerable", phase === "recover");
  levelBoss.classList.toggle("level-boss--struck", timestamp < bossHitUntil);
  bossPhaseLabel.textContent = phase === "telegraph"
    ? bossAttackPattern === "slam" ? "GRAVE-SLAM INCOMING" : "BONE WAVE INCOMING"
    : phase === "strike" ? "ATTACKING" : "CORE EXPOSED · PRESS E";

  bossAttackZone.style.left = `${width * bossTargetX}px`;
  bossAttackZone.style.top = `${height * bossTargetY}px`;
  bossAttackZone.style.width = `${Math.min(width * 0.22, 140)}px`;
  bossAttackZone.style.height = bossAttackZone.style.width;
  bossAttackZone.classList.toggle(
    "boss-attack-zone--telegraph",
    bossAttackPattern === "slam" && phase === "telegraph",
  );
  bossAttackZone.classList.toggle(
    "boss-attack-zone--strike",
    bossAttackPattern === "slam" && phase === "strike",
  );

  bossAttackWave.style.setProperty("--wave-y", `${height * bossTargetY}px`);
  [0.18, 0.38, 0.62, 0.82].forEach((position, index) => {
    bossWaveHazards[index].style.left = `${width * position}px`;
    bossWaveHazards[index].style.top = `${height * bossTargetY}px`;
  });
  bossAttackWave.classList.toggle(
    "boss-attack-wave--telegraph",
    bossAttackPattern === "wave" && phase === "telegraph",
  );
  bossAttackWave.classList.toggle(
    "boss-attack-wave--strike",
    bossAttackPattern === "wave" && phase === "strike",
  );
}

function handleBossAttackCollisions(timestamp) {
  if (
    !bossActive
    || bossAttackPhase !== "strike"
    || bossAttackHit
    || timestamp < nextImpactAt
  ) {
    return false;
  }

  let hit = false;
  if (bossAttackPattern === "slam") {
    const radius = Math.min(gameArena.clientWidth * 0.09, 62);
    hit = Math.hypot(
      playerX - bossTargetX * gameArena.clientWidth,
      playerY - bossTargetY * gameArena.clientHeight,
    ) < radius;
  } else {
    const width = gameArena.clientWidth;
    const height = gameArena.clientHeight;
    const halfWidth = Math.max(20, width * 0.026);
    const halfHeight = Math.min(height * 0.07, 36);
    hit = [0.18, 0.38, 0.62, 0.82].some((position) => (
      Math.abs(playerX - width * position) < halfWidth
      && Math.abs(playerY - height * bossTargetY) < halfHeight
    ));
  }

  if (hit) {
    bossAttackHit = true;
    returnToCheckpoint("The Hollow Keeper's attack struck you.", timestamp, 25);
    return true;
  }

  return false;
}

function strikeBoss(timestamp) {
  if (bossAttackPhase !== "recover") {
    setGameStatus("The Keeper is shielded. Wait for its core to open.");
    return;
  }

  if (bossHitThisCycle) {
    setGameStatus("The Keeper is reeling. Wait for its next opening.");
    return;
  }

  const distance = Math.hypot(
    playerX - gameArena.clientWidth * 0.5,
    playerY - gameArena.clientHeight * 0.52,
  );
  if (distance > 125) {
    setGameStatus("Move closer to the exposed core before pressing E.");
    return;
  }

  bossHitThisCycle = true;
  bossHealth -= 1;
  bossHitUntil = timestamp + 380;
  score += 300;
  updateBossHealth();
  updateCollectionHud();

  if (bossHealth === 0) {
    bossActive = false;
    bossDefeated = true;
    bossAttackZone.className = "boss-attack-zone";
    bossAttackWave.className = "boss-attack-wave";
    levelBoss.classList.remove("level-boss--vulnerable", "level-boss--struck");
    levelBoss.classList.add("level-boss--defeated");
    unlockLevelThree();
    setGameStatus("The Hollow Keeper shatters. Level 3 is unlocked!");
    announcement.textContent = "The Hollow Keeper has been defeated. Level 3 is now unlocked.";
    window.setTimeout(() => {
      gameArena.classList.remove("game-arena--boss-active");
      levelBoss.classList.remove("level-boss--defeated");
      completeCurrentLevel();
    }, 950);
    return;
  }

  setGameStatus(`A key's light wounds the Keeper. ${bossHealth} heart${bossHealth === 1 ? "" : "s"} remain.`);
  announcement.textContent = `Boss hit. ${bossHealth} of ${bossMaxHealth} hearts remain.`;
}

const PROGRESS_STORAGE_KEY = "cemetery-path-progress";
let gameProgress = loadProgress();

function loadProgress() {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const unlocked = Array.isArray(parsed.unlockedLevels) ? parsed.unlockedLevels : [1];
      const completed = Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [];
      return {
        unlockedLevels: Array.from(new Set([1, ...unlocked])),
        completedLevels: Array.from(new Set(completed)),
      };
    }
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return { unlockedLevels: [1], completedLevels: [] };
}

function saveProgress() {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(gameProgress));
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

function setChapterCardState(button, statusEl, isUnlocked, isCompleted) {
  if (!button || !statusEl) {
    return;
  }
  button.classList.toggle("chapter-card--open", isUnlocked);
  button.classList.toggle("chapter-card--sealed", !isUnlocked);
  button.disabled = !isUnlocked;
  if (isUnlocked) {
    button.removeAttribute("aria-disabled");
    statusEl.textContent = isCompleted ? "COMPLETED" : "ENTER";
  } else {
    button.setAttribute("aria-disabled", "true");
    statusEl.textContent = "SEALED";
  }
}

function applyProgressionUI() {
  const { unlockedLevels, completedLevels } = gameProgress;
  setChapterCardState(enterLevelButton, chapterOneStatus, true, completedLevels.includes(1));
  setChapterCardState(
    enterLevelTwoButton,
    chapterTwoStatus,
    unlockedLevels.includes(2),
    completedLevels.includes(2),
  );
  setChapterCardState(
    enterLevelThreeButton,
    document.querySelector("#chapter-three-status"),
    unlockedLevels.includes(3),
    completedLevels.includes(3),
  );

  if (continueGameButton) {
    const hasProgress = unlockedLevels.length > 1 || completedLevels.length > 0;
    continueGameButton.hidden = !hasProgress;
  }
}

function unlockLevelThree() {
  if (!gameProgress.unlockedLevels.includes(3)) {
    gameProgress.unlockedLevels.push(3);
  }
  saveProgress();
  applyProgressionUI();
}

function markLevelCompleted(level) {
  if (!gameProgress.completedLevels.includes(level)) {
    gameProgress.completedLevels.push(level);
  }
  if (level === 1 && !gameProgress.unlockedLevels.includes(2)) {
    gameProgress.unlockedLevels.push(2);
  }
  if (level === 2 && !gameProgress.unlockedLevels.includes(3)) {
    gameProgress.unlockedLevels.push(3);
  }
  saveProgress();
  applyProgressionUI();
}

applyProgressionUI();

function completeCurrentLevel() {
  markLevelCompleted(currentLevel);
  levelCompleted = true;
  gameArena.classList.remove("game-arena--boss-active");
  stopMovement();

  if (currentLevel === 3 && victoryScreen) {
    if (victoryScore) victoryScore.textContent = score.toLocaleString();
    if (victoryLevels) victoryLevels.textContent = `${gameProgress.completedLevels.length} / 3`;
    showScreen(
      victoryScreen,
      gameScreen,
      `You survived! All 3 levels completed. Final score: ${score.toLocaleString()} points.`,
    );
    victoryPlayAgainButton?.focus();
    return;
  }

  completionScore.textContent = score.toLocaleString();
  completionEyebrow.textContent = levelConfigs[currentLevel].completionEyebrow;
  completionLevelLabel.textContent = levelConfigs[currentLevel].completionTitle;
  completionCopy.textContent = levelConfigs[currentLevel].completionCopy;
  completionSummary.textContent =
    `KEYS · ${keysCollected} / ${keyItems.length} · CACHES · ${treasuresCollected} / ${treasureSites.length}`;
  stopMovement();
  showScreen(
    levelCompleteScreen,
    gameScreen,
    `${levelConfigs[currentLevel].completionTitle} complete. Final score: ${score.toLocaleString()} points.`,
  );
  nextLevelButton.focus();
}

function createAudioScene() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    audioStatus.textContent = "Game audio is not supported by this browser.";
    return false;
  }

  audioContext = new AudioContextConstructor();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(audioContext.destination);

  ambientGain = audioContext.createGain();
  ambientGain.gain.value = gameSettings.musicEnabled ? (gameSettings.musicVolume / 100) * 0.35 : 0;
  ambientGain.connect(masterGain);

  sfxGain = audioContext.createGain();
  sfxGain.gain.value = gameSettings.sfxEnabled ? gameSettings.sfxVolume / 100 : 0;
  sfxGain.connect(masterGain);

  const droneFilter = audioContext.createBiquadFilter();
  droneFilter.type = "lowpass";
  droneFilter.frequency.value = 260;
  droneFilter.connect(ambientGain);

  [55, 55.7, 82.41].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const layerGain = audioContext.createGain();
    oscillator.type = index === 2 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    layerGain.gain.value = [0.16, 0.1, 0.035][index];
    oscillator.connect(layerGain);
    layerGain.connect(droneFilter);
    oscillator.start();
  });

  const bufferLength = audioContext.sampleRate * 2;
  noiseBuffer = audioContext.createBuffer(1, bufferLength, audioContext.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let index = 0; index < bufferLength; index += 1) {
    noiseData[index] = Math.random() * 2 - 1;
  }

  const wind = audioContext.createBufferSource();
  const windFilter = audioContext.createBiquadFilter();
  const windGain = audioContext.createGain();
  wind.buffer = noiseBuffer;
  wind.loop = true;
  windFilter.type = "lowpass";
  windFilter.frequency.value = 420;
  windGain.gain.value = 0.045;
  wind.connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(ambientGain);
  wind.start();

  const pulse = audioContext.createOscillator();
  const pulseDepth = audioContext.createGain();
  pulse.frequency.value = 0.075;
  pulseDepth.gain.value = 0.035;
  pulse.connect(pulseDepth);
  pulseDepth.connect(ambientGain.gain);
  pulse.start();

  return true;
}

function updateSoundToggle() {
  soundToggle.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
}

function playAmbientNote() {
  if (!soundEnabled || !audioContext || audioContext.state !== "running") {
    return;
  }

  const notes = [110, 130.81, 98, 146.83];
  const now = audioContext.currentTime;
  const note = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  note.type = "sine";
  note.frequency.setValueAtTime(notes[ambientNoteIndex % notes.length], now);
  note.frequency.linearRampToValueAtTime(notes[ambientNoteIndex % notes.length] * 0.997, now + 4.8);
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.linearRampToValueAtTime(0.14, now + 1.1);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + 5);
  note.connect(envelope);
  envelope.connect(ambientGain);
  note.start(now);
  note.stop(now + 5.1);
  ambientNoteIndex += 1;
}

async function enableSound() {
  try {
    if (!audioContext && !createAudioScene()) {
      return false;
    }

    await audioContext.resume();
    soundEnabled = true;
    masterGain.gain.setTargetAtTime(0.72, audioContext.currentTime, 0.15);
    updateSoundToggle();
    audioStatus.textContent = "Spooky background music and game sounds are on.";
    playAmbientNote();
    if (!ambientNoteTimer) {
      ambientNoteTimer = window.setInterval(playAmbientNote, 6200);
    }
    return true;
  } catch (error) {
    soundEnabled = false;
    updateSoundToggle();
    audioStatus.textContent = "Game audio could not be started. Try the sound button again.";
    console.error("Cemetery Path could not start audio.", error);
    return false;
  }
}

function disableSound() {
  soundEnabled = false;
  if (audioContext && masterGain) {
    masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.08);
  }
  if (ambientNoteTimer) {
    window.clearInterval(ambientNoteTimer);
    ambientNoteTimer = 0;
  }
  updateSoundToggle();
  audioStatus.textContent = "Game sound is off.";
}

async function toggleSound() {
  audioPreferenceChosen = true;
  if (soundEnabled) {
    disableSound();
    return;
  }
  await enableSound();
}

function playFootstep() {
  if (!soundEnabled || !audioContext || !noiseBuffer || audioContext.state !== "running") {
    return;
  }

  const now = audioContext.currentTime;
  const thud = audioContext.createOscillator();
  const thudGain = audioContext.createGain();
  thud.type = "triangle";
  thud.frequency.setValueAtTime(92 + Math.random() * 16, now);
  thud.frequency.exponentialRampToValueAtTime(42, now + 0.12);
  thudGain.gain.setValueAtTime(0.0001, now);
  thudGain.gain.exponentialRampToValueAtTime(0.13, now + 0.012);
  thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  thud.connect(thudGain);
  thudGain.connect(sfxGain || masterGain);
  thud.start(now);
  thud.stop(now + 0.15);

  const grit = audioContext.createBufferSource();
  const gritFilter = audioContext.createBiquadFilter();
  const gritGain = audioContext.createGain();
  grit.buffer = noiseBuffer;
  gritFilter.type = "lowpass";
  gritFilter.frequency.value = 520;
  gritGain.gain.setValueAtTime(0.0001, now);
  gritGain.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
  gritGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
  grit.connect(gritFilter);
  gritFilter.connect(gritGain);
  gritGain.connect(sfxGain || masterGain);
  grit.start(now);
  grit.stop(now + 0.12);
}

function playGhostSound(timestamp) {
  if (!soundEnabled || !audioContext || audioContext.state !== "running") {
    return;
  }

  const now = audioContext.currentTime;
  const wail = audioContext.createOscillator();
  const wailFilter = audioContext.createBiquadFilter();
  const wailGain = audioContext.createGain();
  wail.type = "sawtooth";
  wail.frequency.setValueAtTime(520, now);
  wail.frequency.exponentialRampToValueAtTime(150, now + 1.15);
  wailFilter.type = "lowpass";
  wailFilter.frequency.setValueAtTime(900, now);
  wailFilter.frequency.exponentialRampToValueAtTime(260, now + 1.2);
  wailGain.gain.setValueAtTime(0.0001, now);
  wailGain.gain.linearRampToValueAtTime(0.11, now + 0.12);
  wailGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
  wail.connect(wailFilter);
  wailFilter.connect(wailGain);
  wailGain.connect(sfxGain || masterGain);
  wail.start(now);
  wail.stop(now + 1.3);
  nextGhostSoundAt = timestamp + 6500;
}

function playNearbyGhostSound(timestamp) {
  if (bossActive || !soundEnabled || timestamp < nextGhostSoundAt) {
    return;
  }

  const closestGhost = activeGhostZones.reduce((closest, zone) => {
    const distance = Math.hypot(
      playerX - zone.x * gameArena.clientWidth,
      playerY - zone.y * gameArena.clientHeight,
    );
    return Math.min(closest, distance);
  }, Infinity);

  if (closestGhost < 160) {
    playGhostSound(timestamp);
  }
}

function pauseGame() {
  if (gameScreen.hidden || isPaused) {
    return;
  }

  isPaused = true;
  pausedAt = performance.now();
  movementKeys.clear();
  lastFootstepAt = 0;
  player.classList.remove("player--moving");
  gameArena.classList.remove("game-arena--moving");
  gameArena.classList.add("game-arena--paused");
  cancelAnimationFrame(animationFrameId);
  animationFrameId = 0;
  pauseMenu.hidden = false;
  announcement.textContent = "Game paused.";
  resumeButton.focus();
}

function resumeGame() {
  if (!isPaused) {
    return;
  }

  const pausedDuration = performance.now() - pausedAt;
  if (gameStartedAt) gameStartedAt += pausedDuration;
  if (offPathSince) offPathSince += pausedDuration;
  if (nextImpactAt) nextImpactAt += pausedDuration;
  if (stunnedUntil) stunnedUntil += pausedDuration;
  if (nextGhostSoundAt) nextGhostSoundAt += pausedDuration;
  if (bossStartedAt) bossStartedAt += pausedDuration;

  isPaused = false;
  pausedAt = 0;
  previousFrameTime = 0;
  movementKeys.clear();
  pauseMenu.hidden = true;
  gameArena.classList.remove("game-arena--paused");
  animationFrameId = requestAnimationFrame(updatePlayer);
  announcement.textContent = "Game resumed.";
  pauseButton.focus();
}

function setPlayerPosition(x, y) {
  playerX = x;
  playerY = y;
  player.style.left = `${playerX}px`;
  player.style.top = `${playerY}px`;
  player.classList.toggle("player--moving", moveX !== 0 || moveY !== 0);
  player.classList.toggle("player--scared", health <= 40 || timestamp < stunnedUntil);
  player.classList.toggle("player--invulnerable", timestamp < nextImpactAt);
}

function placePlayerAtCenter() {
  setPlayerPosition(gameArena.clientWidth / 2 + pathShift, gameArena.clientHeight * 0.72);
}

function keepPlayerInBounds() {
  const halfWidth = player.offsetWidth / 2;
  const halfHeight = player.offsetHeight / 2;
  setPlayerPosition(
    Math.max(halfWidth, Math.min(gameArena.clientWidth - halfWidth, playerX)),
    Math.max(halfHeight, Math.min(gameArena.clientHeight - halfHeight, playerY)),
  );
}

function updateEnvironment(timestamp) {
  if (!gameStartedAt) {
    gameStartedAt = timestamp;
  }

  const elapsed = (timestamp - gameStartedAt) / 1000;
  const width = gameArena.clientWidth;
  const height = gameArena.clientHeight;
  const config = levelConfigs[currentLevel];
  pathShift = Math.sin(elapsed * config.shiftSpeed) * width * config.shiftAmplitude;
  shiftingPath.style.transform = `translateX(${pathShift}px)`;
  gameArena.style.setProperty("--path-shift", `${pathShift}px`);

  for (const zone of activeGhostZones) {
    if (zone.behavior === "stalker") {
      const delta = zone.lastUpdatedAt
        ? Math.min((timestamp - zone.lastUpdatedAt) / 1000, 0.05)
        : 0;
      zone.lastUpdatedAt = timestamp;
      const targetX = Math.abs(playerY / height - zone.baseY) < 0.035
        ? playerX / width
        : zone.baseX + Math.sin(elapsed * 0.7 + zone.phase) * 0.018;
      zone.x += (targetX - zone.x) * Math.min(delta * 0.65, 1);
      zone.y = zone.baseY + Math.cos(elapsed * 0.9 + zone.phase) * 0.012;
      zone.phasing = false;
    } else if (zone.behavior === "blink") {
      const cycle = elapsed % zone.blinkPeriod;
      const alternatePosition = Math.floor(elapsed / zone.blinkPeriod) % 2 === 1;
      zone.phasing = cycle >= zone.blinkPeriod - 0.45;
      zone.x = (alternatePosition ? zone.alternateX : zone.baseX)
        + Math.sin(elapsed * 0.7 + zone.phase) * 0.008;
      zone.y = (alternatePosition ? zone.alternateY : zone.baseY)
        + Math.cos(elapsed * 0.9 + zone.phase) * 0.008;
    } else {
      zone.x = zone.baseX + Math.sin(elapsed * 0.7 + zone.phase) * 0.018;
      zone.y = zone.baseY + Math.cos(elapsed * 0.9 + zone.phase) * 0.012;
      zone.phasing = false;
    }
    zone.element.classList.toggle("ghost-zone--phasing", zone.phasing);
    zone.element.style.left = `${width * zone.x}px`;
    zone.element.style.top = `${height * zone.y}px`;
  }

  for (const obstacle of activeObstacles) {
    obstacle.x = obstacle.baseX + Math.sin(elapsed * 0.85 + obstacle.phase) * obstacle.driftX;
    obstacle.y = obstacle.baseY + Math.cos(elapsed * 0.7 + obstacle.phase) * obstacle.driftY;
    obstacle.element.style.left = `${width * obstacle.x}px`;
    obstacle.element.style.top = `${height * obstacle.y}px`;
  }

  for (const passage of activeSecretPassages) {
    const entryX = passage.entryX * width;
    const entryY = passage.entryY * height;
    const exitX = passage.exitX * width;
    const exitY = passage.exitY * height;
    passage.element.style.setProperty("--entry-x", `${entryX}px`);
    passage.element.style.setProperty("--entry-y", `${entryY}px`);
    passage.element.style.setProperty("--exit-x", `${exitX}px`);
    passage.element.style.setProperty("--exit-y", `${exitY}px`);
    passage.element.style.setProperty("--route-length", `${Math.hypot(exitX - entryX, exitY - entryY)}px`);
    passage.element.style.setProperty("--route-angle", `${Math.atan2(exitY - entryY, exitX - entryX)}rad`);
  }

  for (const item of collectibleItems) {
    item.element.style.left = `${width * item.x}px`;
    item.element.style.top = `${height * item.y}px`;
  }
}

function isPlayerOnPath() {
  if (bossActive) {
    return true;
  }

  const width = gameArena.clientWidth;
  const height = gameArena.clientHeight;
  const pathTop = height * 0.57;
  const pathHeight = height * 0.67;
  const playerFeet = playerY + player.offsetHeight * 0.35;
  const progress = (playerFeet - pathTop) / pathHeight;

  if (progress < 0) {
    return false;
  }

  const pathWidth = width * levelConfigs[currentLevel].pathWidth;
  const safeHalfWidth = pathWidth * (0.15 + 0.35 * Math.min(progress, 1)) - 13;
  return safeHalfWidth > 0 && Math.abs(playerX - (width / 2 + pathShift)) <= safeHalfWidth;
}

function triggerScreenShake(duration = 320) {
  if (!gameArena) {
    return;
  }
  gameArena.classList.remove("game-arena--shake");
  void gameArena.offsetWidth;
  gameArena.classList.add("game-arena--shake");
  window.setTimeout(() => {
    gameArena.classList.remove("game-arena--shake");
  }, duration);
}

function returnToCheckpoint(message, timestamp, damage = 50) {
  triggerScreenShake();
  health = Math.max(0, health - damage);
  if (health === 0) {
    lives = Math.max(0, lives - 1);
    if (lives === 0) {
      updateVitals();
      finalLives.textContent = `LIVES LOST · ${startingLives} / ${startingLives}`;
      finalScore.textContent = `FINAL SCORE · ${score.toLocaleString()}`;
      stopMovement();
      showScreen(gameOverScreen, gameScreen, "Game over. All lives have been lost.");
      retryButton.focus();
      return false;
    }

    health = 100;
    message = `${message} A life was lost; health restored.`;
  } else {
    message = `${message} Health ${health}%.`;
  }

  updateVitals();
  placePlayerAtCenter();
  offPathSince = 0;
  nextImpactAt = timestamp + 1100;
  stunnedUntil = timestamp + 700;
  setGameStatus(`${message} Returned to the gate.`);
  return true;
}

function revealNearbySecretPassages() {
  if (currentLevel !== 2) {
    return;
  }

  for (const passage of activeSecretPassages) {
    const distance = Math.hypot(
      playerX - passage.entryX * gameArena.clientWidth,
      playerY - passage.entryY * gameArena.clientHeight,
    );
    if (!passage.revealed && distance <= 54) {
      passage.revealed = true;
      passage.element.classList.add("secret-passage--revealed");
      setGameStatus(`A hidden passage stirs: ${passage.name}. Press E nearby to travel.`);
      announcement.textContent = `${passage.name} discovered. Press E near its entrance to use it.`;
    }
  }
}

function useNearbySecretPassage(timestamp) {
  const passage = activeSecretPassages
    .filter((candidate) => candidate.revealed)
    .map((candidate) => ({
      candidate,
      distance: Math.hypot(
        playerX - candidate.entryX * gameArena.clientWidth,
        playerY - candidate.entryY * gameArena.clientHeight,
      ),
    }))
    .filter(({ distance }) => distance <= 48)
    .sort((first, second) => first.distance - second.distance)[0]?.candidate;

  if (!passage) {
    return false;
  }

  movementKeys.clear();
  setPlayerPosition(
    passage.exitX * gameArena.clientWidth,
    passage.exitY * gameArena.clientHeight,
  );
  keepPlayerInBounds();
  offPathSince = 0;
  nextImpactAt = Math.max(nextImpactAt, timestamp + 650);
  setGameStatus(`The ${passage.name} carries you to a hidden trail.`);
  announcement.textContent = `Travelled through the ${passage.name}.`;
  return true;
}

function handleGhostCollisions(timestamp) {
  if (bossActive || timestamp < nextImpactAt) {
    return false;
  }

  for (const zone of activeGhostZones) {
    if (zone.phasing) {
      continue;
    }
    const distance = Math.hypot(playerX - zone.x * gameArena.clientWidth, playerY - zone.y * gameArena.clientHeight);
    if (distance < (currentLevel === 2 ? 40 : 36)) {
      playGhostSound(timestamp);
      returnToCheckpoint(`A ${zone.name} caught you.`, timestamp);
      return true;
    }
  }

  return false;
}

function handleObstacleCollisions(timestamp) {
  if (timestamp < nextImpactAt) {
    return false;
  }

  for (const obstacle of activeObstacles) {
    const collisionX = obstacle.element.offsetWidth / 2 + player.offsetWidth * 0.28;
    const collisionY = obstacle.element.offsetHeight / 2 + player.offsetHeight * 0.28;
    if (
      Math.abs(playerX - obstacle.x * gameArena.clientWidth) < collisionX
      && Math.abs(playerY - obstacle.y * gameArena.clientHeight) < collisionY
    ) {
      returnToCheckpoint(`The ${obstacle.name} struck you.`, timestamp, 25);
      return true;
    }
  }

  return false;
}

function updatePlayer(timestamp) {
  if (gameScreen.hidden) {
    stopMovement();
    return;
  }
  if (isPaused) {
    return;
  }

  updateEnvironment(timestamp);
  updateBossEncounter(timestamp);
  playNearbyGhostSound(timestamp);
  const elapsed = previousFrameTime
    ? Math.min((timestamp - previousFrameTime) / 1000, 0.05)
    : 0;
  previousFrameTime = timestamp;

  let horizontal = Number(movementKeys.has("d") || movementKeys.has("arrowright"))
    - Number(movementKeys.has("a") || movementKeys.has("arrowleft"));
  let vertical = Number(movementKeys.has("s") || movementKeys.has("arrowdown"))
    - Number(movementKeys.has("w") || movementKeys.has("arrowup"));
  const magnitude = Math.hypot(horizontal, vertical);

  if (magnitude > 0) {
    horizontal /= magnitude;
    vertical /= magnitude;
    playerX += horizontal * movementSpeed * elapsed;
    playerY += vertical * movementSpeed * elapsed;
    keepPlayerInBounds();
    if (timestamp - lastFootstepAt >= 390) {
      playFootstep();
      lastFootstepAt = timestamp;
    }
  } else {
    lastFootstepAt = 0;
  }

  if (
    !handleGhostCollisions(timestamp)
    && !handleObstacleCollisions(timestamp)
    && !handleBossAttackCollisions(timestamp)
  ) {
    if (isPlayerOnPath()) {
      offPathSince = 0;
      if (gameStatus.textContent.startsWith("The path is shifting")) {
        setGameStatus(levelConfigs[currentLevel].status);
      }
    } else {
      if (!offPathSince) {
        offPathSince = timestamp;
        setGameStatus("The path is shifting. Move back onto the stone trail.");
      } else if (timestamp - offPathSince > 1100 && timestamp >= nextImpactAt) {
        returnToCheckpoint("The shifting path swept you away.", timestamp);
      }
    }
  }

  revealNearbySecretPassages();
  if (gameScreen.hidden) {
    return;
  }

  collectNearbyItems();
  if (keysCollected === keyItems.length) {
    if (currentLevel === 2 && !bossDefeated) {
      if (!bossActive) {
        startBossEncounter(timestamp);
      }
    } else {
      completeCurrentLevel();
      return;
    }
  }

  player.classList.toggle("player--stunned", timestamp < stunnedUntil);
  player.classList.toggle("player--moving", magnitude > 0);
  gameArena.classList.toggle("game-arena--moving", magnitude > 0);
  animationFrameId = requestAnimationFrame(updatePlayer);
}

function startMovement() {
  isPaused = false;
  pausedAt = 0;
  pauseMenu.hidden = true;
  gameArena.classList.remove("game-arena--paused");
  pathShift = 0;
  gameStartedAt = 0;
  if (bossActive) bossStartedAt = 0;
  resetActiveHazards();
  offPathSince = 0;
  nextImpactAt = 0;
  stunnedUntil = 0;
  lastFootstepAt = 0;
  setGameStatus(
    bossActive
      ? "The Hollow Keeper waits. Dodge its attacks and strike with E when its core opens."
      : levelConfigs[currentLevel].status,
  );
  placePlayerAtCenter();
  movementKeys.clear();
  previousFrameTime = 0;
  cancelAnimationFrame(animationFrameId);
  animationFrameId = requestAnimationFrame(updatePlayer);
  gameArena.focus();
}

function stopMovement() {
  isPaused = false;
  pausedAt = 0;
  pauseMenu.hidden = true;
  movementKeys.clear();
  player.classList.remove("player--moving");
  player.classList.remove("player--stunned");
  gameArena.classList.remove("game-arena--moving");
  gameArena.classList.remove("game-arena--paused");
  shiftingPath.style.transform = "translateX(0)";
  gameArena.style.setProperty("--path-shift", "0px");
  previousFrameTime = 0;
  lastFootstepAt = 0;
  gameStartedAt = 0;
  if (bossActive) bossStartedAt = 0;
  cancelAnimationFrame(animationFrameId);
  animationFrameId = 0;
}

function restartRun() {
  levelCompleted = false;
  health = 100;
  lives = startingLives;
  updateVitals();
  resetCollectibles();
  resetSecretPassages();
  resetBossEncounter();
  showScreen(gameScreen, gameOverScreen, "A new attempt begins at the cemetery gate.");
  startMovement();
}

function restartPausedRun() {
  levelCompleted = false;
  health = 100;
  lives = startingLives;
  updateVitals();
  resetCollectibles();
  resetSecretPassages();
  resetBossEncounter();
  setGameStatus(`Level restarted. ${levelConfigs[currentLevel].status}`);
  startMovement();
  announcement.textContent = "Level restarted with full health and three lives.";
}

updateVitals();
updateCollectionHud();

startButton.addEventListener("click", async () => {
  showScreen(chapterScreen, titleScreen, "Chapter selection. Three chapters.");
  backButton.focus();
  if (!audioPreferenceChosen) {
    await enableSound();
  }
});

soundToggle.addEventListener("click", toggleSound);

backButton.addEventListener("click", () => {
  showScreen(titleScreen, chapterScreen, "Cemetery Path title screen.");
  startButton.focus();
});

function enterLevel(level) {
  const resetRun = currentLevel !== level || levelCompleted || lives === 0;
  configureLevel(level);
  if (resetRun) {
    levelCompleted = false;
    health = 100;
    lives = startingLives;
    updateVitals();
    resetCollectibles();
    resetSecretPassages();
    resetBossEncounter();
  }
  showScreen(
    gameScreen,
    chapterScreen,
    `${levelConfigs[level].title}. Use WASD or the arrow keys to move.`,
  );
  startMovement();
}

enterLevelButton.addEventListener("click", () => enterLevel(1));
enterLevelTwoButton.addEventListener("click", () => {
  if (!enterLevelTwoButton.disabled) {
    enterLevel(2);
  }
});
enterLevelThreeButton?.addEventListener("click", () => {
  if (!enterLevelThreeButton.disabled) {
    enterLevel(3);
  }
});
continueGameButton?.addEventListener("click", () => {
  const highestUnlocked = Math.max(...gameProgress.unlockedLevels);
  enterLevel(highestUnlocked);
});

exitLevelButton.addEventListener("click", () => {
  stopMovement();
  showScreen(chapterScreen, gameScreen, "Chapter selection. Three chapters.");
  enterLevelButton.focus();
});

pauseButton.addEventListener("click", pauseGame);
resumeButton.addEventListener("click", resumeGame);
restartLevelButton.addEventListener("click", restartPausedRun);

retryButton.addEventListener("click", restartRun);

nextLevelButton.addEventListener("click", () => {
  showScreen(chapterScreen, levelCompleteScreen, "Level one complete. Choose your next chapter.");
  enterLevelButton.focus();
});

titleButton.addEventListener("click", () => {
  stopMovement();
  showScreen(titleScreen, gameOverScreen, "Cemetery Path title screen.");
  startButton.focus();
});

window.addEventListener("keydown", (event) => {
  if (gameScreen.hidden) {
    return;
  }

  const key = event.key.toLowerCase();
  if (key === "escape" || key === "p") {
    event.preventDefault();
    if (!event.repeat) {
      if (isPaused) {
        resumeGame();
      } else {
        pauseGame();
      }
    }
    return;
  }

  if (isPaused) {
    if (key === "tab") {
      event.preventDefault();
      const pauseControls = [resumeButton, restartLevelButton];
      const currentIndex = pauseControls.indexOf(document.activeElement);
      const direction = event.shiftKey ? -1 : 1;
      const nextIndex = (currentIndex + direction + pauseControls.length) % pauseControls.length;
      pauseControls[nextIndex].focus();
    }
    return;
  }

  if (key === "e" && currentLevel === 2) {
    event.preventDefault();
    if (!event.repeat) {
      const timestamp = performance.now();
      if (bossActive) {
        if (!useNearbySecretPassage(timestamp)) {
          strikeBoss(timestamp);
        }
      } else {
        useNearbySecretPassage(timestamp);
      }
    }
    return;
  }

  if (["w", "a", "s", "d", "arrowup", "arrowleft", "arrowdown", "arrowright"].includes(key)) {
    event.preventDefault();
    movementKeys.add(key);
  }
});

window.addEventListener("keyup", (event) => {
  movementKeys.delete(event.key.toLowerCase());
});

window.addEventListener("blur", () => movementKeys.clear());
window.addEventListener("resize", keepPlayerInBounds);

/* Phase 18: Settings Menu */
const SETTINGS_STORAGE_KEY = "cemetery-path-settings";
let gameSettings = loadSettings();

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        musicEnabled: parsed.musicEnabled !== false,
        musicVolume: Number.isFinite(parsed.musicVolume) ? parsed.musicVolume : 70,
        sfxEnabled: parsed.sfxEnabled !== false,
        sfxVolume: Number.isFinite(parsed.sfxVolume) ? parsed.sfxVolume : 80,
      };
    }
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return {
    musicEnabled: true,
    musicVolume: 70,
    sfxEnabled: true,
    sfxVolume: 80,
  };
}

function saveSettings() {
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(gameSettings));
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

function applyAudioSettings() {
  if (audioContext && ambientGain) {
    const musicTarget = gameSettings.musicEnabled ? (gameSettings.musicVolume / 100) * 0.35 : 0;
    ambientGain.gain.setTargetAtTime(musicTarget, audioContext.currentTime, 0.08);
  }
  if (audioContext && sfxGain) {
    const sfxTarget = gameSettings.sfxEnabled ? gameSettings.sfxVolume / 100 : 0;
    sfxGain.gain.setTargetAtTime(sfxTarget, audioContext.currentTime, 0.05);
  }
}

function syncSettingsUI() {
  if (settingMusicToggle) settingMusicToggle.checked = gameSettings.musicEnabled;
  if (settingMusicVolume) settingMusicVolume.value = String(gameSettings.musicVolume);
  if (settingMusicVolumeValue) settingMusicVolumeValue.textContent = `${gameSettings.musicVolume}%`;
  if (settingSfxToggle) settingSfxToggle.checked = gameSettings.sfxEnabled;
  if (settingSfxVolume) settingSfxVolume.value = String(gameSettings.sfxVolume);
  if (settingSfxVolumeValue) settingSfxVolumeValue.textContent = `${gameSettings.sfxVolume}%`;
  if (settingFullscreenToggle) settingFullscreenToggle.checked = Boolean(document.fullscreenElement);
}

syncSettingsUI();

settingsButton?.addEventListener("click", () => {
  syncSettingsUI();
  showScreen(settingsScreen, titleScreen, "Game settings opened.");
  settingsBackButton?.focus();
});

settingsBackButton?.addEventListener("click", () => {
  showScreen(titleScreen, settingsScreen, "Returned to title screen.");
  settingsButton?.focus();
});

settingMusicToggle?.addEventListener("change", () => {
  gameSettings.musicEnabled = settingMusicToggle.checked;
  saveSettings();
  applyAudioSettings();
});

settingMusicVolume?.addEventListener("input", () => {
  gameSettings.musicVolume = Number(settingMusicVolume.value);
  if (settingMusicVolumeValue) settingMusicVolumeValue.textContent = `${gameSettings.musicVolume}%`;
  saveSettings();
  applyAudioSettings();
});

settingSfxToggle?.addEventListener("change", () => {
  gameSettings.sfxEnabled = settingSfxToggle.checked;
  saveSettings();
  applyAudioSettings();
});

settingSfxVolume?.addEventListener("input", () => {
  gameSettings.sfxVolume = Number(settingSfxVolume.value);
  if (settingSfxVolumeValue) settingSfxVolumeValue.textContent = `${gameSettings.sfxVolume}%`;
  saveSettings();
  applyAudioSettings();
});

settingFullscreenToggle?.addEventListener("change", async () => {
  try {
    if (settingFullscreenToggle.checked && !document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else if (!settingFullscreenToggle.checked && document.fullscreenElement) {
      await document.exitFullscreen();
    }
  } catch {
    settingFullscreenToggle.checked = Boolean(document.fullscreenElement);
  }
});

document.addEventListener("fullscreenchange", () => {
  if (settingFullscreenToggle) {
    settingFullscreenToggle.checked = Boolean(document.fullscreenElement);
  }
});

/* Phase 19: Victory Screen Actions */
victoryPlayAgainButton?.addEventListener("click", () => {
  enterLevel(1);
});

victoryMainMenuButton?.addEventListener("click", () => {
  showScreen(titleScreen, victoryScreen, "Returned to main menu.");
  startButton?.focus();
});

/* Phase 23: Mobile Touch Controls */
const touchDirectionButtons = Array.from(document.querySelectorAll(".touch-btn[data-dir]"));
const touchActionButton = document.querySelector("#touch-action-button");
const touchKeyMap = {
  up: "ArrowUp",
  down: "ArrowDown",
  left: "ArrowLeft",
  right: "ArrowRight",
};

touchDirectionButtons.forEach((button) => {
  const mappedKey = touchKeyMap[button.dataset.dir];
  if (!mappedKey) {
    return;
  }

  const releaseDirection = () => {
    pressedKeys.delete(mappedKey);
    button.classList.remove("touch-btn--active");
  };

  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    pressedKeys.add(mappedKey);
    button.classList.add("touch-btn--active");
  });
  button.addEventListener("pointerup", releaseDirection);
  button.addEventListener("pointercancel", releaseDirection);
  button.addEventListener("pointerleave", releaseDirection);
});

touchActionButton?.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "e", code: "KeyE" }));
});
