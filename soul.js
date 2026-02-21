var greatNames = ["Penelope","Telemachus","Polities","Hera","Circe","Plato","Homer","Hermes","Athena","Apollo","Hephaestus"];
var commonNames = ["James","Gerald","Cali","Bur","Bear","Will","Grant","Emma","Ella","Retar"];
var allTitles = ["Great","Grand","Berry","Fool","Powerful","Old","Wise","Dark","Rat","Strange","Creature","Beast","Teacher","Watcher","Scholar","Friend","Humble","Brave","Infant","Epic","Dead"];

class Soul{
    constructor(x,y,type){
        this.x = x;
        this.y = y;
        this.xvel = 0;
        this.yvel = 0;
        this.type = type;
        this.name = `${commonNames[floor(random(0,commonNames.length))]} the ${allTitles[floor(random(0,allTitles.length))]}`
        this.stats = {};
        this.auraR = 0;
        this.targetData = {x:random(0,width),y:random(0,height)};
        this.offS=0;
        this.hover = false;
        this.sinceGrab = 1000;
        this.sync =false;
        this.alive = true;
        this.radius = random(8,14);
    }
    work(){
        if(purgeTime>=purgeInterval&&dist(this.x,this.y,portal.x,portal.y)<=portal.size/2+this.radius+30) this.alive = false;
        if(mouseJustReleased){
            this.sync = false;
        }
        this.sinceGrab+=1;
        let hoverDist = dist(mouse.x,mouse.y,this.x,this.y);
        //!souls.reduce((a,b) => a||b.sync,false)
        if(mouseJustPressed&&hoverDist<=this.radius+35){
            this.sync = true;
            this.sinceGrab=-240;
            if(stage==0){
                stage++;
                for(let i=0; i<10; i++){
    let ang = random(0,360);
    let pow = random(2,5);
   invertParticles[invertParticles.length] = new Particle(this.x,this.y,-cos(ang)*pow,-sin(ang)*pow,21,"square");
   }
            }
        }
        if(hoverDist<=100){
            this.hover = (100-hoverDist);
        }else{
            this.hover = 0;
        }
        if(this.sync){
            this.hover = 110;
        }
        if(this.hover>0){
            this.offS+=(this.hover/9-this.offS)/10;
        }else{
            this.offS+=(0-this.offS)/10;
        }
        if(frameCount%30==0){
            /*
            this.targetData = souls[floor(random(0,souls.length))];
            while(this.targetData==this&&souls.length>1){
                this.targetData = souls[floor(random(0,souls.length))];
            }
                */
               //this.targetData = {x:random(0,width),y:random(0,height)}
               if(0==0){
                let ang = random(0,360);
               let far = random(15,max(10,min(max(this.sinceGrab,0),500)));
               this.targetData={x:this.x+cos(ang)*far,y:this.y+sin(ang)*far};
               }
               let iters = 0;
               while(!rectHit(this.targetData.x,this.targetData.y,width/2,height/2,width,height,0,0)&&iters<=70){
                iters++;
               let ang = random(0,360);
               let far = random(15,max(10,min(max(this.sinceGrab,0),500)));
               this.targetData={x:this.x+cos(ang)*far,y:this.y+sin(ang)*far}
               }
               if(iters>70){
                this.targetData = {x:random(0,width),y:random(0,height)}
               }
            //print(this.targetData.x,this.targetData.y)
        }
        if(this.y>=720-130/2-30){
            this.yvel+=(720-130/2-30-this.y)/7;
        }
        if(this.y<=0){
            this.yvel+=(0-this.y)/7;
        }
        if(this.x<=0){
            this.xvel+=(0-this.x)/7;
        }
        if(this.x>=width){
            this.xvel+=(width-this.x)/7;
        }
        for(let soul of souls){
            let soulD = dist(soul.x,soul.y,this.x,this.y);
            if(soulD<=soul.radius+this.radius&&(soul.sync||soul.sync==this.sync)){
                let pushV = createVector(soul.x-this.x,soul.y-this.y);
                pushV.normalize();
                pushV.mult(min((this.radius+soul.radius-soulD)/1.5,1));
                this.xvel-=pushV.x;
                this.yvel-=pushV.y;
            }
        }
        if(this.sync){
            let firV = createVector(mouse.x-this.x,mouse.y-this.y);
            firV.normalize();
            firV.mult(20+sin(frameCount*4)*5);
            this.x+=((mouse.x-firV.x)-this.x)/3;
            this.y+=((mouse.y-firV.y)-this.y)/3;
            this.x+=this.xvel;
            this.y+=this.yvel;
        } else if(this.hover>0){
          this.x+=this.xvel/(this.hover/100*10+1);
            this.y+=this.yvel/(this.hover/100*10+1);
        }else{
            this.x+=this.xvel*(1+colorG[2]/50);
            this.y+=this.yvel*(1+colorG[2]/50);
        }
        let targetV = createVector((this.targetData.x-this.x),(this.targetData.y-this.y));
        targetV.normalize();
        targetV.mult(0.4);
        if(!this.sync){
        this.xvel+=targetV.x;
        this.yvel+=targetV.y;
        }
        this.xvel/=1.07;
        this.yvel/=1.07;
        this.display(pg,false);
        this.display(invertCast,true);
        this.auraR+=min(abs(this.xvel),3)/2*abs(this.xvel)/this.xvel;
    }
    display(s,invert){
        s.push();
        s.translate(this.x,this.y);
        let offS = this.offS;
        let aura = {"normal":[255,255,255,min(140+sin(frameCount)*20+offS*10,230)],"red":[255,120,110,min(180+sin(frameCount)*20+offS*10,230)],"green":[100,255,170,min(170+sin(frameCount)*20+offS*10,230)],"golden":[255,185,80,min(180+sin(frameCount)*20+offS*10,230)]};
        s.noStroke();
/*
        if(dist(this.x,this.y,portal.x,portal.y)<=portal.size/2+this.radius+30){
            s.beginShape();
            layerFill(s,invert,...aura[this.type]);
            for(let i=0; i<60; i++){
            let radiu = (this.radius+7.5+sin(this.auraR*30+i*360/60*12))+offS/3+8;
            let ang = i*360/60;
            s.vertex(cos(ang)*radiu,sin(ang)*radiu);
        }
        s.endShape(CLOSE);
        }
*/
        s.beginShape();
        layerFill(s,false,20,20,20,255);
        for(let i=0; i<30; i++){
            let radiu = (this.radius+7.5+sin(this.auraR*30+i*360/30*6))+offS/3;
            let ang = i*360/30;
            s.vertex(cos(ang)*radiu,sin(ang)*radiu);
        }
        s.endShape(CLOSE);

        s.beginShape();
        layerFill(s,false,...aura[this.type]);
        for(let i=0; i<30; i++){
            let radiu = (this.radius+7.5+sin(this.auraR*30+i*360/30*6))+offS/3;
            let ang = i*360/30;
            s.vertex(cos(ang)*radiu,sin(ang)*radiu);
        }
        s.endShape(CLOSE);

        layerFill(s,invert,20,20,20)
        layerStroke(s,invert,255,255,255)
        s.strokeWeight(5);
        s.ellipse(0,0,this.radius*2,this.radius*2);
        s.noStroke();
        layerFill(s,false,255,255,255)
        s.ellipse(0,0,this.radius/2,this.radius/2);
        layerFill(s,false,...aura[this.type])
        s.ellipse(0,0,this.radius,this.radius);
        s.pop();
}
}