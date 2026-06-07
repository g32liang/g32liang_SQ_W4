// Scene 5
let scene5Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Left" };
let scene5Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Right" };

function drawScene5() {
  image(img_scene5, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("You arrive at the Apple Bridge", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You cross the bridges and see a long river", width / 2, 140);
  text("You've reached a crossroad:", width / 2, 180);
  
  let isHovered1 = isButtonHovered(scene5Button1);
  let isHovered2 = isButtonHovered(scene5Button2);
  
  drawButton(scene5Button1.x, scene5Button1.y, scene5Button1.w, scene5Button1.h, scene5Button1.label, isHovered1);
  drawButton(scene5Button2.x, scene5Button2.y, scene5Button2.w, scene5Button2.h, scene5Button2.label, isHovered2);
}

function handleScene5Click(x, y) {
  if (isMouseInButton(x, y, scene5Button1)) {
    goToScene(10);
  } else if (isMouseInButton(x, y, scene5Button2)) {
    goToScene(11);
  }
}