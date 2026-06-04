const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const instructions = document.getElementById('instructions');

let width, height;
let cranes = [];


let mouse = { x: -1000, y: -1000, vx: 0, vy: 0 };
let lastMouse = { x: -1000, y: -1000 };
let distAccumulator = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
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
        const alpha = Math.max(0, this.life / this.maxLife);
        const flap = Math.sin(this.flapPhase); 
        
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.scale(this.size, this.size);

        ctx.fillStyle = `rgba(240, 245, 255, ${alpha * 0.8})`;
        ctx.strokeStyle = `rgba(200, 210, 230, ${alpha})`;
        ctx.lineWidth = 1.5;

        

        
        ctx.beginPath();
        ctx.moveTo(0, 0); 
        ctx.lineTo(-8, -4); 
        ctx.lineTo(4, -18 * flap); 
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-8, -4);
        ctx.lineTo(4, 18 * flap); 
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        
        ctx.beginPath();
        ctx.moveTo(-18, -8); 
        ctx.lineTo(-5, 0);   
        ctx.lineTo(10, 0);   
        ctx.lineTo(16, -7);  
        ctx.lineTo(10, -4);  
        ctx.lineTo(-8, -4); 
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.restore();
    }
}

function handleMouseMove(e) {
    instructions.style.opacity = '0'; 
    
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    if (lastMouse.x === -1000) {
        lastMouse.x = mouse.x;
        lastMouse.y = mouse.y;
        return;
    }

    const dx = mouse.x - lastMouse.x;
    const dy = mouse.y - lastMouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    mouse.vx = dx;
    mouse.vy = dy;

    distAccumulator += dist;


    if (dist > 15) {

        const count = Math.min(Math.floor(dist / 10), 8); 
        for (let i = 0; i < count; i++) {
            cranes.push(new Crane(mouse.x, mouse.y, mouse.vx, mouse.vy, dist));
        }
        distAccumulator = 0;
    } else if (distAccumulator > 30) {
    
        cranes.push(new Crane(mouse.x, mouse.y, mouse.vx, mouse.vy, dist));
        distAccumulator = 0;
    }

    lastMouse.x = mouse.x;
    lastMouse.y = mouse.y;
}

window.addEventListener('mousemove', handleMouseMove);


window.addEventListener('touchmove', (e) => {
    handleMouseMove(e.touches[0]);
});

function animate() {

    ctx.clearRect(0, 0, width, height);


    for (let i = cranes.length - 1; i >= 0; i--) {
        const c = cranes[i];
        c.update();
        c.draw(ctx);

        if (c.life <= 0) {
            cranes.splice(i, 1);
        }
    }


    mouse.vx *= 0.9;
    mouse.vy *= 0.9;

    requestAnimationFrame(animate);
}


animate();