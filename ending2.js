// Ending 2
let ending2ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding2() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Ending 2", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You reached Ending 2", width / 2, 140);
  text("This is the conclusion of your journey", width / 2, 180);
  
  let isHovered = isButtonHovered(ending2ButtonRestart);
  drawButton(ending2ButtonRestart.x, ending2ButtonRestart.y, ending2ButtonRestart.w, ending2ButtonRestart.h, ending2ButtonRestart.label, isHovered);
}

function handleEnding2Click(x, y) {
  if (isMouseInButton(x, y, ending2ButtonRestart)) {
    goToScene(1);
  }
}