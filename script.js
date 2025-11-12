let birthdayMusic = null;
        let isMusicPlaying = false;

        // Fungsi untuk membuat musik birthday
        function createBirthdayMusic() {
            if (!birthdayMusic) {
                birthdayMusic = new Audio('creep.mp3');
                birthdayMusic.volume = 0.5;
            }
            
            if (!isMusicPlaying) {
                birthdayMusic.play().catch(e => {
                    console.log('Audio tidak bisa diputar:', e);
                    alert('Pastikan file musik sudah ada di folder yang sama!');
                });
                isMusicPlaying = true;
                
                // Musik akan berhenti otomatis setelah selesai
                birthdayMusic.onended = () => {
                    isMusicPlaying = false;
                };
            } else {
                // Jika musik sedang play, restart dari awal
                birthdayMusic.currentTime = 0;
                birthdayMusic.play();
            }
        }
        
        // Fungsi untuk membuat confetti
        function createConfetti() {
            const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf', '#ffd3b6', '#ffaaa5', '#667eea', '#764ba2'];
            
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 3 + 's';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                document.body.appendChild(confetti);
                
                // Hapus confetti setelah animasi selesai
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }
        }

        // Fungsi celebrate ketika button diklik
        function celebrate() {
            // Putar musik
            createBirthdayMusic();
            
            // Buat confetti
            createConfetti();
            
            // Ubah teks button
            const btn = document.querySelector('.btn-celebrate');
            const originalText = btn.innerHTML;
            btn.innerHTML = '🎊 Happy Birthday Nayla! Semoga Mikha sadar! 😆';
            btn.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
            
            // Kembalikan teks setelah 3 detik
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            }, 3000);
            
            // Tambahkan efek shake pada container
            const container = document.querySelector('.container');
            container.style.animation = 'none';
            setTimeout(() => {
                container.style.animation = 'shake 0.5s';
            }, 10);
        }

        // Tambahkan animasi shake
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-10px); }
                75% { transform: translateX(10px); }
            }
        `;
        document.head.appendChild(style);

        // Auto confetti saat halaman dimuat
        window.addEventListener('load', () => {
            setTimeout(() => {
                createConfetti();
            }, 500);
        });

        // Easter egg: Double click pada age number
        document.querySelector('.age').addEventListener('dblclick', () => {
            alert('20 tahun dan masih single karena Mikha! Tapi gapapa, life goes on! 🤪💪');
        });