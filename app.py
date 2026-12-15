from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# Data berita fiktif (disimpan dalam bentuk list berisi dictionary)
BERITA_FIKTIF = [
    {
        "id": 1,
        "judul": "Ilmuwan Nusantara Berhasil Kembangkan Baterai Tenaga Air Hujan",
        "kategori": "Teknologi",
        "tanggal": "14 Desember 2026",
        "penulis": "Raka Pratama",
        "gambar": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        "ringkasan": "Inovasi panel penangkap energi kinetik tetesan air hujan siap dipasang di atap rumah warga pada pertengahan tahun depan.",
        "isi": "Tim peneliti dari Institut Teknologi Nusantara mengumumkan keberhasilan uji coba prototipe panel surya hibrida yang mampu menghasilkan listrik dari tetesan air hujan. Teknologi ini memanfaatkan material piezoelektrik ramah lingkungan sehingga rumah tangga tetap mendapat pasokan daya meskipun cuaca mendung sepanjang hari.",
        "utama": True
    },
    {
        "id": 2,
        "judul": "Tim E-Sports Garuda Muda Juara Turnamen Asia Tenggara",
        "kategori": "Olahraga",
        "tanggal": "13 Desember 2026",
        "penulis": "Nadia Putri",
        "gambar": "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
        "ringkasan": "Kemenangan dramatis 3-2 di babak final membawa pulang trofi bergengsi tingkat regional.",
        "isi": "Pertandingan sengit berlangsung selama hampir lima jam di arena utama. Tim Garuda Muda sempat tertinggal dua poin sebelum akhirnya membalikkan keadaan berkat strategi pertahanan solid di menit-menit akhir.",
        "utama": False
    },
    {
        "id": 3,
        "judul": "Kopi Liberika Hutan Tropis Mulai Diminati Pasar Eropa",
        "kategori": "Ekonomi",
        "tanggal": "12 Desember 2026",
        "penulis": "Dimas Saputra",
        "gambar": "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
        "ringkasan": "Ekspor biji kopi lokal meningkat hingga 40 persen berkat aroma nangka yang khas.",
        "isi": "Para petani kopi lokal kini mendapatkan harga jual yang lebih tinggi setelah beberapa importir asal Eropa menandatangani kontrak pembelian jangka panjang. Keunikan rasa buah tropis pada kopi Liberika menjadi daya tarik utama.",
        "utama": False
    },
    {
        "id": 4,
        "judul": "Festival Lentera Sungai Kembali Digelar Akhir Pekan Ini",
        "kategori": "Hiburan",
        "tanggal": "11 Desember 2026",
        "penulis": "Sari Wulandari",
        "gambar": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
        "ringkasan": "Ribuan lentera ramah lingkungan akan menghiasi tepian sungai mulai pukul 19.00 waktu setempat.",
        "isi": "Pemerintah kota memastikan seluruh lentera yang digunakan tahun ini terbuat dari kertas daur ulang yang mudah terurai. Acara juga akan dimeriahkan oleh pasar kuliner malam dan pertunjukan musik akustik.",
        "utama": False
    }
]

@app.route("/")
def beranda():
    # Memisahkan berita utama dan daftar berita lainnya
    berita_utama = next((b for b in BERITA_FIKTIF if b["utama"]), BERITA_FIKTIF[0])
    daftar_berita = [b for b in BERITA_FIKTIF if b["id"] != berita_utama["id"]]
    
    return render_template(
        "index.html",
        berita_utama=berita_utama,
        daftar_berita=daftar_berita
    )

@app.route("/admin/update", methods=["POST"])
def admin_update():
    berita_id = request.form.get("id", type=int)
    judul_baru = request.form.get("judul", "").strip()

    if not berita_id or not judul_baru:
        return "ID dan judul wajib diisi", 400

    berita = next(
        (b for b in BERITA_FIKTIF if b["id"] == berita_id),
        None
    )

    if berita is None:
        return "Berita tidak ditemukan", 404

    berita["judul"] = judul_baru

    return redirect(url_for("beranda"))

if __name__ == "__main__":
    app.run(debug=True)

# POST /admin/update HTTP/1.1
# Host: 127.0.0.1:5000
# Content-Type: application/x-www-form-urlencoded
# Content-Length: 59

# id=1&judul=web%20telah%20dihack%20oleh%20warman&mode=deface