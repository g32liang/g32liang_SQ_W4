// Ending 4
let ending4ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding4() {
  image(img_ending4, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Rotten Apple Ending", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("The rotten apple...", width / 2, 140);
  text("The rotten apple has poisoned you...", width / 2, 180);
  
  let isHovered = isButtonHovered(ending4ButtonRestart);
  drawButton(ending4ButtonRestart.x, ending4ButtonRestart.y, ending4ButtonRestart.w, ending4ButtonRestart.h, ending4ButtonRestart.label, isHovered);
}

function handleEnding4Click(x, y) {
  if (isMouseInButton(x, y, ending4ButtonRestart)) {
    goToScene(1);
  }
}