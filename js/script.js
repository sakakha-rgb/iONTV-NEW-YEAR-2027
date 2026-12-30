
// Particles.js Configuration
particlesJS("particles-js", {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: "#FFD700"
        },
        shape: {
            type: "circle",
            stroke: {
                width: 0,
                color: "#000000"
            }
        },
        opacity: {
            value: 0.5,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#FFD700",
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },
            onclick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            repulse: {
                distance: 100,
                duration: 0.4
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});

// Update Frame with Name and Designation
function updateFrame() {
    const name = document.getElementById('nameInput').value || 'আপনার নাম';
    const designation = document.getElementById('designationInput').value || 'আপনার পদবি';

    document.getElementById('personName').textContent = name;
    document.getElementById('personDesignation').textContent = designation;

    // Add animation effect
    const overlay = document.getElementById('overlayContent');
    overlay.style.animation = 'none';
    setTimeout(() => {
        overlay.style.animation = 'slideUp 0.8s ease forwards';
    }, 10);

    // Show success message
    showToast('নাম ও পদবি আপডেট হয়েছে!');
}

// Download Frame
function downloadFrame() {
    const frameContainer = document.querySelector('.frame-container');

    html2canvas(frameContainer, {
        useCORS: true,
        scale: 2,
        backgroundColor: null
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'ion-tv-newyear-2027.png';
        link.href = canvas.toDataURL('image/png');
        link.click();

        showToast('ফ্রেম ডাউনলোড হয়েছে!');
    });
}

// Share Functions
function shareToFacebook() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('আমার নতুন বছরের শুভেচ্ছা! #IONTV #HappyNewYear2027');
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank');
}

function shareToWhatsApp() {
    const text = encodeURIComponent('আমার নতুন বছরের শুভেচ্ছা! #IONTV #HappyNewYear2027');
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function shareToTwitter() {
    const text = encodeURIComponent('আমার নতুন বছরের শুভেচ্ছা! #IONTV #HappyNewYear2027');
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
}

// Open Customizer
function openCustomizer() {
    const modal = new bootstrap.Modal(document.getElementById('customizeModal'));
    modal.show();
}

// Apply Customization
function applyCustomization() {
    const textColor = document.getElementById('textColor').value;
    const fontSize = document.getElementById('fontSize').value;
    const position = document.getElementById('textPosition').value;

    const nameEl = document.getElementById('personName');
    const desigEl = document.getElementById('personDesignation');

    nameEl.style.color = textColor;
    desigEl.style.color = textColor;
    nameEl.style.fontSize = fontSize + 'px';

    const overlay = document.querySelector('.frame-overlay');
    if (position === 'top') {
        overlay.style.top = '0';
        overlay.style.bottom = 'auto';
        overlay.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 50%, transparent 100%)';
    } else if (position === 'center') {
        overlay.style.top = '50%';
        overlay.style.bottom = 'auto';
        overlay.style.transform = 'translateY(-50%)';
        overlay.style.background = 'rgba(0,0,0,0.7)';
    } else {
        overlay.style.top = 'auto';
        overlay.style.bottom = '0';
        overlay.style.transform = 'none';
        overlay.style.background = 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 50%, transparent 100%)';
    }

    bootstrap.Modal.getInstance(document.getElementById('customizeModal')).hide();
    showToast('কাস্টমাইজেশন প্রয়োগ হয়েছে!');
}

// Toast Notification
function showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Add toast styles dynamically
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    .toast-notification {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
        color: #000;
        padding: 15px 25px;
        border-radius: 50px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
        transform: translateX(400px);
        transition: transform 0.3s ease;
        z-index: 9999;
    }

    .toast-notification.show {
        transform: translateX(0);
    }

    .toast-notification i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(toastStyles);

// Auto-update on input change
document.getElementById('nameInput').addEventListener('input', updateFrame);
document.getElementById('designationInput').addEventListener('input', updateFrame);

// Initialize with animation
window.addEventListener('load', () => {
    document.getElementById('overlayContent').style.animation = 'slideUp 0.8s ease forwards';
});
