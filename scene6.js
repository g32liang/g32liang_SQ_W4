// Scene 6
let scene6Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Ending 5" };
let scene6Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Ending 6" };

function drawScene6() {
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("Scene 6: Path B-1", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You chose Scene 6", width / 2, 140);
  text("Choose your ending", width / 2, 180);
  
  let isHovered1 = isButtonHovered(scene6Button1);
  let isHovered2 = isButtonHovered(scene6Button2);
  
  drawButton(scene6Button1.x, scene6Button1.y, scene6Button1.w, scene6Button1.h, scene6Button1.label, isHovered1);
  drawButton(scene6Button2.x, scene6Button2.y, scene6Button2.w, scene6Button2.h, scene6Button2.label, isHovered2);
}

function handleScene6Click(x, y) {
  if (isMouseInButton(x, y, scene6Button1)) {
    goToScene(12);
  } else if (isMouseInButton(x, y, scene6Button2)) {
    goToScene(13);
  }
}