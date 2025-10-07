//grid
let columnSize,rowSize,column1,column2,column3,column4,column5,column6,column7,row1,row2,row3,row4,row5,row6,row7;
//global variables for rotation
let angle1,angle2,angle3,angle4;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(800,500);
  angleMode(DEGREES);

  angle1=0;
  angle2=0;
  angle3=0;
  angle4=0;

  columnSize=width/8;
  rowSize=height/8;

//column coordinates
  column1=columnSize;
  column2=columnSize*2;
  column3=columnSize*3;
  column4=columnSize*4;
  column5=columnSize*5;
  column6=columnSize*6;
  column7=columnSize*7;
  //row coordinates
  row1=rowSize;
  row2=rowSize*2;
  row3=rowSize*3;
  row4=rowSize*4;
  row5=rowSize*5;
  row6=rowSize*6;
  row7=rowSize*7;
}

function draw() {
background(192,79,53);

//stroke(255);
line(column1,0,column1,height);
line(column2,0,column2,height);
line(column3,0,column3,height);
line(column4,0,column4,height);
line(column5,0,column5,height);
line(column6,0,column6,height);
line(column7,0,column7,height);

//stroke(255);
line(0,row1,width,row1);
line(0,row2,width,row2);
line(0,row3,width,row3);
line(0,row4,width,row4);
line(0,row5,width,row5);
line(0,row6,width,row6);
line(0,row7,width,row7);

noStroke();
translate(column7/1.76,row7/1.75);
size=columnSize*1.2;
//arc(0,0,size*2);
rotate(180);
push();
rotate(0);
//BLUE CIRCLE
fill(97,190,290);
arc(0, 0, 360, 360, 90, -90, PIE + HALF_PI);
pop();
push();
rotate(0);
//YELLOW CIRCLE
fill(255,189,46);
arc(0, 0, 240, 240, 90, -90, PIE + HALF_PI);
pop();
//PINK CIRCLE
fill(219,139,119);
arc(0,0,size, size, 0, 360, PIE);
push();
rotate(0);
//WHITE CIRCLE
fill(255,255,255);
arc(0, 0, 360, 360, -90, 90, PIE + HALF_PI);
pop();
//BLACK CIRCLE
push();
rotate(0);
fill(0,0,0);
arc(0, 0, 240, 240, -90, 90, PIE + HALF_PI);
pop();
//PINK TRIANGLE
push();
rotate(180);
let triSize = 18;
let x1 = 0, y1 = -triSize / 4;
let x2 = -triSize / 4, y2 = triSize / 4;
let x3 = triSize / 4, y3 = triSize / 4;

// Left side (red)
fill(187, 68, 53);
beginShape();
vertex(x1, y1);
vertex(x2, y2);
vertex(0, y3);
endShape(CLOSE);

// Right side (black)
fill(0, 0, 0);
beginShape();
vertex(x1, y1);
vertex(0, y3);
vertex(x3, y3);
endShape(CLOSE);

pop();



}