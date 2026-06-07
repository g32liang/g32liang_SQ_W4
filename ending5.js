// Ending 5
let ending5ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding5() {
  image(img_ending5, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Pineapple Paradise Ending", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You reached Pineapple Paradise!", width / 2, 140);
  text("A place of endless joy, fulfillment, and pineapples!", width / 2, 180);
  
  let isHovered = isButtonHovered(ending5ButtonRestart);
  drawButton(ending5ButtonRestart.x, ending5ButtonRestart.y, ending5ButtonRestart.w, ending5ButtonRestart.h, ending5ButtonRestart.label, isHovered);
}

function handleEnding5Click(x, y) {
  if (isMouseInButton(x, y, ending5ButtonRestart)) {
    goToScene(1);
  }
}