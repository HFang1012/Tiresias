class Block{
    constructor(x,y,type){
        this.x = x;
        this.y = y;
        this.sizer = 80;
        this.size = 0;
        this.cap = 3;
        this.type = type;
        this.alive = true;
    }
    work(){
        for(let block of blocks){
            if(block!=this){
            let dis = dist(block.x,block.y,this.x,this.y)
            if(dis<=block.size/2+this.size/2){
                this.x+=(block.x-this.x)/30;
                this.y+=(block.y-this.y)/30;
            }
        }
    }
        this.size+=(this.sizer-this.size)/10;
        let su = 0;
        for(let soul of souls){
            let dis = dist(this.x,this.y,soul.x,soul.y);
if(dis<=this.size/2+soul.radius){
    if(su<=this.cap){
    su++;
    soul.xvel+=(this.x-soul.x)/30;
    soul.yvel+=(this.y-soul.y)/30;
    }
}
if(dis<=this.size/2+soul.radius+15){
     if(su>this.cap){
        let ver = createVector(this.x-soul.x,this.y-soul.y);
        ver.normalize();
        ver.mult((this.size/2+15-dis)/3);
        soul.xvel-=ver.x;
        soul.yvel-=ver.y;
     }
}
        }
    }
}