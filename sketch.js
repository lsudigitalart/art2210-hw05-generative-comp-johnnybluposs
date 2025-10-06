function setup() {
  // Put things you want to run once in here. 
  createCanvas(900,900);
  rectMode(CENTER)
}

function draw() {
  // Put things you want to over and over here. 
  background(14,76,101);
  push();

  strokeWeight(3);
  stroke(241,241,238)
  fill(0,0,0);
  translate(mouseX,mouseY);
  rect(0,00,300, 300);
  
  
  pop();
}