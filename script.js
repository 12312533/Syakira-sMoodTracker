document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LOGIKA FASE MENSTRUASI (REVISI FINAL: Hari ke-1 Manual pada 10 Des) ---
    
    const startDate = new Date('2025-12-10T00:00:00'); 
    const today = new Date();
    
    // Atur tanggal hari ini ke tengah malam untuk perhitungan hari yang konsisten
    today.setHours(0, 0, 0, 0); 
    
    // Hitung selisih hari
    const diffTime = today.getTime() - startDate.getTime();
    let currentDay = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    const phaseDuration = 5; 
    
    // Jika tanggal hari ini adalah 10 Desember, paksa Hari ke-1
    if (today.toDateString() === startDate.toDateString()) {
        currentDay = 1;
    } else if (currentDay > phaseDuration) {
        // Jika siklus sudah lewat 5 hari, tampilkan Hari ke-5 (fase selesai)
        currentDay = phaseDuration; 
    } else if (currentDay < 1) {
        // Jika dibuka sebelum 10 Des (harusnya tidak terjadi)
        currentDay = 1;
    }

    // Update Teks dan Progress Bar
    document.getElementById('day-counter').textContent = `Hari ke-${currentDay} / ${phaseDuration}`;
    
    const percentage = (currentDay / phaseDuration) * 100;
    const progressBar = document.getElementById('menstruation-progress');
    progressBar.style.width = `${percentage}%`;


    // --- 2. LOGIKA INPUT GAMBAR (Dihapus) & 3. MUSIC PLAYER (Dihapus) ---
    // Logika interaktif untuk upload gambar dan musik dihapus karena sudah menjadi input statis developer di HTML.

    // --- Bonus: Ganti Emoji Animasi berdasarkan hari ---
    const emojiDisplay = document.querySelector('.emoji-animation');
    if (currentDay === 1) {
        emojiDisplay.textContent = '😴'; // Hari pertama: Paling butuh istirahat
    } else if (currentDay <= 3) {
        emojiDisplay.textContent = '😔'; // Masih terasa berat
    } else if (currentDay === 4) {
        emojiDisplay.textContent = '🛌'; // Mulai membaik
    } else { // Hari ke-5
        emojiDisplay.textContent = '🥳'; // Fase selesai, mood naik!
    }
});