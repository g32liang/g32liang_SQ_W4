// Scene 3
let scene3Button1 = { x: 250, y: 350, w: 150, h: 50, label: "Cave" };
let scene3Button2 = { x: 550, y: 350, w: 150, h: 50, label: "River" };

function drawScene3() {
  image(img_scene3, 0, 0, width, height);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("You enter the Banana Jungle", width / 2, 80);
  
  textSize(16);
  fill(200);
  text("You pick a banana off the tree and continue walking", width / 2, 140);
  text("You've reached a fork in the path:", width / 2, 180);
  
  let isHovered1 = isButtonHovered(scene3Button1);
  let isHovered2 = isButtonHovered(scene3Button2);
  
  drawButton(scene3Button1.x, scene3Button1.y, scene3Button1.w, scene3Button1.h, scene3Button1.label, isHovered1);
  drawButton(scene3Button2.x, scene3Button2.y, scene3Button2.w, scene3Button2.h, scene3Button2.label, isHovered2);
}

function handleScene3Click(x, y) {
  if (isMouseInButton(x, y, scene3Button1)) {
    goToScene(6);
  } else if (isMouseInButton(x, y, scene3Button2)) {
    goToScene(7);
  }
}