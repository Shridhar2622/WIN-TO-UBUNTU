import { Vector,rand,map } from "./math.js";
const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const Mouse={
    x:canvas.width/2,
    y:canvas.height/2
}

window.addEventListener("mousemove",(e)=>{
        Mouse.x=e.x
        Mouse.y=e.y
})

class Mover{
    constructor(x,y)
    {
        this.pos=new Vector(x,y)
        this.velo=Vector.random2D()
        this.velo.mult(rand(0,3))
        this.acc
        this.resistence=new Vector(0.8,0.8);
    }
    
    show()
    {
        ctx.beginPath()
        ctx.arc(this.pos.x,this.pos.y,10,0,Math.PI*2)
        ctx.fillStyle = `rgba(100, 200, 90,0.3)`;
        ctx.fill();
    }
  update()
{
    const mouse = new Vector(Mouse.x, Mouse.y);
    this.acc=Vector.sub(mouse,this.pos)
    this.acc.setMag(0.3)
    this.velo.add(this.acc)
    //  this.velo.limit(20)
    this.pos.add(this.velo)
}

}

const movers=[]
for(let i=0;i<100;i++)
movers.push(new Mover(rand(0,canvas.width),rand(0,canvas.height)))


function animate()
{
    requestAnimationFrame(animate)
    ctx.clearRect(0,0,canvas.width,canvas.height)
    //ctx.clearRect(0,0,canvas.width,canvas.height )
    for(let i=0;i<movers.length;i++)
    {
    movers[i].show()
   movers[i].update()
    }
}

animate()