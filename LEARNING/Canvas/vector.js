import { Vector,rand,map } from "./math.js";

let mouse={
    x:undefined,
    y:undefined
};

window.addEventListener("mousemove",(e)=>{
    mouse.x=e.x;
    mouse.y=e.y;
});

const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');

canvas.width = 900
canvas.height = 600;


 

function animate(){
    requestAnimationFrame(animate);

    // clear correctly in centered system
   // ctx.clearRect(-canvas.width/2, -canvas.height/2, canvas.width, canvas.height);

    // convert mouse → centered coordinates
    const mousePos = new Vector(
        mouse.x ,
        mouse.y 
    );

    // direction from center → mouse
    const v = mousePos
    const magnitude = mousePos.mag()

    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(v.x,v.y);
    ctx.strokeStyle="rgba(255,255,255,0.2)";
    ctx.lineWidth=3;
    ctx.stroke();
}

animate();
