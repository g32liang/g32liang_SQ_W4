// Scene 5
let scene5Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Ending 3" };
let scene5Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Ending 4" };

function drawScene5() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Scene 5: Path A-2", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You chose Scene 5", width / 2, 140);
  text("Choose your ending", width / 2, 180);
  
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