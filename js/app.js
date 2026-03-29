// ============================================
// NETFLIX CLONE - APP.JS
// ============================================
// File ini ngatur semua interactivity halaman

console.log('Netflix Clone App Loaded! 🎬');

// Tunggu DOM loaded baru jalanin script
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. NAVBAR SCROLL EFFECT
    // ==========================================
    // Fungsi: Navbar transparan di awal, jadi hitam pas di-scroll
    
    const navbar = document.getElementById('navbar');
    
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled', 'bg-black');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.remove('navbar-scrolled', 'bg-black');
            navbar.classList.add('bg-transparent');
        }
    }
    
    // Pasang event listener untuk scroll
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Panggil sekali di awal biar sesuai posisi
    handleNavbarScroll();

    // ==========================================
    // 2. EMAIL VALIDATION (Basic)
    // ==========================================
    // Fungsi: Cek format email pas klik "Get Started"
    
    const emailInput = document.querySelector('input[type="email"]');
    const getStartedBtn = document.querySelector('button:contains("Get Started")') || 
                          document.querySelector('button.bg-red-600');
    
    if (getStartedBtn && emailInput) {
        getStartedBtn.addEventListener('click', (e) => {
            const email = emailInput.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!email || !emailRegex.test(email)) {
                e.preventDefault();
                emailInput.style.borderColor = '#e50914';
                emailInput.placeholder = 'Please enter a valid email';
                
                // Shake animation
                emailInput.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    emailInput.style.animation = '';
                }, 500);
            } else {
                alert('Welcome to Netflix! (Demo only)');
            }
        });
    }

    // ==========================================
    // 4. FAQ ACCORDION (Tugas #3)
    // ==========================================
    // Fungsi: Klik pertanyaan → buka jawaban, klik lagi → tutup
    
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach((question) => {
        question.addEventListener('click', () => {
            // Ambil elemen-elemen terkait
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const icon = question.querySelector('.faq-icon');
            
            // Cek apakah ini lagi aktif (terbuka)
            const isActive = answer.style.maxHeight && answer.style.maxHeight !== '0px';
            
            // Tutup SEMUA FAQ yang lain dulu (optional: kalau mau 1 buka aja)
            document.querySelectorAll('.faq-answer').forEach((otherAnswer) => {
                otherAnswer.style.maxHeight = '0px';
                otherAnswer.parentElement.querySelector('.faq-icon').style.transform = 'rotate(0deg)';
            });
            
            // Toggle yang diklik
            if (!isActive) {
                // Buka: set max-height ke scrollHeight (tinggi asli konten)
                answer.style.maxHeight = answer.scrollHeight + 'px';
                // Rotate icon jadi X (45 derajat)
                icon.style.transform = 'rotate(45deg)';
            } else {
                // Tutup: set max-height ke 0
                answer.style.maxHeight = '0px';
                // Rotate icon balik ke +
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });

    // ==========================================
    // 5. MOVIE CONTENT ROWS (Tugas #5)
    // ==========================================
    
    // Data film sementara (nanti bisa ganti API TMDB)
    const movieData = {
        trending: [
            { title: "Stranger Things", img: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg", rating: "98% Match", year: "2022" },
            { title: "The Witcher", img: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg", rating: "95% Match", year: "2021" },
            { title: "Wednesday", img: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg", rating: "97% Match", year: "2022" },
            { title: "Money Heist", img: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg", rating: "94% Match", year: "2021" },
            { title: "Squid Game", img: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg", rating: "96% Match", year: "2021" },
            { title: "Black Mirror", img: "https://image.tmdb.org/t/p/w500/5UaYsGZOFhjFDwQh6GuLjjA1WlF.jpg", rating: "93% Match", year: "2023" },
            { title: "You", img: "https://image.tmdb.org/t/p/w500/7c6wMRYqdvJk9wEfzI8ZzM7lW7L.jpg", rating: "91% Match", year: "2023" },
            { title: "Dark", img: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJZH5rO7OIaJEe.jpg", rating: "99% Match", year: "2020" }
        ],
        top10: [
            { title: "Extraction 2", img: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg", rating: "96% Match", rank: 1 },
            { title: "Murder Mystery 2", img: "https://image.tmdb.org/t/p/w500/s1VzVhXlqsevi8zeCMG9A16nEUf.jpg", rating: "94% Match", rank: 2 },
            { title: "The Mother", img: "https://image.tmdb.org/t/p/w500/vnRthEZz16Q9VWcP5homkHxyHoy.jpg", rating: "95% Match", rank: 3 },
            { title: "Luther", img: "https://image.tmdb.org/t/p/w500/cHkqxZ9w1X8z3rW2W3rP7W7Z9w.jpg", rating: "92% Match", rank: 4 },
            { title: "Glass Onion", img: "https://image.tmdb.org/t/p/w500/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg", rating: "97% Match", rank: 5 },
            { title: "Red Notice", img: "https://image.tmdb.org/t/p/w500/wdE6woaNfE3sfBJh7lUWjJmQ2lA.jpg", rating: "93% Match", rank: 6 },
            { title: "Don't Look Up", img: "https://image.tmdb.org/t/p/w500/th4E1yqsE8DGpA3Li8zfHHxx8F4.jpg", rating: "91% Match", rank: 7 },
            { title: "The Gray Man", img: "https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpAAzVr.jpg", rating: "90% Match", rank: 8 }
        ],
        new: [
            { title: "Beef", img: "https://image.tmdb.org/t/p/w500/7c6wMRYqdvJk9wEfzI8ZzM7lW7L.jpg", rating: "98% Match", year: "2023" },
            { title: "The Night Agent", img: "https://image.tmdb.org/t/p/w500/bA2k5G4yC6y9j8a7k5G4yC6y9j8.jpg", rating: "96% Match", year: "2023" },
            { title: "You Season 4", img: "https://image.tmdb.org/t/p/w500/7c6wMRYqdvJk9wEfzI8ZzM7lW7L.jpg", rating: "94% Match", year: "2023" },
            { title: "Shadow and Bone", img: "https://image.tmdb.org/t/p/w500/9r4kF5R4x9r4kF5R4x9r4kF5R4x.jpg", rating: "93% Match", year: "2023" },
            { title: "The Witcher S3", img: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg", rating: "95% Match", year: "2023" },
            { title: "Queen Charlotte", img: "https://image.tmdb.org/t/p/w500/5UaYsGZOFhjFDwQh6GuLjjA1WlF.jpg", rating: "97% Match", year: "2023" },
            { title: "XOKitty", img: "https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpAAzVr.jpg", rating: "92% Match", year: "2023" },
            { title: "Ginny & Georgia", img: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJZH5rO7OIaJEe.jpg", rating: "91% Match", year: "2023" }
        ],
        action: [
            { title: "Extraction", img: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg", rating: "95% Match", year: "2020" },
            { title: "6 Underground", img: "https://image.tmdb.org/t/p/w500/lnWkyG3LLgbbrIEeyl5mK5VRFe4.jpg", rating: "92% Match", year: "2019" },
            { title: "Spenser Confidential", img: "https://image.tmdb.org/t/p/w500/r1x5JGpyqZU8PYhbsgUuGnMmQ3z.jpg", rating: "90% Match", year: "2020" },
            { title: "The Old Guard", img: "https://image.tmdb.org/t/p/w500/cjr4NWURcVN3gW5FlHeabgBHLrY.jpg", rating: "94% Match", year: "2020" },
            { title: "Project Power", img: "https://image.tmdb.org/t/p/w500/2Y9Y8g0vFgRm3jZ3J5Y4Z9Z9Z9Z.jpg", rating: "91% Match", year: "2020" },
            { title: "Triple Frontier", img: "https://image.tmdb.org/t/p/w500/aL2j5P5z3y5L7X8z9Z0z1Z2z3Z4.jpg", rating: "93% Match", year: "2019" },
            { title: "Bright", img: "https://image.tmdb.org/t/p/w500/7h4zXV7r3k7R3z5Z5Z5Z5Z5Z5Z5.jpg", rating: "89% Match", year: "2017" },
            { title: "Polar", img: "https://image.tmdb.org/t/p/w500/2Y9Y8g0vFgRm3jZ3J5Y4Z9Z9Z9Z.jpg", rating: "88% Match", year: "2019" }
        ]
    };

    // Fungsi buat generate movie card HTML
    function createMovieCard(movie, isTop10 = false) {
        const rankBadge = isTop10 ? `<div class="top-badge">${movie.rank}</div>` : '';
        
        return `
            <div class="movie-card group">
                ${rankBadge}
                <img src="${movie.img}" alt="${movie.title}" loading="lazy">
                <div class="movie-info">
                    <div class="movie-actions">
                        <button class="action-btn play">
                            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                        </button>
                        <button class="action-btn">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                        </button>
                        <button class="action-btn">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                    <div class="movie-meta">${movie.rating}</div>
                    <div class="movie-title">${movie.title}</div>
                    <div class="text-xs text-gray-400 mt-1">${movie.year || '2023'} • TV-MA</div>
                </div>
            </div>
        `;
    }

    // Fungsi buat render row
    function renderMovieRow(containerId, movies, isTop10 = false) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = movies.map(movie => createMovieCard(movie, isTop10)).join('');
    }

    // Render semua rows
    renderMovieRow('trending-row', movieData.trending);
    renderMovieRow('top10-row', movieData.top10, true);
    renderMovieRow('new-row', movieData.new);
    renderMovieRow('action-row', movieData.action);

    // ==========================================
    // 6. CAROUSEL NAVIGATION (Tugas #5 bonus)
    // ==========================================
    
    // Tambahin tombol prev/next buat tiap row
    document.querySelectorAll('.movie-row').forEach(row => {
        const container = row.querySelector('.movie-container');
        
        // Tombol Previous
        const prevBtn = document.createElement('button');
        prevBtn.className = 'row-nav prev';
        prevBtn.innerHTML = '<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>';
        prevBtn.onclick = () => {
            container.scrollBy({ left: -container.clientWidth * 0.8, behavior: 'smooth' });
        };
        
        // Tombol Next
        const nextBtn = document.createElement('button');
        nextBtn.className = 'row-nav next';
        nextBtn.innerHTML = '<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>';
        nextBtn.onclick = () => {
            container.scrollBy({ left: container.clientWidth * 0.8, behavior: 'smooth' });
        };
        
        row.style.position = 'relative';
        row.appendChild(prevBtn);
        row.appendChild(nextBtn);
    });

    console.log('Movie rows rendered! 🎬');
    
    // ==========================================
    // PLACEHOLDER: Fungsi-fungsi berikutnya
    // ==========================================
    
    // TODO: FAQ Accordion (Tugas #13)
    // TODO: Movie Carousel (Tugas #17-20)
    // TODO: API Integration (Tugas #21)
    
    console.log('All event listeners attached! ✅');
});

// ==========================================
// UTILITY: Shake Animation CSS (inject via JS)
// ==========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

    // ==========================================
    // 3. SCROLL REVEAL ANIMATION (Tugas #2)
    // ==========================================
    // Fungsi: Elemen muncul dengan animasi pas di-scroll ke
    
    const revealElements = document.querySelectorAll('section');
    
    function revealOnScroll() {
        revealElements.forEach((element) => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150; // Trigger 150px sebelum masuk viewport
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('reveal', 'active');
            }
        });
    }
    
    // Panggil pas load & pas scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Panggil sekali di awal