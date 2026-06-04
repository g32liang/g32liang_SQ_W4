// Ending 1
let ending1ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding1() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Ending 1", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You reached Ending 1", width / 2, 140);
  text("This is the conclusion of your journey", width / 2, 180);
  
  let isHovered = isButtonHovered(ending1ButtonRestart);
  drawButton(ending1ButtonRestart.x, ending1ButtonRestart.y, ending1ButtonRestart.w, ending1ButtonRestart.h, ending1ButtonRestart.label, isHovered);
}

function handleEnding1Click(x, y) {
  if (isMouseInButton(x, y, ending1ButtonRestart)) {
    goToScene(1);
  }
}