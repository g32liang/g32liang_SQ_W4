// Scene 7
let scene7Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Ending 7" };
let scene7Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Ending 8" };

function drawScene7() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Scene 7: Path B-2", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You chose Scene 7", width / 2, 140);
  text("Choose your ending", width / 2, 180);
  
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