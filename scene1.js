// Scene 1
let scene1Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Apple Orchard" };
let scene1Button2 = { x: 550, y: 350, w: 150, h: 50, label: "Banana Jungle" };

function drawScene1() {
  image(img_scene1, 0, 0, width, height);
  
  stroke(0);
  strokeWeight(2);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("You wake up in a giant magical forest", width / 2, 80);
  
  textSize(16);
  fill(255);
  text("Where do you want to go?", width / 2, 140);
  
  let isHovered1 = isButtonHovered(scene1Button1);
  let isHovered2 = isButtonHovered(scene1Button2);
  
  drawButton(scene1Button1.x, scene1Button1.y, scene1Button1.w, scene1Button1.h, scene1Button1.label, isHovered1);
  drawButton(scene1Button2.x, scene1Button2.y, scene1Button2.w, scene1Button2.h, scene1Button2.label, isHovered2);
}

function handleScene1Click(x, y) {
  if (isMouseInButton(x, y, scene1Button1)) {
    goToScene(2);
  } else if (isMouseInButton(x, y, scene1Button2)) {
    goToScene(3);
  }
}

function drawButton(x, y, w, h, label, isHovered) {
  push();
  rectMode(CENTER); // x, y are the centre of the rectangle

  // Button background — lighter colour when hovered
  fill(isHovered ? color(80, 80, 100) : color(40, 40, 60));
  stroke(isHovered ? color(180, 180, 220) : color(80, 80, 100));
  strokeWeight(2);
  rect(x, y, w, h, 8); // rounded corners

  // Button label — centred inside the button
  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(18);
  text(label, x, y);

  pop();
}

function isMouseInButton(x, y, button) {
  return x > button.x - button.w / 2 &&
         x < button.x + button.w / 2 &&
         y > button.y - button.h / 2 &&
         y < button.y + button.h / 2;
}

function isButtonHovered(button) {
  return isMouseInButton(mouseX, mouseY, button);
}