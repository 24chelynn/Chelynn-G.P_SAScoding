document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const navLinks = document.querySelectorAll('.mobile-nav a');
    const productCards = document.querySelectorAll('.product-card');

    // 1. Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        // Toggle (tampilkan/sembunyikan) menu mobile
        mobileNav.classList.toggle('active');

        // Ganti ikon burger menjadi close (X)
        const icon = menuToggle.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // 2. Tutup Mobile Menu saat link diklik (Scroll ke section)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            // Kembalikan ikon menjadi burger
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 3. Product Hover/Click Animation (Simulasi Add to Cart feedback)
    productCards.forEach(card => {
        const button = card.querySelector('.add-to-cart');
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Tambahkan kelas untuk efek feedback
            button.textContent = 'ADDED!';
            button.style.backgroundColor = 'var(--secondary-color)';
            button.style.transform = 'scale(1.1)';

            // Kembalikan ke normal setelah 1 detik
            setTimeout(() => {
                button.textContent = 'Add to Cart';
                button.style.backgroundColor = 'var(--primary-color)';
                button.style.transform = 'scale(1)';
            }, 1000);
        });
    });

    // 4. Hero Content Fade In (Optional, sudah dihandle CSS, tapi ini contoh JS)
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        // Hapus kelas 'hidden' jika sebelumnya ditambahkan di CSS
        // Atau biarkan CSS Animation yang bekerja
    }
});