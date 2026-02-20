function preload(){
  //pixelShader = loadShader('pixel.vert', 'pixel.frag');
}
var oldPg;
function setup() {
  let canvas=createCanvas(1280, 720);
  //canvas.position(-width/2,0)
  pg = createGraphics(width, height);
  invertCast = createGraphics(width, height);
  pg.noStroke();
  pg.rectMode(CENTER);
  pg.angleMode(DEGREES);
  angleMode(DEGREES);
  pg.textAlign(CENTER,CENTER);
  pg.textFont('itim');
  pg.imageMode(CENTER);
  
  invertCast.rectMode(CENTER);
  invertCast.angleMode(DEGREES);
  invertCast.textAlign(CENTER,CENTER);
  invertCast.textFont('itim');
  oldPg = createGraphics(width,height);
  mouse = createVector(0,0);
  pg.noSmooth();
  for(let i=0; i<20; i++){
    rngShift[i]= 0;
  }
  for(let i=0; i<0; i++){
  souls[souls.length] = new Soul(width/2+random(-400,400),height/2+random(-200,200),(random(0,1)>0.4)?"normal":((random(0,1)>0.4)?((random(0,1)>0.7)?"red":"green"):"golden"));
  }
    souls[souls.length] = new Soul(width/2+random(-400,400),height/2+random(-200,200),"normal");

  canvas.style('cursor', 'none');
  uiV[0] = new Soul(width/2+random(-400,400),height/2+random(-200,200),"normal");
  uiV[1] = new Soul(width/2+random(-400,400),height/2+random(-200,200),"green");
  uiV[2] = new Soul(width/2+random(-400,400),height/2+random(-200,200),"golden");
  uiV[3] = new Soul(width/2+random(-400,400),height/2+random(-200,200),"red");
  cycleTotal = cycleTimes[min(cycle,cycleTimes.length-1)]*60;
     target = cycleGoals[min(cycle,cycleGoals.length-1)];
}
var mouseJustPressed = false;
var mouseJustReleased = false;
var souls = [];
var casts = [];
var rngShift = [];
var centerLight = {x:0,y:0};
var particles = [];
var invertParticles = [];
var trueParticles = [];
var portal = {x:1280/2,y:400,size:250};
var burstLight = 0;
var target = 0;
var cycleTime = 0;
var cycleTotal = 60*90;
var cycleGoals= [1,4,10,15,25,40,50,60];
var cycleTimes= [5,10,20,30,30,30,30,30,30,30];
var cycleAdds = [6,13,12,12,10,5,12,13,10,10];
var cycle = 0;
var shownSouls = [];
var buffer = 5;
//TWO
function para2(s,invert,boost=-1,seed = 0){
  for(let c =0; c<10; c++){
    for(let t =0; t<2; t++){
       pg.translate(width/2,height/2);
    pg.rotate(180*t);
    pg.translate(-width/2,-height/2);
  s.beginShape();
  let val = 25+c*10+burstLight/5;
  layerFill(s,invert,val,val,val,(boost!=-1 ? boost/2 : 255));
  layerStroke(s,invert,val,val,val,(boost!=-1 ? boost/2 : 255));
  s.vertex(-width,height);
  for(let i=-20; i<=70; i++){
    //print(rngShift[c])
    //let vertT = ((frameCount+c)%2==1)?s.curveVertex:s.vertex
    vertT = s.curveVertex;
vertT(((0+width/50*i+rngShift[c])-width/2)*((10-c)*burstLight/6000+1)+width/2,height-(noise(i/(1+c/10)+c*200+(seed+t*10239))+0.5)**(6-c/10*6)*(140-c*12)*((7-c)*burstLight/6000+1)-(10-c)*5-((10-c)*burstLight/20)+30);
  }
  s.vertex(2*width,height);
  s.endShape(CLOSE);
}
}
  s.noStroke();
}

