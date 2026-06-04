// Ending 8
let ending8ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding8() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Ending 8", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You reached Ending 8", width / 2, 140);
  text("This is the conclusion of your journey", width / 2, 180);
  
  let isHovered = isButtonHovered(ending8ButtonRestart);
  drawButton(ending8ButtonRestart.x, ending8ButtonRestart.y, ending8ButtonRestart.w, ending8ButtonRestart.h, ending8ButtonRestart.label, isHovered);
}

function handleEnding8Click(x, y) {
  if (isMouseInButton(x, y, ending8ButtonRestart)) {
    goToScene(1);
  }
}