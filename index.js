import { snow } from './effects/snow.js';
import { confetti } from './effects/confetti.js';


const MOTD_URL = 'https://gist.githubusercontent.com/KeuHeum/755c54e7b5a12019f7c32f9883d9a39b/raw/MOTD.txt';

const motdEl = document.getElementById('motd');
const clockCardEl = document.getElementById('clock-card');
const dateEl = document.getElementById('date');
const timeEl = document.getElementById('time');

let manualOverride = null;


clockCardEl.addEventListener('click', () => {
    if (manualOverride == null) {
        manualOverride = !isConfettiTime();
    } else {
        manualOverride = !manualOverride;
    }
    syncEffects();
});


async function loadMotd() {
    const response = await fetch(`${MOTD_URL}?t=${Date.now()}`); // For bypass cache.
    if (!response.ok) return;

    const message = (await response.text()).trim();
    if (message) {
        motdEl.textContent = message;
    }
}

function isConfettiTime(now = new Date()) {
    const currentSeconds = now.getHours()*3600
                           + now.getMinutes()*60
                           + now.getSeconds();


    // Return true every 00:00:00 ~ 00:03:00
    // OR return manualOverride
    if (manualOverride !== null) {
        return manualOverride;
    } else {
        return currentSeconds <= 3*60;
    }
}

function syncEffects(now = new Date()) {
    const shouldShowConfetti = isConfettiTime(now);

    if (shouldShowConfetti) {
        if (snow.isActive) snow.stop();
        if (!confetti.isActive) confetti.start();
    } else {
        if (!snow.isActive) {
            if (confetti.isActive) {
                snow.start(true);
            } else {
                snow.start();
            }
        };
        if (confetti.isActive) confetti.stop();
    }
}

function loop() {
    const now = new Date();

    // Update Date
    const year  = String(now.getFullYear()).padStart(2,'0');
    const month = String(now.getMonth()+1).padStart(2,'0');
    const day   = String(now.getDate()).padStart(2,'0');
    dateEl.innerText = `${year}-${month}-${day}`;

    // Update Time
    const hour  = String(now.getHours()).padStart(2,'0');
    const min   = String(now.getMinutes()).padStart(2,'0');
    const sec   = String(now.getSeconds()).padStart(2,'0');
    timeEl.innerText = `${hour}:${min}:${sec}`;

    // Synchronize Effects
    syncEffects();

    // Loop every 1 seconds
    let msUntilNextSecond = 1000 - new Date().getMilliseconds();
    setTimeout(loop, msUntilNextSecond);
}

// Initial runs
loadMotd();
loop();
