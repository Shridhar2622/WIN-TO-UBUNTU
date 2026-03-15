import { Vector } from "../../math.js";
import { Variables } from "./GLOBAL_VARIABLES.JS";
import { canvas,ctx } from "./Canvas.js";

export class Body{
    constructor(x,y,mass)
    {
        this.pos=new Vector(x,y)
        this.mass=mass
        this.radius = Math.sqrt(this.mass)*Variables.Radius || 5;
        this.acc=new Vector(0,0)
        this.vel=new Vector(0,0)
    }

    // drag(mouseX1,mouseY1){
    //     const mousePos=new Vector(mouseX1,mouseY1);
    //     const dir=Vector.sub(mousePos,this.pos).normalize().mult(0.4);
    //     this.applyForce(dir)
    // }

    applyForce(force){
        let f= force.copy().div(this.mass)
        this.acc.add(f)
    }
    show(){
        ctx.beginPath()
        ctx.arc(this.pos.x,this.pos.y,this.radius,0,Math.PI*2)
        ctx.fillStyle="yellow"
        ctx.fill()
    }

    update(){
        this.pos.add(this.vel)
        this.vel.add(this.acc)
        this.acc.setMag(0)
    }
}


