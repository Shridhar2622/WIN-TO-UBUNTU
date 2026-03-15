const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const mouse = {
    x: undefined,
    y: undefined
};

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Circle Object
function Circle(x, y, radius, speed, alpha) {
    this.x = x;
    this.y = y;
    this.baseRadius = radius;
    this.radius = radius;
    this.alpha = alpha;

    let angle = Math.random() * Math.PI * 2;
    this.dx = Math.cos(angle) * speed;
    this.dy = Math.sin(angle) * speed;

    this.update = function () {

        // Bounce
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.dx = -this.dx;
        }

        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
            this.dy = -this.dy;
        }

        // Move
        this.x += this.dx;
        this.y += this.dy;

        // Mouse Interaction (Circular Distance)
        if (mouse.x !== undefined && mouse.y !== undefined) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            let targetRadius = this.baseRadius;

            if (distance < 80) {
                targetRadius = 50;
            }

            // Smooth easing toward target
            this.radius += (targetRadius - this.radius) * 0.1;
        }
    };

    this.draw = function () {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100, 200, 90, ${this.alpha})`;
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.stroke();
    };
}

// Create Circles
const circles = [];

for (let i = 0; i < 100; i++) {
    let radius = Math.random() * 20 + 5;
    let x = Math.random() * (canvas.width - radius * 2) + radius;
    let y = Math.random() * (canvas.height - radius * 2) + radius;
    let speed = Math.random() * 3 + 1;  // controlled speed
    let alpha = Math.random() * 0.8 + 0.2;

    circles.push(new Circle(x, y, radius, speed, alpha));
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < circles.length; i++) {
        circles[i].update();
        circles[i].draw();
    }
}

animate();
