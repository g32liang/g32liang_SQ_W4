// Scene 7
let scene7Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Left" };
let scene7Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Right" };

function drawScene7() {
  image(img_scene7, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("You've reached the River of Watermelons", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("Fresh river made of watermelon juice flows through", width / 2, 140);
  text("You explore the area, which way do you go?", width / 2, 180);
  
  let isHovered1 = isButtonHovered(scene7Button1);
  let isHovered2 = isButtonHovered(scene7Button2);
  
  drawButton(scene7Button1.x, scene7Button1.y, scene7Button1.w, scene7Button1.h, scene7Button1.label, isHovered1);
  drawButton(scene7Button2.x, scene7Button2.y, scene7Button2.w, scene7Button2.h, scene7Button2.label, isHovered2);
}

function handleScene7Click(x, y) {
  if (isMouseInButton(x, y, scene7Button1)) {
    goToScene(14);
  } else if (isMouseInButton(x, y, scene7Button2)) {
    goToScene(15);
  }
}