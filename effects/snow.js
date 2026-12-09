// Source: https://gurtn.tistory.com/195

// Base Settings
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});


// Snow effect
let snowActive = false;
let animationHandler;

const flakes = Array.from({ length: 150 }, () => {
    const baseOpacity = Math.random() * 0.7 + 0.3;
    return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3 + 1, // radius
        speedX: Math.random() * 0.5,
        speedY: Math.random() * 1.5 + 0.5,
        baseOpacity: baseOpacity,
        opacity: baseOpacity
    };
});

function draw() {
    ctx.clearRect(0, 0, width, height);

    let visibleFlakes = 0;

    for (const flake of flakes) {
        // Setting opacity
        if (!snowActive) {
            flake.opacity = Math.max(0, flake.opacity - 0.1);
        }
        if ((flake.opacity < flake.baseOpacity) && snowActive) {
            flake.opacity = Math.min(flake.baseOpacity, flake.opacity + 0.01);
        }

        if (flake.opacity <= 0) continue;
        visibleFlakes++;

        // Draw
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        // Move
        flake.x += flake.speedX;
        flake.y += flake.speedY;

        // Reposition
        if (flake.y > height) {
            flake.y = -flake.r;
            flake.x = Math.random() * width;
        }
        if (flake.x - flake.r > width) flake.x = -flake.r;
        if (flake.x + flake.r < 0) flake.x = width + flake.r;
    }

    // Loop
    if (snowActive || visibleFlakes > 0) {
        animationHandler = requestAnimationFrame(draw);
    } else {
        ctx.clearRect(0, 0, width, height);
        cancelAnimationFrame(animationHandler);
    }
}


// Export functions
export let snow = {
    start: function (fadeIn = false) {
        if (!snowActive) {
            snowActive = true;

            if (fadeIn) {
                for (const flake of flakes) {
                    flake.opacity = 0;
                }
            }
            
            draw();
        }
    },
    stop: function () {
        snowActive = false;
    },
    get isActive() {
        return snowActive;
    },
};
// For test from console
window.snow = snow;
