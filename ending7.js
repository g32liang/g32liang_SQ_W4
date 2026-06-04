// Ending 7
let ending7ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding7() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Ending 7", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You reached Ending 7", width / 2, 140);
  text("This is the conclusion of your journey", width / 2, 180);
  
  let isHovered = isButtonHovered(ending7ButtonRestart);
  drawButton(ending7ButtonRestart.x, ending7ButtonRestart.y, ending7ButtonRestart.w, ending7ButtonRestart.h, ending7ButtonRestart.label, isHovered);
}

function handleEnding7Click(x, y) {
  if (isMouseInButton(x, y, ending7ButtonRestart)) {
    goToScene(1);
  }
}