const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
const romantisPhrases = ["I Love You ❤️", "Bahagia Terus", "Wish You All The Best", "Milikku ✨", "Sayang Banget"];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor(x, y, color) {
        this.x = x; this.y = y; this.color = color;
        this.velocity = { x: (Math.random() - 0.5) * 6, y: (Math.random() - 0.5) * 6 };
        this.alpha = 1;
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
    update() {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= 0.01;
    }
}

function createFirework(x, y) {
    const color = `hsl(${Math.random() * 360}, 70%, 60%)`;
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle(x, y, color));
    }
    
    const text = document.createElement('div');
    text.className = 'romantis-pop';
    text.innerText = romantisPhrases[Math.floor(Math.random() * romantisPhrases.length)];
    text.style.left = x + 'px';
    text.style.top = y + 'px';
    document.getElementById('floating-messages').appendChild(text);
    setTimeout(() => text.remove(), 2000);
}

function animate() {
    requestAnimationFrame(animate);
    ctx.fillStyle = 'rgba(10, 10, 10, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        if (p.alpha > 0) { p.update(); p.draw(); }
        else { particles.splice(i, 1); }
    });
}

function typeWriter(id, text, speed, callback) {
    let i = 0;
    const el = document.getElementById(id);
    function type() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

window.onload = () => {
    // Pastikan canvas menyesuaikan ukuran layar saat awal
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
};

function bukaKejutan() {
    const awal = document.getElementById('tampilan-awal');
    const utama = document.getElementById('konten-utama');
    const musik = document.getElementById('backsound'); // Ambil elemen musik

    if (awal && utama) {
        // Putar musik
        if (musik) {
            musik.play().catch(error => console.log("Musik gagal putar otomatis:", error));
        }

        awal.style.display = 'none';
        utama.classList.remove('hidden');
        
        animate();

        setInterval(() => {
            const x = Math.random() * canvas.width;
            const y = Math.random() * (canvas.height * 0.7);
            createFirework(x, y);
        }, 1000);

        typeWriter("typing-title", "Happy Birthday Sayang! 🎂", 100, () => {
            typeWriter("typing-body", "it's your special day. maaf ya tahun ini kita belum bisa ngerayain bareng karena LDR, tapi doa aku selalu buat kamu. makasih udah jadi orang baik, sehat selalu ya ganteng/cantikku...", 50);
        });
    }
}