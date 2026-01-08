// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Form kontak
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    alert(`Pesan terkirim dari ${nama} (${email})! Terima kasih.`);
    this.reset();
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    document.querySelector('.navbar').style.background = window.scrollY > 100 ? '#2c3e50' : '#34495e';
});

// Stats counter animation (sederhana)
const stats = document.querySelectorAll('.stats div');
const animateStats = () => {
    stats.forEach(stat => stat.style.opacity = '1');
};
window.addEventListener('scroll', () => {
    if (window.scrollY > 1000) animateStats();
});
