// Ending 3
let ending3ButtonRestart = { x: 400, y: 350, w: 120, h: 50, label: "Restart" };

function drawEnding3() {
  image(img_ending3, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Apple Bridge Escape Ending", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You reached an area filled with tranquility", width / 2, 140);
  text("There is a gate leading to safety", width / 2, 180);
  
  let isHovered = isButtonHovered(ending3ButtonRestart);
  drawButton(ending3ButtonRestart.x, ending3ButtonRestart.y, ending3ButtonRestart.w, ending3ButtonRestart.h, ending3ButtonRestart.label, isHovered);
}

function handleEnding3Click(x, y) {
  if (isMouseInButton(x, y, ending3ButtonRestart)) {
    goToScene(1);
  }
}