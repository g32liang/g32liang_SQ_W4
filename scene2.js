// Scene 2
let scene2Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Scene 4" };
let scene2Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Scene 5" };

function drawScene2() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Scene 2: Path A", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You chose Path A", width / 2, 140);
  text("Choose your next path", width / 2, 180);
  
  let isHovered1 = isButtonHovered(scene2Button1);
  let isHovered2 = isButtonHovered(scene2Button2);
  
  drawButton(scene2Button1.x, scene2Button1.y, scene2Button1.w, scene2Button1.h, scene2Button1.label, isHovered1);
  drawButton(scene2Button2.x, scene2Button2.y, scene2Button2.w, scene2Button2.h, scene2Button2.label, isHovered2);
}

function handleScene2Click(x, y) {
  if (isMouseInButton(x, y, scene2Button1)) {
    goToScene(4);
  } else if (isMouseInButton(x, y, scene2Button2)) {
    goToScene(5);
  }
}