// Animasi partikel hati saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
  // Buat partikel hati
  setInterval(createHeartParticle, 500);
});

function createHeartParticle() {
  const heart = document.createElement('div');
  heart.className = 'heart-particle';
  heart.innerHTML = ['❤️', '💕', '💗', '💓', '💖'][Math.floor(Math.random() * 5)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.top = '100%';
  heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
  heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
  
  document.body.appendChild(heart);
  
  // Hapus setelah animasi selesai
  setTimeout(() => {
    heart.remove();
  }, 4000);
}

// Efek hover untuk semua link
document.querySelectorAll('a').forEach(link => {
  link.addEventListener('mouseenter', function(e) {
    this.style.transform = 'scale(1.05)';
  });
  
  link.addEventListener('mouseleave', function(e) {
    this.style.transform = 'scale(1)';
  });
});

// Efek parallax untuk sparkle
document.addEventListener('mousemove', function(e) {
  const sparkle = document.querySelector('.sparkle');
  if (sparkle) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    sparkle.style.backgroundPosition = `${x * 50}px ${y * 50}px`;
  }
});

// Animasi smooth scroll untuk semua link
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Efek typing untuk judul (optional)
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Jika ada elemen dengan class "typewriter"
document.querySelectorAll('.typewriter').forEach(el => {
  const text = el.innerHTML;
  typeWriter(el, text, 100);
});

