const titleScreen = document.querySelector("#title-screen");
const chapterScreen = document.querySelector("#chapter-screen");
const gameScreen = document.querySelector("#game-screen");
const startButton = document.querySelector("#start-button");
const backButton = document.querySelector("#back-button");
const enterLevelButton = document.querySelector("#enter-level");
const exitLevelButton = document.querySelector("#exit-level");
const gameArena = document.querySelector("#game-arena");
const player = document.querySelector("#player");
const announcement = document.querySelector("#screen-announcement");
const movementKeys = new Set();
const movementSpeed = 220;

let playerX = 0;
let playerY = 0;
let previousFrameTime = 0;
let animationFrameId = 0;

function showScreen(screenToShow, screenToHide, announcementText) {
  screenToHide.hidden = true;
  screenToShow.hidden = false;
  announcement.textContent = announcementText;
}

function placePlayerAtCenter() {
  playerX = gameArena.clientWidth / 2;
  playerY = gameArena.clientHeight * 0.72;
  player.style.left = `${playerX}px`;
  player.style.top = `${playerY}px`;
}

function keepPlayerInBounds() {
  const halfWidth = player.offsetWidth / 2;
  const halfHeight = player.offsetHeight / 2;
  playerX = Math.max(halfWidth, Math.min(gameArena.clientWidth - halfWidth, playerX));
  playerY = Math.max(halfHeight, Math.min(gameArena.clientHeight - halfHeight, playerY));
  player.style.left = `${playerX}px`;
  player.style.top = `${playerY}px`;
}

function updatePlayer(timestamp) {
  if (gameScreen.hidden) {
    stopMovement();
    return;
  }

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

  player.classList.toggle("player--moving", magnitude > 0);
  gameArena.classList.toggle("game-arena--moving", magnitude > 0);
  animationFrameId = requestAnimationFrame(updatePlayer);
}

function startMovement() {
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
  gameArena.classList.remove("game-arena--moving");
  previousFrameTime = 0;
  cancelAnimationFrame(animationFrameId);
  animationFrameId = 0;
}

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