function para1(s,invert,boost=-1,seed = 0){
  for(let c =0; c<7; c++){
  s.beginShape();
  let val = 25+c*10+burstLight/5;
  layerFill(s,invert,val,val,val,(boost!=-1 ? boost/2 : 255));
  layerStroke(s,invert,val,val,val,(boost!=-1 ? boost/2 : 255));
  s.vertex(-width,height);
  for(let i=-20; i<=70; i++){
    //print(rngShift[c])
    //let vertT = ((frameCount+c)%2==1)?s.curveVertex:s.vertex
    vertT = s.curveVertex;
vertT(((0+width/50*i+rngShift[c])-width/2)*((7-c)*burstLight/6000+1)+width/2,height-(noise(i/(1+c/10)+c*200+seed)+0.5)**(6-c/7*6)*(140-c*12)*((7-c)*burstLight/6000+1)-(10-c)*5-((7-c)*burstLight/20));
  }
  s.vertex(2*width,height);
  s.endShape(CLOSE);
}
  s.noStroke();
  for(let i=0; i<4; i++){
    s.push();
    s.translate(width/2,720);
    s.rotate((i==0) ? 0:(((i%2)*2-1)*(0.4+sin(floor(frameCount*3/60)*60)/30)) );
  layerFill(s,false,150-i*20,150-i*20,150-i*20,(boost!=-1 ? boost/2 : 255));
  s.rect(0,0,width,130-i*(130/4));
  s.pop();
  }
}
var mouseAng = 0;
var shake = 0;
var longShake = 0;
var purgeTime = 0;
var purgeInterval = 60*9;
var purgeSide = -1;
var whiteSide = 0;
var greenSide = 0;
var goldSide = 0;
var totalSide = 0;
var totalAn = 0;
function draw() {
  oldPg.clear();
  cycleTime++;
  if(cycleTime>=cycleTotal+60*4){
    cycleTime=0;
    cycle++;
    longShake=15;
    cycleTotal = cycleTimes[min(cycle,cycleTimes.length-1)]*60;
     target = cycleGoals[min(cycle,cycleGoals.length-1)];
     print(shownSouls)
     for(soul of shownSouls){
  soul.sinceGrab=-120;
}
  }
  pg.clear();
  invertCast.clear();
  whiteSide = souls.reduce((a,b) => (b.type=="normal") ? a+1 : a, 0);
greenSide = souls.reduce((a,b) => (b.type=="green") ? a+3 : a, 0);
goldSide = floor(souls.reduce((a,b) => (b.type=="golden") ? a+0.1 : a, 1)*10)/10;
redSide = floor(souls.reduce((a,b) => (b.type=="red") ? a+0.1 : a, 1)*10)/10;
totalSide = floor((whiteSide+greenSide)*goldSide/redSide*10)/10
buffer = 2+floor(target/100*15);
/*
print("~-~-~- STATS -~-~-~")
  print("White: ",whiteSide)
  print("Green: ",greenSide)
  print("Gold: ",goldSide)
  print("Total: ",floor((whiteSide+greenSide)*goldSide*10)/10);
  print("FPS: ",frameRate())
  */
   //print("FPS: ",frameRate())
  burstLight/=1.02;
  //portal.x+=3;
  shake = min(20,shake);
  if(purgeTime>purgeInterval){
    purgeTime = 0;
    purgeSide*=-1;
    longShake=35;
    burstLight+=200;
    for(let soul of souls){
      let sDist = dist(soul.x,soul.y,portal.x,portal.y)
      if(sDist<=1700){
      let kbV = createVector(portal.x-soul.x,portal.y-soul.y);
      kbV.normalize();
      kbV.mult(min((1700-sDist)/50,13));
      soul.xvel-=kbV.x;
      soul.yvel-=kbV.y;
      soul.sinceGrab=-190;
      }
    }
    for(let i=0; i<50; i++){
    let ang = random(0,360);
    let pow = random(20,60);
   invertParticles[invertParticles.length] = new Particle(portal.x,portal.y,cos(ang)*pow,sin(ang)*pow,22,"square");
   invertParticles[invertParticles.length-1].extraDrag = 1.08;
   }
for(let c=0; c<4; c++){
   for(let i=0; i<40; i++){
    let pow = random(-90,90);
    let dir = random(-portal.size/2,portal.size/2);
   invertParticles[invertParticles.length] = new Particle(portal.x+cos(c*360/8+90)*dir,portal.y+sin(c*360/8+90)*dir,cos(c*360/8+90)*-dir/17+cos(c*360/8)*pow,sin(c*360/8)*pow+sin(c*360/8+90)*-dir/17,15,"square");
   invertParticles[invertParticles.length-1].extraDrag = 1.05;
   }
  }

   for(let i=0; i<20; i++){
    let ang = random(0,360);
    let pow = random(11,12);
   invertParticles[invertParticles.length] = new Particle(portal.x,portal.y,cos(ang)*pow,sin(ang)*pow,28,"square");
   invertParticles[invertParticles.length-1].extraDrag = 1.02;
   }
  }
  shake/=1.5;
  longShake/=1.04;
  noCursor();
  if(frameCount%1==0){
    for(let i=0; i<20; i++){
    rngShift[i]= sin(frameCount+i*525.32)*1.4;
  }
  }
  mouse = createVector(mouseX,mouseY);
  let shaking = {x:random(-shake-longShake,shake+longShake),y:random(-shake-longShake,shake+longShake)}
  for(let s of [pg,invertCast]){
    s.resetMatrix();
    s.translate(shaking.x,shaking.y)
  }
  pg.background(20+tints[0],20+tints[1],20+tints[2]);
  invertCast.background(255-(20+tints[0]),255-(20+tints[1]),255-(20+tints[2]));
  pg.push();
  //pg.ellipse(width/2,height/2,50,50)
  para1(pg,false);
  invertCast.noStroke();
  para1(invertCast,true);
  pg.pop();
  for(let i=souls.length-1; i>=0; i--){
    souls[i].work();
    if(!souls[i].alive){
      for(let c=0; c<6; c++){
    let ang = random(0,360);
    let pow = random(1,5);
  // invertParticles[invertParticles.length] = new Particle(souls[i].x,souls[i].y,cos(ang)*pow,sin(ang)*pow,21,"square");
   //invertParticles[invertParticles.length-1].angle
   trueParticles[trueParticles.length] =  new Particle(souls[i].x,souls[i].y,cos(ang)*pow,sin(ang)*pow,15,"square");
   trueParticles[trueParticles.length-1].castLayer = invertCast;
   }
   shake+=15;
souls.splice(i,1);
    }
  }
  //tints[2]=sin(frameCount*5)*40;
  //tints[1]=sin(frameCount*5)*10;
    ui();
  mouseDisplay(pg,false)
mouseDisplay(invertCast,true)
  invertCast.push();
invertCast.beginClip();
for(let i =trueParticles.length-1; i>=0; i--){
    trueParticles[i].work();
  }
invertCast.endClip();
invertCast.image(pg,0,0)
  //invertCast.image(pg,width/2,height/2);
  invertCast.pop();
  //layers for invert lighting
  oldPg.image(pg,0,0,width,height)
  invertCast.background(255-(tints[0]),255-(tints[1]),255-(tints[2]),burstLight);
  pg.push();


  pg.beginClip();
  pg.translate(centerLight.x,centerLight.y);
  mouseAng = atan2(mouse.y-centerLight.y,mouse.x-centerLight.x);
  pg.rotate(mouseAng);
  //pg.rect(0,0,200000,10);
  //pg.arc(0,0,10000,10000,-10,10);
  pg.rotate(-mouseAng);
  pg.translate(-centerLight.x,-centerLight.y);
  pg.translate(portal.x,portal.y);
  pg.ellipse(0,0,portal.size,portal.size);
  pg.noStroke();
  pg.fill(255);
  /*
  let sides1 = 360;
  pg.beginShape();
  for(let i=0; i<sides1; i++){
    let siz = 210+sin(i*360/sides1*30)*(1+sin(frameCount*6)*0.5);
    pg.vertex(cos(i*360/sides1)*siz,sin(i*360/sides1)*siz);
  }
  pg.endShape(CLOSE);
  */
   for(let i=0; i<3+random(0,2); i++){
    let ang = random(0,360);
    let pow = random(1,3);
   invertParticles[invertParticles.length] = new Particle(portal.x+cos(ang)*(portal.size/2-30),portal.y+sin(ang)*(portal.size/2-30),cos(ang)*pow,sin(ang)*pow,21,"square");
   }
   /*
   for(let i=0; i<3; i++){
    let ang = random(0,360);
    let pow = random(0,10);
    let rang = random(0,360);
    let rpow = portal.size;
   trueParticles[trueParticles.length] = new Particle(portal.x+cos(rang)*rpow,portal.y+sin(rang)*rpow,-cos(ang)*pow,-sin(ang)*pow,17,"square");
   trueParticles[trueParticles.length-1].castLayer = invertCast;
   }
   */
  pg.translate(-portal.x,-portal.y);
  for(let i =invertParticles.length-1; i>=0; i--){
    invertParticles[i].work();
  }
  pg.endClip();

pg.beginClip({invert: true});
//pg.ellipse(0,0,portal.size-30,portal.size-30);
pg.endClip();

  pg.image(invertCast,width/2,height/2,width,height);
  pg.pop();
  pg.push();
  pg.beginClip();
  pg.arc(portal.x,portal.y,portal.size/7*6,portal.size/7*6,-(purgeSide+1)/2*(purgeTime/purgeInterval*360),(purgeSide-1)/2*(purgeTime/purgeInterval*360));
  pg.endClip();
  pg.image(oldPg,width/2,height/2,width,height);
  pg.pop();

  if(cycleTime==cycleTotal){
    longShake=25;
    shownSouls = [];
    for(let i=0; i<cycleAdds[min(cycle,cycleAdds.length-1)]; i++){
  souls[souls.length] = new Soul(width/2+random(-400,400),height/2+random(-200,200),(random(0,1)>0.4)?"normal":((random(0,1)>0.4)?((random(0,1)>0.7)?"red":"green"):"golden"));
  shownSouls[shownSouls.length] = souls[souls.length-1];
}
for(let i=0; i<60; i++){
    let ang = random(0,360);
    let pow = random(30,50);
   invertParticles[invertParticles.length] = new Particle(portal.x+cos(ang)*1500,portal.y+sin(ang)*1500,-cos(ang)*pow,-sin(ang)*pow,131,"square");
   }
  }
  if(cycleTime>=cycleTotal){
      purgeTime=-purgeInterval/10;
      totalAn++;
      burstLight+=2.8;
      shake=max(0,(60*4-cycleTime+cycleTotal)/60-2);
      plusA++;
  }else{
    purgeTime++;
    totalAn-=1;
  }
  if(cycleTime>=cycleTotal+60*2.5){
    totalAn-=1;
  }
  totalAn = max(0,totalAn);
        pg.background(255-(20+tints[0]),255-(20+tints[1]),255-(20+tints[2]),totalAn**1.8);
      pg.push();
      para2(pg,true,totalAn**1.6*2,1021);
      pg.pop();
      pg.push();
      pg.textSize(20+(plusA**1.1)/9);
      pg.fill(20,totalAn**1.4-totalAn);
      pg.stroke(20,totalAn**1.4-totalAn);
      pg.strokeWeight(1);
      pg.textAlign(CENTER,CENTER);
      pg.text(`+${shownSouls.length} Souls`,width/2,280-(plusA/2));
      pg.pop();
      if(totalAn>0){
for(soul of shownSouls){
  soul.xvel+=(width/2-soul.x)/40;
  soul.yvel+=(height/2-soul.y)/40;
soul.work();
}
      }
      if(abs(4-totalAn)<=0.4){
        plusA=0;
        for(soul of shownSouls){
              let burstV = createVector(width/2-soul.x,height/2-soul.y);
      burstV.normalize();
      burstV.mult(40);
      soul.xvel+=burstV.x;
  soul.yvel+=burstV.y
        }
      }

  //let ang = random(0,360);
  //invertParticles[invertParticles.length] = new Particle(width/2,height/9*7,cos(ang)*5,sin(ang)*5,20,"square");
  //Shaders
  image(pg,0,0,width,height)
  mouseJustPressed = false;
  mouseJustReleased = false;
  for(let i =particles.length-1; i>=0; i--){
    if(particles[i].size<=0) particles.splice(i,1);
  }
  for(let i =invertParticles.length-1; i>=0; i--){
    if(invertParticles[i].size<=0) invertParticles.splice(i,1);
  }
  for(let i =trueParticles.length-1; i>=0; i--){
    if(trueParticles[i].size<=0) trueParticles.splice(i,1);
  }
}
var plusA = 0;
var uiV = [];
function ui(){
  pg.push();
  pg.stroke(255);
  pg.strokeWeight(5);
  pg.line(20,20,50,20);
  pg.line(20,20,20,200);
  pg.line(20,200,50,200);
  pg.noStroke();
  pg.fill(255,80)
  pg.rect(100,110,130,150,5);
  pg.textAlign(LEFT,BOTTOM);
  let dataMap = [`+${whiteSide}`,`+${greenSide}`,`x${goldSide}`,`/${redSide}`];
  for(let i=0; i<4; i++){
  uiV[i].x = 60;
  uiV[i].y = ((110-150/2+(150/4.5)*(i+0.75))-110)+110;
  uiV[i].auraR-=0.4;
  uiV[i].radius=7;
  uiV[i].display(pg,false);
  pg.fill(255);
  pg.stroke(255);
  pg.strokeWeight(0.5);
  pg.textSize(30);
  pg.text(`:`,uiV[i].x+17,uiV[i].y+15);
  pg.textSize(25);
  pg.text(`${dataMap[i]}`,uiV[i].x+27,uiV[i].y+15);
  }
  pg.pop();

  pg.push();
  pg.stroke(255);
  pg.strokeWeight(5);
  pg.line(20,220,50,220);
  pg.line(20,220,20,340);
  pg.line(20,340,50,340);
  pg.noStroke();
  pg.fill(255,80)
  pg.rect(135,280,200,90,5);
  pg.textAlign(LEFT,BOTTOM);
  pg.fill(255);
  pg.stroke(255);
  pg.strokeWeight(0.5);
  pg.textSize(30);
  pg.text(`Total: ${totalSide}`,45,277.5);
  pg.text(`Target: ${target}±${buffer}`,45,312.5);
  //pg.text(`${dataMap[i]}`,uiV[i].x+27,uiV[i].y+15);
  pg.pop();
  pg.push();
  pg.fill(255,150);
  pg.stroke(255);
  pg.strokeWeight(5);
  let difS = 75;
  pg.arc(difS,height-difS,80,80,-90,cycleTime/cycleTotal*360-90);
  pg.noFill();
  pg.ellipse(difS,height-difS,80,80);
  pg.line(difS,height-difS,difS+cos(-90)*40,height-difS+sin(-90)*40);
  pg.line(difS,height-difS,difS+cos(cycleTime/cycleTotal*360-90)*40,height-difS+sin(cycleTime/cycleTotal*360-90)*40);
  pg.fill(255);
  pg.stroke(255);
  pg.textSize(255);
  pg.strokeWeight(0.5)
  pg.textAlign(CENTER,BOTTOM);
  pg.textSize(25);
  pg.text(`Cycle:\n${max(floor((cycleTotal-cycleTime)/60/60),0)}:${max(0,floor(((cycleTotal-cycleTime)/60)%60))}`,difS,height-difS-50);
  pg.pop();
}
var mouseP = 0;
function mouseDisplay(s,invert){
s.push();
s.translate(mouse.x,mouse.y);
//.layerFill(s,invert,)
s.strokeWeight(5);
layerStroke(s,invert,255,255,255,255);
if(mouseIsPressed){
  mouseP+=(10-mouseP)/1.5;
}else{
mouseP+=(0-mouseP)/7;
}
s.rotate(frameCount*3);
s.line(0,0,0,0);
for(let i=0; i<3; i++){
  s.rotate(120)
  let anch = 20;
s.line(0,-anch+mouseP/3,-7,-anch+4+mouseP/1.7);
s.line(0,-anch+mouseP/3,7,-anch+4+mouseP/1.7);
}
s.pop();
}
let tints = [0,0,0];
function layerFill(layer,invert,r,g,b,t){
  let colorMult = invert ? 1 : -1;
  let colorSub = invert ? 255 : 0;
  let whole = invert ? 1 : 1;
  r+=tints[0]
  g+=tints[1]
  b+=tints[2]
  layer.fill((colorSub-r*colorMult)*whole,(colorSub-g*colorMult)*whole,(colorSub-b*colorMult)*whole,t);
}
function layerStroke(layer,invert,r,g,b,t){
  let colorMult = invert ? 1 : -1;
  let colorSub = invert ? 255 : 0;
  r+=tints[0]
  g+=tints[1]
  b+=tints[2]
  layer.stroke(colorSub-r*colorMult,colorSub-g*colorMult,colorSub-b*colorMult,t);
}
function mousePressed(){
  mouseJustPressed = true;
}
var mouseJustReleased = false;
function mouseReleased(){
  mouseJustReleased = true;
}
var romans=["N","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI","XXII","XXIII","XXIV","XXV","XXVI","XXVII","XXVIII","XXIX","XXX","XXXI","XXXII","XXXIII","XXXIV","XXXV","XXXVI","XXXVII","XXXVIII","XXXIX","XL","XLI","XLII","XLIII","XLIV","XLV","XLVI","XLVII","XLVIII","XLIX","L"];
  
  
  
  function rectHit(x,y,x2,y2,xs,ys,xs2,ys2){
  return(abs(x-x2)<xs/2+xs2/2&&abs(y-y2)<ys/2+ys2/2);
}