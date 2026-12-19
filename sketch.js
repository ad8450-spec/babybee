
let bees = [];
let flowers = [];

let beeFrame = 0;
let flowerFrame = 0;

async function setup(){
  createCanvas(800, 500);

  // loading my drawings
  bees[0] = await loadImage("bee/bee0.PNG");
  bees[1] = await loadImage("bee/bee1.PNG");
  bees[2] = await loadImage("bee/bee2.PNG");

  flowers[0] = await loadImage("flower/flower0.PNG");
  flowers[1] = await loadImage("flower/flower1.PNG");
  flowers[2] = await loadImage("flower/flower2.PNG");

  imageMode(CENTER);
}

function draw(){
  background(255);

  // making the bee look like its flying
  beeFrame = floor(frameCount/8) % 3;

  let d = dist(mouseX, mouseY, 410, 220);

  // flower reacts to the bee
  if(d < 80){
    flowerFrame = 2;
  } else if(d < 180){
    flowerFrame = 1;
  } else {
    flowerFrame = 0;
  }

  image(flowers[flowerFrame], 400, 270, 500, 500);

  // adjusting the size of the first drawing
  if(beeFrame == 0){
    image(bees[beeFrame], mouseX-6, mouseY+10, 280, 280);
  } else {
    image(bees[beeFrame], mouseX, mouseY, 160, 160);
  }
}
