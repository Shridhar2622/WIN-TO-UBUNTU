const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');
const jump = document.getElementsByClassName("button")[0]
canvas.width = 900;
canvas.height = 700;
//event listner
jump.addEventListener("click", () => {
    for (let i = 0; i < bodies.length; i++) {
        bodies[i].jump();
    }
})

window.addEventListener("keydown",(e)=>{
    console.log(e.key)
    if(e.key=='ArrowRight'){
        bodies.forEach(body=>{
            body.velocityX+=0.4
        })
    }
    if(e.key=='ArrowLeft'){
        bodies.forEach(body=>{
            body.velocityX-=0.4
        })
    }
    if(e.key=='ArrowUp'){
        bodies.forEach(body=>{
            body.velocityY-=2
        })
    }
     if(e.key=='ArrowDown'){
        bodies.forEach(body=>{
            body.velocityY+=2
        })
    }
})


let mouse = {
    x: 0,
    y: 0
};

canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();

    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;

    bodies.push(new Body(mouse.x,mouse.y,12,20  ))
});

class Body {
    constructor(x, y, m, radius) {
        this.x = x;
        this.y = y;
        this.m = m
        this.radius = radius
        this.velocityX = 0;
        this.velocityY = 2;
        this.gravityX = 0.5 ;
        this.gravityY = 0.4;
        this.resistence = 0.99
        this.onGround = false;
        this.friction = 0.95;
        this.wallSide = "right"
    }
    jump() {
        if (this.wallSide == "right") {
            this.gravityX=0.9;
            this.velocityX -= this.gravityX;
            
        }
        if (this.wallSide == "left") {
            this.gravityX=0.9;
            this.velocityX += this.gravityX;
        }
        this.velocityY = -12;  // strong upward force
        this.onGround = false
    }
    draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = "black"
        ctx.lineWidth = 6
        ctx.stroke()
        ctx.fillStyle = "rgb(100,200,90)"
        ctx.fill()
    }
    update() {
        this.velocityY += this.gravityY;
        this.y += this.velocityY;
        this.x+=this.velocityX
        if (this.y > canvas.height - this.radius) {
            this.y = canvas.height - this.radius;
            if (this.gravityY == 0) {
                this.velocityY = -this.velocityY * this.resistence;
            } else {
                this.velocityY = -this.velocityY * this.resistence;
                if (Math.abs(this.velocityY) < 0.5) {
                    this.velocityY = 0;
                    this.onGround = true;
                } else {
                    this.onGround = false;
                }
            }

        }
        if (this.x > canvas.width - this.radius) {
            this.velocityX *= -1
            this.wallSide = "right"
        }
        if (this.x < this.radius) {
            this.velocityX *= -1;
            this.wallSide = "left"
        }
        if (this.y < this.radius) {
            this.y = this.radius;
            this.velocityY = -this.velocityY * this.resistence;
        }
        if (this.onGround) {
            this.velocityX *= this.friction;
        }

    }
}
const bodies = []
for (let i = 0; i < 1; i++) {
    let radius = Math.random() * 20
    let x = Math.random() * canvas.width - radius
    let y = Math.random() * canvas.height - radius
    let mass = Math.random() * 20
    bodies.push(new Body(x, y, mass, 90))
}
function animate() {
    requestAnimationFrame(animate)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < bodies.length; i++) {
        bodies[i].draw()
        bodies[i].update()
    }
}
animate();
