import { Vector, rand } from "../../math.js";
import { Variables } from "./GLOBAL_VARIABLES.JS";
import { Body } from "./body.JS";
import { canvas, ctx } from "./Canvas.js";
import { Platform } from "./Platform.js";

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const width = canvas.width;
const height = canvas.height;


// ---------------- ANIMATION LOOP ----------------
function animate(){
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,width,height);
}

animate();