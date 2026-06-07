// Ending 6
let ending6ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding6() {
  image(img_ending6, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Pineapple Trap Ending", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You reached the pineapple trap!", width / 2, 140);
  text("Be careful where you step! You may be stuck here forever...", width / 2, 180);
  
  let isHovered = isButtonHovered(ending6ButtonRestart);
  drawButton(ending6ButtonRestart.x, ending6ButtonRestart.y, ending6ButtonRestart.w, ending6ButtonRestart.h, ending6ButtonRestart.label, isHovered);
}

function handleEnding6Click(x, y) {
  if (isMouseInButton(x, y, ending6ButtonRestart)) {
    goToScene(1);
  }
}