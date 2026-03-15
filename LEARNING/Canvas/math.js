/* =========================
   BASIC UTILS
========================= */

export function map(value, inMin, inMax, outMin, outMax, clamp = false) {
    const v = (value - inMin) / (inMax - inMin) * (outMax - outMin) + outMin;
    if (!clamp) return v;
    return Math.min(outMax, Math.max(outMin, v));
}

export const lerp = (a, b, t) => a + (b - a) * t;

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export const rand = (min, max) => Math.random() * (max - min) + min;

export const randInt = (min, max) => Math.floor(rand(min, max + 1));

export const degToRad = d => d * Math.PI / 180;
export const radToDeg = r => r * 180 / Math.PI;


/* =========================
   VECTOR CLASS (p5-style)
========================= */

export class Vector {

    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    copy() { return new Vector(this.x, this.y); }

    set(x, y) { this.x = x; this.y = y; return this; }

    add(v) { this.x += v.x; this.y += v.y; return this; }

    sub(v) { this.x -= v.x; this.y -= v.y; return this; }

    mult(n) { this.x *= n; this.y *= n; return this; }

    div(n) { this.x /= n; this.y /= n; return this; }

    mag() { return Math.hypot(this.x, this.y); }

    normalize() {
        const m = this.mag();
        if (m !== 0) { this.div(m); }
        return this;
    }

    limit(max) {
        if (this.mag() > max) {
            this.normalize().mult(max);
        }
        return this;
    }

    heading() {
        return Math.atan2(this.y, this.x);
    }
    randomize2D(mag = 1) {
        const angle = Math.random() * Math.PI * 2;
        this.x = Math.cos(angle) * mag;
        this.y = Math.sin(angle) * mag;
        return this;
    }

    rotate(a) {
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const x = this.x * cos - this.y * sin;
        const y = this.x * sin + this.y * cos;
        this.x = x; this.y = y;
        return this;
    }
    setMag(n){
    return this.normalize().mult(n);
}

    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    cross(v) {
        return this.x * v.y - this.y * v.x; // 2D scalar cross
    }

    dist(v) {
        return Math.hypot(this.x - v.x, this.y - v.y);
    }

    static add(a, b) { return new Vector(a.x + b.x, a.y + b.y); }
    static sub(a, b) { return new Vector(a.x - b.x, a.y - b.y); }
    static mult(v, n) { return new Vector(v.x * n, v.y * n); }
    static div(v, n) { return new Vector(v.x / n, v.y / n); }
    static dot(a, b) { return a.x * b.x + a.y * b.y; }
    static cross(a, b) { return a.x * b.y - a.y * b.x; }
    static random2D(mag = 1) {
        const angle = Math.random() * Math.PI * 2;
        return new Vector(Math.cos(angle) * mag, Math.sin(angle) * mag);
    }

    static fromAngle(angle, mag = 1) {
        return new Vector(Math.cos(angle) * mag, Math.sin(angle) * mag);
    }

}


/* =========================
   SIMPLE NOISE (fallback)
   deterministic smooth noise
========================= */

// lightweight pseudo smooth noise
export function smoothNoise(x, y = 0) {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return n - Math.floor(n);
}
