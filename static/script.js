document.addEventListener("DOMContentLoaded", () => {
    const navButtons = document.querySelectorAll(".nav-btn");
    const newsCards = document.querySelectorAll(".news-card");
    const heroNews = document.querySelector(".hero-news");

    // 1. Filter Kategori Berita
    navButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // Hapus kelas active dari semua tombol
            navButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            const kategoriDipilih = button.getAttribute("data-kategori");

            // Filter Berita Utama
            if (kategoriDipilih === "Semua" || heroNews.getAttribute("data-kategori") === kategoriDipilih) {
                heroNews.style.display = "grid";
            } else {
                heroNews.style.display = "none";
            }

            // Filter Daftar Berita
            newsCards.forEach((card) => {
                const kategoriCard = card.getAttribute("data-kategori");
                if (kategoriDipilih === "Semua" || kategoriCard === kategoriDipilih) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 2. Modal Baca Selengkapnya
    const modal = document.getElementById("newsModal");
    const closeModal = document.getElementById("closeModal");
    const readButtons = document.querySelectorAll(".btn-baca");

    readButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            document.getElementById("modalJudul").textContent = btn.getAttribute("data-judul");
            document.getElementById("modalKategori").textContent = btn.getAttribute("data-kategori");
            document.getElementById("modalMeta").textContent = btn.getAttribute("data-meta");
            document.getElementById("modalGambar").src = btn.getAttribute("data-gambar");
            document.getElementById("modalIsi").textContent = btn.getAttribute("data-isi");

            modal.style.display = "block";
        });
    });

    // Tutup modal saat tombol X diklik
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Tutup modal saat area luar kotak diklik
    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});