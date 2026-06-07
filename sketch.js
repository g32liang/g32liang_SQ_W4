let currentScene = 1;

// Image variables
let img_scene1, img_scene2, img_scene3, img_scene4, img_scene5, img_scene6, img_scene7;
let img_ending1, img_ending2, img_ending3, img_ending4, img_ending5, img_ending6, img_ending7, img_ending8;

function preload() {
  img_scene1 = loadImage('assets/images/scene1.png');
  img_scene2 = loadImage('assets/images/scene2.png');
  img_scene3 = loadImage('assets/images/scene3.png');
  img_scene4 = loadImage('assets/images/scene4.png');
  img_scene5 = loadImage('assets/images/scene5.png');
  img_scene6 = loadImage('assets/images/scene6.png');
  img_scene7 = loadImage('assets/images/scene7.png');
  img_ending1 = loadImage('assets/images/ending1.png');
  img_ending2 = loadImage('assets/images/ending2.png');
  img_ending3 = loadImage('assets/images/ending3.png');
  img_ending4 = loadImage('assets/images/ending4.png');
  img_ending5 = loadImage('assets/images/ending5.png');
  img_ending6 = loadImage('assets/images/ending6.png');
  img_ending7 = loadImage('assets/images/ending7.png');
  img_ending8 = loadImage('assets/images/ending8.png');
}

function setup() {
  createCanvas(800, 450);
  textFont("monospace");
}

function draw() {
  background(10);
  
  if (currentScene === 1) {
    drawScene1();
  } else if (currentScene === 2) {
    drawScene2();
  } else if (currentScene === 3) {
    drawScene3();
  } else if (currentScene === 4) {
    drawScene4();
  } else if (currentScene === 5) {
    drawScene5();
  } else if (currentScene === 6) {
    drawScene6();
  } else if (currentScene === 7) {
    drawScene7();
  } else if (currentScene === 8) {
    drawEnding1();
  } else if (currentScene === 9) {
    drawEnding2();
  } else if (currentScene === 10) {
    drawEnding3();
  } else if (currentScene === 11) {
    drawEnding4();
  } else if (currentScene === 12) {
    drawEnding5();
  } else if (currentScene === 13) {
    drawEnding6();
  } else if (currentScene === 14) {
    drawEnding7();
  } else if (currentScene === 15) {
    drawEnding8();
  }
}

function mousePressed() {
  if (currentScene === 1) {
    handleScene1Click(mouseX, mouseY);
  } else if (currentScene === 2) {
    handleScene2Click(mouseX, mouseY);
  } else if (currentScene === 3) {
    handleScene3Click(mouseX, mouseY);
  } else if (currentScene === 4) {
    handleScene4Click(mouseX, mouseY);
  } else if (currentScene === 5) {
    handleScene5Click(mouseX, mouseY);
  } else if (currentScene === 6) {
    handleScene6Click(mouseX, mouseY);
  } else if (currentScene === 7) {
    handleScene7Click(mouseX, mouseY);
  } else if (currentScene === 8) {
    handleEnding1Click(mouseX, mouseY);
  } else if (currentScene === 9) {
    handleEnding2Click(mouseX, mouseY);
  } else if (currentScene === 10) {
    handleEnding3Click(mouseX, mouseY);
  } else if (currentScene === 11) {
    handleEnding4Click(mouseX, mouseY);
  } else if (currentScene === 12) {
    handleEnding5Click(mouseX, mouseY);
  } else if (currentScene === 13) {
    handleEnding6Click(mouseX, mouseY);
  } else if (currentScene === 14) {
    handleEnding7Click(mouseX, mouseY);
  } else if (currentScene === 15) {
    handleEnding8Click(mouseX, mouseY);
  }
}

function goToScene(sceneNumber) {
  currentScene = sceneNumber;
}