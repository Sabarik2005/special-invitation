const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const successMsg = document.getElementById('successMsg');
const bgMusic = document.getElementById('bgMusic');
const muteBtn = document.getElementById('muteBtn');
const muteIcon = document.getElementById('muteIcon');

// No button evasion logic
noBtn.addEventListener('mouseover', () => {
    const padding = 100;
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - padding);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - padding);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${Math.max(padding, x)}px`;
    noBtn.style.top = `${Math.max(padding, y)}px`;
});

// Yes button celebration
yesBtn.addEventListener('click', () => {
    successMsg.classList.remove('hidden');
    
    // Confetti Explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }});
      confetti({...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }});
    }, 250);
});

// Audio Logic
let isMuted = true;
muteBtn.addEventListener('click', () => {
    if (isMuted) {
        bgMusic.play();
        muteIcon.innerText = "🔊";
    } else {
        bgMusic.pause();
        muteIcon.innerText = "🔇";
    }
    isMuted = !isMuted;
});