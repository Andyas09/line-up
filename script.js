const items = document.querySelectorAll('.carousel-item');
let currentIndex = 0;

// fungsi cek gap sesuai ukuran layar
function getGap() {
  if (window.innerWidth <= 480) return 100; // HP kecil
  if (window.innerWidth <= 768) return 150; // tablet
  return 190; // desktop
}

function updateCarousel() {
  const gap = getGap(); // pakai gap dinamis
  items.forEach((item, index) => {
    const offset = index - currentIndex; 
    const isActive = index === currentIndex;

    // Efek depth
    const translateX = offset * gap;
    const scale = isActive ? 1 : 0.85;
    const rotateY = isActive ? 0 : offset > 0 ? -15 : 15; // miring ke dalam
    const opacity = isActive ? 1 : 0.6;

    item.style.transform = `translate(${translateX}px, -50%) scale(${scale}) rotateY(${rotateY}deg)`;
    item.style.opacity = opacity;
    item.style.zIndex = 100 - Math.abs(offset);

    // Shadow beda
    if (isActive) {
      item.style.boxShadow = "0 15px 30px rgba(0,0,0,0.3)";
    } else {
      item.style.boxShadow = "0 5px 15px rgba(0,0,0,0.15)";
    }
  });
}

// Klik item → geser jadi aktif
items.forEach((item, index) => {
  item.addEventListener('click', () => {
    currentIndex = index;
    updateCarousel();
  });
});

// Re-render saat resize layar
window.addEventListener("resize", updateCarousel);

// Inisialisasi
updateCarousel();
