import { Vector } from "../../math.js";
import { canvas,ctx } from "./Canvas.js";

export class Platform{
    constructor(x1,y1,x2,y2)
    {
        this.pos1=new Vector(x1,y1)
        this.pos2=new Vector(x2,y2)
    }

    show(){
        ctx.beginPath()
        ctx.moveTo(this.pos1.x,this.pos1.y)
        ctx.lineTo(this.pos2.x,this.pos2.y)
        ctx.strokeStyle="white"
        ctx.lineWidth=3
        ctx.stroke()
    }
}