//keys
let whiteKeyWidth = 70;
let whiteKeyLength = 420;
let blackKeyWidth = 40;
let blackKeyLength = 280;

let logo;
//notes
let c4;
let d4;
let e4;
let f4;
let g4;
let a4;
let b4;
let c5;
let d5;
let e5;
let f5;
let c4Sharp;
let d4Sharp;
let f4Sharp;
let g4Sharp;
let a4Sharp;
let c5Sharp;
let d5Sharp;


function preload() {
  logo = loadImage("logo.png");
c4 = loadSound("c4.mp3"); 
d4 = loadSound("d4.mp3");
e4 = loadSound("e4.mp3");
f4 = loadSound("f4.mp3");
g4 = loadSound("g4.mp3");
a4 = loadSound("a4.mp3");
b4 = loadSound("b4.mp3");
c5 = loadSound("c5.mp3");
d5 = loadSound("d5.mp3");
e5 = loadSound("e5.mp3");
f5 = loadSound("f5.mp3");

c4Sharp = loadSound("c4Sharp.mp3");
d4Sharp = loadSound("d4Sharp.mp3");
f4Sharp = loadSound("f4Sharp.mp3");
g4Sharp = loadSound("g4Sharp.mp3");
a4Sharp = loadSound("a4Sharp.mp3");
c5Sharp = loadSound("c5Sharp.mp3");
d5Sharp = loadSound("d5Sharp.mp3");
}

let started = false;

function setup() {
  createCanvas(770, 800);
}

function draw() {
if (started == false) {
    
    background(0); 

      fill(255);
  textAlign(CENTER, CENTER);
  textSize(20);
  text(
    "Click START to begin.\nClick on piano keys to play notes.\nEnjoy creating your own melody!🎵",
    385, 250
  );
    
    fill(255);
    rectMode(CENTER);
    rect(width / 2, height / 2, 200, 100, 20);
  
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(40);
    text("START", width / 2, height / 2);
    
  } else {
  
    background('black');
    imageMode(CENTER);
   image(logo, 400, 180, 500, 500);

  rectMode(CORNER);
  //WHITE KEYS
  fill('white');
  //c4
  rect(0, 380, whiteKeyWidth, whiteKeyLength);
  //d4
  rect(70, 380, whiteKeyWidth, whiteKeyLength);
  //e4
  rect(140, 380, whiteKeyWidth, whiteKeyLength);
  //f4
  rect(210, 380, whiteKeyWidth, whiteKeyLength);
  //g4
  rect(280, 380, whiteKeyWidth, whiteKeyLength);
  //a4
  rect(350, 380, whiteKeyWidth, whiteKeyLength);
  //b4
  rect(420, 380, whiteKeyWidth, whiteKeyLength);
  //c5
  rect(490, 380, whiteKeyWidth, whiteKeyLength);
  //d5
  rect(560, 380, whiteKeyWidth, whiteKeyLength);
  //e5
  rect(630, 380, whiteKeyWidth, whiteKeyLength);
  //f5
  rect(700, 380, whiteKeyWidth, whiteKeyLength);
  
  
  //BLACK KEYS
  fill('black');
  //c4sharp
  rect(50, 380, blackKeyWidth, blackKeyLength);
  //d4sharp
  rect(125, 380, blackKeyWidth, blackKeyLength);
  //f4sharp
  rect(260, 380, blackKeyWidth, blackKeyLength);
  //g4sharp
  rect(330, 380, blackKeyWidth, blackKeyLength);
  //a4sharp
  rect(400, 380, blackKeyWidth, blackKeyLength);
  //c5sharp
  rect(540, 380, blackKeyWidth, blackKeyLength);
  //d5sharp
  rect(610, 380, blackKeyWidth, blackKeyLength);
}
}

function mousePressed() {
  if (started == false) {
    if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 - 50 &&
      mouseY < height / 2 + 50
    ) {
      started = true; 
    }
  }
  
  //PLAY WHITE KEYS!!!!!!
  //c4
  if (mouseX > 0 && mouseX < whiteKeyWidth && mouseY > 660 && mouseY < 800) {
 c4.play();
  }
// d4
  else if (mouseX > 70 && mouseX < 140 && mouseY > 660 && mouseY < 800) {
    d4.play();
  }
  // e4
  else if (mouseX > 140 && mouseX < 210 && mouseY > 660 && mouseY < 800) {
    e4.play();
  }
  // f4
  else if (mouseX > 210 && mouseX < 280 && mouseY > 660 && mouseY < 800) {
    f4.play();
  }
  // g4
  else if (mouseX > 280 && mouseX < 350 && mouseY > 660 && mouseY < 800) {
    g4.play();
  }
  // a4
  else if (mouseX > 350 && mouseX < 420 && mouseY > 660 && mouseY < 800) {
    a4.play();
  }
  // b4
  else if (mouseX > 420 && mouseX < 490 && mouseY > 660 && mouseY < 800) {
    b4.play();
  }
  // c5
  else if (mouseX > 490 && mouseX < 560 && mouseY > 660 && mouseY < 800) {
    c5.play();
  }
  // d5
  else if (mouseX > 560 && mouseX < 630 && mouseY > 660 && mouseY < 800) {
    d5.play();
  }
  // e5
  else if (mouseX > 630 && mouseX < 700 && mouseY > 660 && mouseY < 800) {
    e5.play();
  }
  // f5
  else if (mouseX > 700 && mouseX < 770 && mouseY > 660 && mouseY < 800) {
    f5.play();
  }
  
  //PLAY BLACK KEYS HOPEFULLY!!!!!!!!!
  // C#4
else if (mouseX > 50 && mouseX < 90 && mouseY > 380 && mouseY < 660) {
  c4Sharp.play();
}
// D#4
else if (mouseX > 125 && mouseX < 165 && mouseY > 380 && mouseY < 660) {
  d4Sharp.play();
}
// F#4
else if (mouseX > 260 && mouseX < 300 && mouseY > 380 && mouseY < 660) {
  f4Sharp.play();
}
// G#4
else if (mouseX > 330 && mouseX < 370 && mouseY > 380 && mouseY < 660) {
  g4Sharp.play();
}
// A#4
else if (mouseX > 400 && mouseX < 440 && mouseY > 380 && mouseY < 660) {
  a4Sharp.play();
}
// C#5
else if (mouseX > 540 && mouseX < 580 && mouseY > 380 && mouseY < 660) {
  c5Sharp.play();
}
// D#5
else if (mouseX > 610 && mouseX < 650 && mouseY > 380 && mouseY < 660) {
  d5Sharp.play();
}
}
