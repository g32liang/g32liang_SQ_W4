// Scene 4
let scene4Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Golden Apple" };
let scene4Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Sour Apple" };

function drawScene4() {
  image(img_scene4, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("The forest of glowing apples", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You see a vast forest of glowing apples ahead", width / 2, 140);
  text("On either side, you see two apples. You walk towards:", width / 2, 180);
  
  let isHovered1 = isButtonHovered(scene4Button1);
  let isHovered2 = isButtonHovered(scene4Button2);
  
  drawButton(scene4Button1.x, scene4Button1.y, scene4Button1.w, scene4Button1.h, scene4Button1.label, isHovered1);
  drawButton(scene4Button2.x, scene4Button2.y, scene4Button2.w, scene4Button2.h, scene4Button2.label, isHovered2);
}

function handleScene4Click(x, y) {
  if (isMouseInButton(x, y, scene4Button1)) {
    goToScene(8);
  } else if (isMouseInButton(x, y, scene4Button2)) {
    goToScene(9);
  }
}