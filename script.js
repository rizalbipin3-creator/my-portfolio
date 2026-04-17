// --- Loader Removal ---
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
            typeWriter(); // Start typing effect after load
        }, 500);
    }, 1500); // 1.5s simulated loading time
});

// --- Custom Cursor ---
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
});
document.addEventListener('mousedown', () => cursor.style.transform = 'scale(0.5)');
document.addEventListener('mouseup', () => cursor.style.transform = 'scale(1)');

// --- Matrix Rain Effect ---
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*<>~';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array.from({ length: columns }).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 33);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// --- Typing Effect ---
const textToType = "Gamer 🎮 | Content Creator | Future Ethical Hacker";
let i = 0;
const speed = 100; // Typing speed in ms

function typeWriter() {
    if (i < textToType.length) {
        document.getElementById("typing-text").innerHTML += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

// --- Background Music Toggle ---
const musicBtn = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i class="fas fa-music"></i> BGM: OFF';
        musicBtn.style.color = 'var(--neon-green)';
        musicBtn.style.borderColor = 'var(--neon-green)';
        musicBtn.style.boxShadow = 'none';
    } else {
        bgMusic.play().catch(e => console.log("Audio play blocked by browser:", e));
        musicBtn.innerHTML = '<i class="fas fa-music"></i> BGM: ON';
        musicBtn.style.color = 'var(--neon-blue)';
        musicBtn.style.borderColor = 'var(--neon-blue)';
        musicBtn.style.boxShadow = '0 0 10px var(--neon-blue)';
    }
    isPlaying = !isPlaying;
});