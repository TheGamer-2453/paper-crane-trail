const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const instructions = document.getElementById('instructions');

let width, height;
let cranes = [];

let mouse = { x: -1000, y: -1000, vx: 0, vy: 0};
let lastMouse = {x: -1000, y: -1000};
let distAccumulator = 0;

function resize() {
    width = canvas.width = windows.innerWidth;
    height = canvas.height = windows.innerHeight;
}

windows.addEventListener('resize', resize);
resize();

class Crane {
    constructor(x, y, vx, vy, speed) {
        this.x = x;
        this.y = y;

        const scatter = speed > 15 ? (speed / 5) : 1;
        this.vx = (vx * 0.2) + (Math.random() - 0.5) * scatter;
        this.vy = (vy * 0.2) + (Math.random() - 0.5) * scatter;

        this.maxLife = Math.random() * 80 + 60;
        this.life = this.maxLife;
        this.size = Math.random() * 0.6 + 0.4;

        this.flapSpeed = (Math.random() * 0.1 + 0.05) + (speed * 0.002);
        this.flapPhase = Math.random() * Math.PI * 2;

        this.angle = Math.atan2(this.vy, this.vx);
    }

    update() {
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.x += this.vx;
        this.y += this.vy;

        this.angle = Math.atan2(this.vy, this.vx);

        this.flapPhase += this.flapSpeed;
        this.life--;
    }

    draw(ctx) {
        const
    }
}