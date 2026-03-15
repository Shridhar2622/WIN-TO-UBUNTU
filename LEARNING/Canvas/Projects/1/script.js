import { Vector, rand } from "../../math.js";
import { Variables } from "./GLOBAL_VARIABLES.JS";
import { Body } from "./body.JS";
import { canvas, ctx } from "./Canvas.js";
import { Platform } from "./Platform.js";

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const width = canvas.width;
const height = canvas.height;

// platforms
const platform = new Platform(0, height, width, height);
const platform2 = new Platform(width, 0, width, height);

// mouse + bodies
const mouse = new Vector(0,0);
const bodies = [];

let SelectedBody = null;
let mouseClicked = false;

const gravity = new Vector(0,0.4);

// ---------------- MOUSE TRACK ----------------
window.addEventListener("mousemove",(e)=>{
    mouse.x = e.x;
    mouse.y = e.y;
});

// click = select OR create
window.addEventListener("mousedown",(e)=>{
    mouseClicked = true;

    // check if clicking existing body (top-most first)
    for(let i=bodies.length-1;i>=0;i--){
        if(bodies[i].pos.dist(mouse) < bodies[i].radius){
            SelectedBody = bodies[i];
            return;
        }
    }

    // otherwise create new body
    let mass = rand(10,50);
    bodies.push(new Body(e.x,e.y,mass));
});

window.addEventListener("mouseup",()=>{
    mouseClicked = false;
    SelectedBody = null;
});

// ---------------- ANIMATION LOOP ----------------
function animate(){
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,width,height);

    for(let i=0;i<bodies.length;i++){

        const body = bodies[i];

        // 🟢 dragging mode
        if(body === SelectedBody && mouseClicked){
            body.vel.x = 0;
            body.vel.y = 0;
            body.pos.x = mouse.x;
            body.pos.y = mouse.y;
            body.show();
            continue;
        }

        // gravity
        const force = gravity.copy().mult(body.mass);
        body.applyForce(force);

        body.update();

        // collisions
        Distance(platform,body);
        Distance(platform2,body);

        body.show();
    }

    platform.show();
    platform2.show();
}

animate();

//  COLLISION FUNCTION 
function Distance(platform, body){

    const x1 = platform.pos1.x;
    const y1 = platform.pos1.y;
    const x2 = platform.pos2.x;
    const y2 = platform.pos2.y;

    const x3 = body.pos.x;
    const y3 = body.pos.y;

    const Area = Math.abs(
        x1*(y2-y3)+
        x2*(y3-y1)+
        x3*(y1-y2)
    )/2;

    const base = Math.hypot(x2-x1,y2-y1);
    if(base===0) return;

    const distance = (2*Area)/base;

    if(distance < body.radius){

        const dx = x2-x1;
        const dy = y2-y1;

        let nx = -dy;
        let ny = dx;

        const len = Math.hypot(nx,ny);
        nx/=len;
        ny/=len;

        const toBodyX = x3-x1;
        const toBodyY = y3-y1;

        if(nx*toBodyX + ny*toBodyY < 0){
            nx*=-1;
            ny*=-1;
        }

        // push out of surface
        const overlap = body.radius-distance;
        body.pos.x += nx*overlap;
        body.pos.y += ny*overlap;

        const dot = body.vel.x*nx + body.vel.y*ny;

        // reflect only if moving INTO surface
        if(dot < 0){
            const restitution = 0.4;
            body.vel.x -= (1+restitution)*dot*nx;
            body.vel.y -= (1+restitution)*dot*ny;
        }

        // damping
        body.vel.mult(0.8);

        // kill micro jitter forever
        const speed = Math.hypot(body.vel.x,body.vel.y);
        if(speed < 0.2){
            body.vel.x = 0;
            body.vel.y = 0;
        }
    }
}
