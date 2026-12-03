class PustakaRS {
    #kodeBrankas;
    constructor(judulBuku, penerbitBuku, kodeBrankas) {
        this.judulBuku = judulBuku;
        this.penerbitBuku = penerbitBuku;
        this.#kodeBrankas = kodeBrankas;
        this._statusPinjam = 'Tersedia';
    }

    pinjamBuku3159() {
        this._statusPinjam = 'Dipinjam';
        console.log(`[PERPUSTAKAAN] Buku ${this.judulBuku} berhasil dipinjam.`);
    }

    kembalikanBuku3159() {
        this._statusPinjam = 'Tersedia';
        console.log(`[PERPUSTAKAAN] Buku ${this.judulBuku} berhasil dikembalikan.`);
    }

    getKodeBrankas3159() {
        return this.#kodeBrankas;
    }

    infoBukuDasar3159() {
        return `Judul: ${this.judulBuku} | Penerbit: ${this.penerbitBuku}`;
    }
}

class BukuLangka extends PustakaRS {
    constructor(judulBuku, penerbitBuku, kodeBrankas, tahunTerbit) {
        super(judulBuku, penerbitBuku, kodeBrankas);
        this.tahunTerbit = tahunTerbit;
    }

    hitungUmurBuku3159() {
        const tahunSekarang = 2026;
        return tahunSekarang - this.tahunTerbit;
    }

    cetakLaporanPustaka3159() {
        console.log("\n=== LAPORAN KOLEKSI BUKU LANGKA ===");
        console.log(this.infoBukuDasar3159());
        console.log(`Tahun Terbit: ${this.tahunTerbit} | Usia Koleksi: ${this.hitungUmurBuku3159()} Tahun`);
        console.log(`Status Buku: ${this._statusPinjam}`);
        console.log(`Kode Brankas: ${this.getKodeBrankas3159()}`);
    }
}

const bukuLangka3159 = new BukuLangka("Kenyataan Indonesia","Penerima Nasib Buruk","AVC-666", 1025);
bukuLangka3159.pinjamBuku3159();
bukuLangka3159.cetakLaporanPustaka3159();
console.log("\n=== PENGEMBALIAN BUKU ===");
bukuLangka3159.kembalikanBuku3159();
bukuLangka3159.cetakLaporanPustaka3159();