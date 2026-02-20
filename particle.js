class Particle{
    constructor(x,y,xvel,yvel,size,type = "square"){
        this.x = x;
        this.y= y;
        this.xvel = xvel;
        this.yvel=yvel;
        this.type = type;
        this.layer = "normal";
        this.angle = random(0,360);
        this.angleSide = (random(0,1)>=0.5)?-1:1;
        this.size = size;
        this.castLayer = pg;
        this.extraDrag = 1;
    }
    work(){
        let castLayer=this.castLayer;
        this.x+=this.xvel;
        this.y+=this.yvel;
        this.xvel/=1.03*this.extraDrag;
        this.yvel/=1.03*this.extraDrag;
        this.angle+=this.angleSide*5;
        this.size-=0.3;
        this.size=max(0,this.size);
        if(this.type=="square"){
            castLayer.push();
            castLayer.translate(this.x,this.y);
            castLayer.rotate(this.angle);
            castLayer.fill(255);
            castLayer.strokeWeight(1);
            castLayer.stroke(255);
            castLayer.rect(0,0,this.size*2,this.size*2,this.size/2);
            castLayer.pop();
        }
    }
}