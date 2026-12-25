const titleScreen = document.querySelector("#title-screen");
const chapterScreen = document.querySelector("#chapter-screen");
const gameScreen = document.querySelector("#game-screen");
const startButton = document.querySelector("#start-button");
const backButton = document.querySelector("#back-button");
const enterLevelButton = document.querySelector("#enter-level");
const exitLevelButton = document.querySelector("#exit-level");
const retryButton = document.querySelector("#retry-button");
const titleButton = document.querySelector("#title-button");
const gameOverScreen = document.querySelector("#game-over-screen");
const gameArena = document.querySelector("#game-arena");
const shiftingPath = document.querySelector("#shifting-path");
const player = document.querySelector("#player");
const gameStatus = document.querySelector("#game-status");
const healthMeter = document.querySelector("#health-meter");
const healthFill = document.querySelector("#health-fill");
const healthValue = document.querySelector("#health-value");
const livesDisplay = document.querySelector("#lives-display");
const finalLives = document.querySelector("#final-lives");
const announcement = document.querySelector("#screen-announcement");
const movementKeys = new Set();
const movementSpeed = 220;
const startingLives = 3;
const ghostZones = Array.from(document.querySelectorAll(".ghost-zone"), (element, index) => ({
  element,
  baseX: Number(element.dataset.x),
  baseY: Number(element.dataset.y),
  phase: index * 2.1,
  x: Number(element.dataset.x),
  y: Number(element.dataset.y),
}));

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

function setPlayerPosition(x, y) {
  playerX = x;
  playerY = y;
  player.style.left = `${playerX}px`;
  player.style.top = `${playerY}px`;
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
  pathShift = Math.sin(elapsed * 0.55) * width * 0.035;
  shiftingPath.style.transform = `translateX(${pathShift}px)`;
  gameArena.style.setProperty("--path-shift", `${pathShift}px`);

  for (const zone of ghostZones) {
    zone.x = zone.baseX + Math.sin(elapsed * 0.7 + zone.phase) * 0.018;
    zone.y = zone.baseY + Math.cos(elapsed * 0.9 + zone.phase) * 0.012;
    zone.element.style.left = `${width * zone.x}px`;
    zone.element.style.top = `${height * zone.y}px`;
  }
}

function isPlayerOnPath() {
  const width = gameArena.clientWidth;
  const height = gameArena.clientHeight;
  const pathTop = height * 0.57;
  const pathHeight = height * 0.67;
  const playerFeet = playerY + player.offsetHeight * 0.35;
  const progress = (playerFeet - pathTop) / pathHeight;

  if (progress < 0) {
    return false;
  }

  const pathWidth = width * 0.58;
  const safeHalfWidth = pathWidth * (0.15 + 0.35 * Math.min(progress, 1)) - 13;
  return safeHalfWidth > 0 && Math.abs(playerX - (width / 2 + pathShift)) <= safeHalfWidth;
}

function returnToCheckpoint(message, timestamp) {
  health = Math.max(0, health - 50);
  if (health === 0) {
    lives = Math.max(0, lives - 1);
    if (lives === 0) {
      updateVitals();
      finalLives.textContent = `LIVES LOST · ${startingLives} / ${startingLives}`;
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

function handleGhostCollisions(timestamp) {
  if (timestamp < nextImpactAt) {
    return false;
  }

  for (const zone of ghostZones) {
    const distance = Math.hypot(playerX - zone.x * gameArena.clientWidth, playerY - zone.y * gameArena.clientHeight);
    if (distance < 36) {
      returnToCheckpoint("A ghost caught you.", timestamp);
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

  updateEnvironment(timestamp);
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
  }

  if (!handleGhostCollisions(timestamp)) {
    if (isPlayerOnPath()) {
      offPathSince = 0;
      if (gameStatus.textContent.startsWith("The path is shifting")) {
        setGameStatus("Follow the shifting path. Avoid the drifting ghosts.");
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

  if (gameScreen.hidden) {
    return;
  }

  player.classList.toggle("player--stunned", timestamp < stunnedUntil);
  player.classList.toggle("player--moving", magnitude > 0);
  gameArena.classList.toggle("game-arena--moving", magnitude > 0);
  animationFrameId = requestAnimationFrame(updatePlayer);
}

function startMovement() {
  pathShift = 0;
  gameStartedAt = 0;
  offPathSince = 0;
  nextImpactAt = 0;
  stunnedUntil = 0;
  setGameStatus("Follow the shifting path. Avoid the drifting ghosts.");
  placePlayerAtCenter();
  movementKeys.clear();
  previousFrameTime = 0;
  cancelAnimationFrame(animationFrameId);
  animationFrameId = requestAnimationFrame(updatePlayer);
  gameArena.focus();
}

function stopMovement() {
  movementKeys.clear();
  player.classList.remove("player--moving");
  player.classList.remove("player--stunned");
  gameArena.classList.remove("game-arena--moving");
  shiftingPath.style.transform = "translateX(0)";
  gameArena.style.setProperty("--path-shift", "0px");
  previousFrameTime = 0;
  gameStartedAt = 0;
  cancelAnimationFrame(animationFrameId);
  animationFrameId = 0;
}

function restartRun() {
  health = 100;
  lives = startingLives;
  updateVitals();
  showScreen(gameScreen, gameOverScreen, "A new attempt begins at the cemetery gate.");
  startMovement();
}

updateVitals();

startButton.addEventListener("click", () => {
  showScreen(chapterScreen, titleScreen, "Chapter selection. Three chapters.");
  backButton.focus();
});

backButton.addEventListener("click", () => {
  showScreen(titleScreen, chapterScreen, "Cemetery Path title screen.");
  startButton.focus();
});

enterLevelButton.addEventListener("click", () => {
  showScreen(gameScreen, chapterScreen, "Chapter one. Use WASD or the arrow keys to move.");
  startMovement();
});

exitLevelButton.addEventListener("click", () => {
  stopMovement();
  showScreen(chapterScreen, gameScreen, "Chapter selection. Three chapters.");
  enterLevelButton.focus();
});

retryButton.addEventListener("click", restartRun);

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
