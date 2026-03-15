import { Vector } from "./math.js";

const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const width = canvas.width;
const height = canvas.height;

// ---------- mouse ----------
let mouseDown = false;
window.addEventListener("mousedown", ()=> mouseDown = true);
window.addEventListener("mouseup", ()=> mouseDown = false);

// ---------- mover ----------
class Mover {
    constructor(x, y, m){
        this.pos = new Vector(x,y);
        this.vel = new Vector(0,0);
        this.acc = new Vector(0,0);
        this.mass = m;
        this.r = Math.sqrt(this.mass) * 10;
    }

    applyForce(force){
        const f = force.copy().div(this.mass); // F/m
        this.acc.add(f);
    }

    edges(){
        if(this.pos.y >= height - this.r){
            this.pos.y = height - this.r;
            this.vel.y *= -1;
        }

        if(this.pos.x >= width - this.r){
            this.pos.x = width - this.r;
            this.vel.x *= -1;
        }
        else if(this.pos.x <= this.r){
            this.pos.x = this.r;
            this.vel.x *= -1;
        }
    }

    update(){
        this.vel.add(this.acc);
        this.pos.add(this.vel);
        this.acc.mult(0);   // reset acceleration
    }

    show(){
        ctx.beginPath();
        ctx.arc(this.pos.x,this.pos.y,this.r,0,Math.PI*2);
        ctx.strokeStyle="white";
        ctx.lineWidth=2;
        ctx.fillStyle="rgba(255,255,255,0.4)";
        ctx.fill();
        ctx.stroke();
    }
}

// ---------- create movers ----------
const moverA = new Mover(width*0.3, height*0.5, 2);
const moverB = new Mover(width*0.7, height*0.5, 4);

// ---------- animation ----------
function animate(){
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,width,height);

    const gravity = new Vector(0,0.2);

    // weight = gravity * mass
    const weightA = gravity.copy().mult(moverA.mass);
    const weightB = gravity.copy().mult(moverB.mass);

    moverA.applyForce(weightA);
    moverB.applyForce(weightB);

    if(mouseDown){
        const wind = new Vector(0.1,0);
        moverA.applyForce(wind);
        moverB.applyForce(wind);
    }

    moverA.update();
    moverA.edges();
    moverA.show();

    moverB.update();
    moverB.edges();
    moverB.show();
}

animate();
