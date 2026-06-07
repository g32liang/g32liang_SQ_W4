// Scene 2
let scene2Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Glowing Apples" };
let scene2Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Apple Bridge" };

function drawScene2() {
  image(img_scene2, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("You see a beautiful Apple Orchard tree", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You see a sign that says: find the golden apple", width / 2, 140);
  text("You see two paths ahead of you, where do you want to go?", width / 2, 180);
  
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