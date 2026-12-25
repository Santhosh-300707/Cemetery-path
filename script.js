const titleScreen = document.querySelector("#title-screen");
const chapterScreen = document.querySelector("#chapter-screen");
const startButton = document.querySelector("#start-button");
const backButton = document.querySelector("#back-button");
const announcement = document.querySelector("#screen-announcement");

function showScreen(screenToShow, screenToHide, announcementText) {
  screenToHide.hidden = true;
  screenToShow.hidden = false;
  announcement.textContent = announcementText;
}

startButton.addEventListener("click", () => {
  showScreen(chapterScreen, titleScreen, "Chapter selection. Three chapters.");
  backButton.focus();
});

backButton.addEventListener("click", () => {
  showScreen(titleScreen, chapterScreen, "Cemetery Path title screen.");
  startButton.focus();
});
