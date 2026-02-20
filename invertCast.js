class Cast{
  constructor(x,y,size,angle,shape,color){
    this.x = x;
    this.y = y;
    this.size = size;
    this.angle = angle;
    this.type = shape;
    this.color = color ?? [0,0,0,0];
    this.fade = 455;
    this.vel = 60;
  }
  work(){
    if(this.type=="star"){
      this.size+=this.vel;
       this.vel/=1.15;
      this.fade-=1.5;
      this.fade/=1.05;
    }else{
      this.size/=1.05;
    this.size-=3;
    }
    this.size=max(0,this.size);
  }
    layer(){
    pg.push();
    pg.translate(this.x,this.y);
    pg.rotate(this.angle+90);
    if(this.type=="rect"){
pg.fill(20)
      pg.rect(0,0,this.size,10000);
      pg.rect(-this.size/1.5,0,this.size/10,100000);
      pg.rect(this.size/1.5,0,this.size/10,100000);
    }
       if(this.type=="shard"){
      pg.fill(255)
        pg.beginShape();
        pg.vertex(-this.size*7,0);
        pg.vertex(0,-this.size);
        pg.vertex(this.size*7,0);
         pg.vertex(0,this.size);
         pg.endShape(CLOSE);
    }
    pg.pop();
  }
    display(){
      pg.noStroke()
    pg.push();
    pg.translate(this.x,this.y);
    pg.rotate(this.angle+90);
    if(this.type=="rect"){
      let [r,g,b,t] = this.color;
      pg.fill(r,g,b,t)
      pg.rect(0,0,this.size,10000);
      pg.rect(-this.size/1.5,0,this.size/10,100000);
      pg.rect(this.size/1.5,0,this.size/10,100000);
    }
      if(this.type=="ellipse"){
      let [r,g,b,t] = this.color;
      pg.fill(r,g,b,t)
      pg.rect(0,0,this.size,10000);
      pg.rect(0,0,this.size/2,this.size);
    }
      if(this.type=="shard"){
      let [r,g,b,t] = this.color;
        pg.noStroke();
        pg.noFill();
        pg.beginShape();
        pg.vertex(-this.size,0);
        pg.vertex(0,-this.size/2);
        pg.vertex(this.size,0);
         pg.vertex(0,this.size/2);
         pg.endShape(CLOSE);
    }
      if(this.type=="star"){
        pg.noFill();
        pg.stroke(255,0,0,this.fade);
        pg.strokeWeight(5);
        pg.scale(this.size/100,this.size/100);
        pg.beginShape();
    if(this.type == 2){
       this.sides = 5;
     }
    let sides = 5;
    for(let i=0; i<sides; i++){
      let outer = 0;
      let outerRadius = 100/2+20+outer+noise(i+frameCount/100)*5;
      let innerRadius = outerRadius-30-outer;
      let spikeOffset = 30+noise(i+frameCount/100)*5;
      let angle = i*360/sides;
      pg.vertex(cos(angle-spikeOffset)*innerRadius,sin(angle-spikeOffset)*innerRadius);
     pg.vertex(cos(angle)*outerRadius,sin(angle)*outerRadius);
      pg.vertex(cos(angle+spikeOffset)*innerRadius,sin(angle+spikeOffset)*innerRadius);
    }
    pg.endShape(CLOSE);
      }
    pg.pop();
  }
}