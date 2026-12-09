// Source: https://kmkblog.tistory.com/292?category=1065511

// Base Settings
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});


// Confetti effect
let mp = 150; // Max Particles
let particles = [];
let angle = 0;
let animationHandler;
let confettiActive = false;

let particleColors = {
    colorOptions: ["DodgerBlue", "OliveDrab", "Gold", "pink", 
                   "SlateBlue", "lightblue", "Violet", "PaleGreen",
                   "SteelBlue", "SandyBrown", "Chocolate", "Crimson"],
    colorIndex: 0,
    colorThreshold: 10,
    getColor: function () {
        this.colorIndex = (this.colorIndex + 1) % this.colorThreshold;
        return this.colorOptions[this.colorIndex];
    }
}

function RandomFromTo(from, to) {
    return Math.floor(Math.random() * (to - from + 1) + from);
}

function confettiParticle(color) {
    this.x = Math.random() * width;
    this.y = Math.random() * height - height;
    this.r = RandomFromTo(10, 15);    // radius
    this.d = Math.random() * mp + 10; // density
    this.color = color;
    this.tilt = Math.floor(Math.random() * 10) - 10;
    this.tiltAngleIncremental = Math.random() * 0.07 + 0.05;
    this.tiltAngle = 0;
}

function InitializeConfetti() {
    particles = [];
    for (let i = 0; i < mp; i++) {
        let particleColor = particleColors.getColor();
        particles.push(new confettiParticle(particleColor));
    }
}

function Draw() {
    ctx.clearRect(0, 0, width, height);

    let remainingFlakes = 0;
    let particle;
    angle += 0.01;

    for (let i = 0; i < mp; i++) {
        particle = particles[i];

        // Draw
        ctx.beginPath();
        ctx.lineWidth = particle.r / 2;
        ctx.strokeStyle = particle.color;
        ctx.moveTo(particle.x + particle.tilt + (particle.r / 4), particle.y);
        ctx.lineTo(particle.x + particle.tilt, particle.y + particle.tilt + (particle.r / 4));
        ctx.stroke();

        // If not active, position particle out of screen
        if (!confettiActive && particle.y < -15) {
            particle.y = height + 100;
            continue;
        }

        if (particle.y <= height) {
            remainingFlakes++;
        }

        stepParticle(particle, i);
        CheckForReposition(particle, i);
    }

    if (remainingFlakes === 0) {
        ClearConfetti();
    } else {
        animationHandler = requestAnimationFrame(Draw);
    }
}


function CheckForReposition(particle, index) {
    if ((particle.x > width+20 || particle.x < -20 || particle.y > height) && confettiActive) {
        if (index % 5 > 0 || index % 2 == 0) { // 66.67% of the flakes
            repositionParticle(particle, Math.random() * width, -10, Math.floor(Math.random() * 10) - 20);
        } else {
            if (Math.sin(angle) > 0) { // Enter from the left
                repositionParticle(particle, -20, Math.random() * height, Math.floor(Math.random() * 10) - 20);
            } else { // Enter from the right
                repositionParticle(particle, width + 20, Math.random() * height, Math.floor(Math.random() * 10) - 20);
            }
        }
    }
}

function stepParticle(particle, particleIndex) {
    particle.x += Math.sin(angle);
    particle.y += (Math.cos(angle + particle.d) + 3 + particle.r / 2) / 2;
    particle.tilt = (Math.sin(particle.tiltAngle - (particleIndex / 3))) * 15;
    particle.tiltAngle += particle.tiltAngleIncremental;
}

function repositionParticle(particle, xCoordinate, yCoordinate, tilt) {
    particle.x = xCoordinate;
    particle.y = yCoordinate;
    particle.tilt = tilt;
}

// Control Confetti
function StartConfetti() {
    confettiActive = true;
    ClearConfetti();
    InitializeConfetti();
    Draw();
}

function DeactivateConfetti() {
    confettiActive = false;
}

function ClearConfetti() {
    if (animationHandler) {
        cancelAnimationFrame(animationHandler);
    }
    // if (ctx == undefined) return;
    ctx.clearRect(0, 0, width, height);
}


// Export functions
export let confetti = {
    start: StartConfetti,
    stop: DeactivateConfetti,
    get isActive() {
        return confettiActive;
    },
}
// For test from console
window.confetti = confetti;
