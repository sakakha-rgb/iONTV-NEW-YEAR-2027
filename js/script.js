// Canvas Setup
const canvas = document.getElementById('poster');
const ctx = canvas.getContext('2d');
const W = 1080, H = 1350;

// Empty frame coordinates (from analysis)
const FRAME_X = 277, FRAME_Y = 679;
const FRAME_W = 520, FRAME_H = 471;

// State
let userPhoto = null;
let textColor = '#FFD700';

// Load frame image
const frame = new Image();
frame.src = 'images/frame.png';

// DOM Elements
const photoInput = document.getElementById('photo');
const zoom = document.getElementById('zoom');
const xpos = document.getElementById('xpos');
const ypos = document.getElementById('ypos');
const nameInput = document.getElementById('personName');
const desigInput = document.getElementById('personDesignation');
const zoomVal = document.getElementById('zoomVal');

// Draw Function
function draw() {
    ctx.clearRect(0, 0, W, H);
    
    // Draw background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, W, H);
    
    // Draw user photo clipped to frame area
    if (userPhoto) {
        ctx.save();
        
        // Create rounded rectangle clip
        const radius = 20;
        ctx.beginPath();
        ctx.roundRect(FRAME_X, FRAME_Y, FRAME_W, FRAME_H, radius);
        ctx.clip();
        
        // Calculate scale to fill frame
        const scaleX = FRAME_W / userPhoto.width;
        const scaleY = FRAME_H / userPhoto.height;
        let scale = Math.max(scaleX, scaleY) * (zoom.value / 100);
        
        const dw = userPhoto.width * scale;
        const dh = userPhoto.height * scale;
        const dx = FRAME_X + (FRAME_W - dw) / 2 + Number(xpos.value);
        const dy = FRAME_Y + (FRAME_H - dh) / 2 + Number(ypos.value);
        
        ctx.drawImage(userPhoto, dx, dy, dw, dh);
        ctx.restore();
    }
    
    // Draw frame on top
    if (frame.complete && frame.naturalWidth) {
        ctx.drawImage(frame, 0, 0, W, H);
    }
    
    // Draw name and designation
    const name = nameInput.value.trim();
    const desig = desigInput.value.trim();
    
    if (name || desig) {
        ctx.save();
        ctx.textAlign = 'center';
        
        // Background for text
        const textY = 1250;
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(100, textY - 60, W - 200, 120);
        
        // Name
        if (name) {
            ctx.font = 'bold 48px "Hind Siliguri", sans-serif';
            ctx.fillStyle = textColor;
            ctx.shadowColor = 'rgba(0,0,0,0.8)';
            ctx.shadowBlur = 10;
            ctx.fillText(name, W/2, textY);
        }
        
        // Designation
        if (desig) {
            ctx.font = '32px "Hind Siliguri", sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 5;
            ctx.fillText(desig, W/2, textY + 50);
        }
        
        ctx.restore();
    }
    
    // Update zoom display
    zoomVal.textContent = zoom.value + '%';
}

// Event Listeners
frame.onload = draw;

photoInput.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        alert('অনুগ্রহ করে একটি ছবি নির্বাচন করুন।');
        return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
        userPhoto = img;
        URL.revokeObjectURL(url);
        draw();
    };
    img.onerror = () => {
        URL.revokeObjectURL(url);
        alert('ছবিটি খোলা যায়নি।');
    };
    img.src = url;
});

[zoom, xpos, ypos].forEach(el => el.addEventListener('input', draw));
[nameInput, desigInput].forEach(el => el.addEventListener('input', draw));

// Text Color
function setTextColor(color, btn) {
    textColor = color;
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    draw();
}

// Download
document.getElementById('download').addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = 'ion-tv-newyear-2027.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
});

// Reset
document.getElementById('reset').addEventListener('click', () => {
    zoom.value = 100;
    xpos.value = 0;
    ypos.value = 0;
    nameInput.value = '';
    desigInput.value = '';
    userPhoto = null;
    photoInput.value = '';
    draw();
});

// Particles
if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
        particles: {
            number: { value: 60, density: { enable: true, value_area: 800 } },
            color: { value: '#FFD700' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: '#FFD700', opacity: 0.3, width: 1 },
            move: { enable: true, speed: 2 }
        }
    });
}

// Initial draw
draw();
