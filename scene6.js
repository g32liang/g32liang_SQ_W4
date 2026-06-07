// Scene 6
let scene6Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Left" };
let scene6Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Right" };

function drawScene6() {
  image(img_scene6, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("The Pineapple Cave", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You see a dark cave ahead", width / 2, 140);
  text("In the dark, you feel your way to two paths:", width / 2, 180);
  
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