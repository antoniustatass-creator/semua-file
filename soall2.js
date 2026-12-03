class Lagu {
    constructor(judul, penyanyi, durasi) {
        this.judul = judul;
        this.penyanyi = penyanyi;
        this.durasi = durasi;
    }
}

class Playlist {
    constructor(namaPlaylist) {
        this.namaPlaylist = namaPlaylist;
        this.daftarLagu = [];
    }

    tambahLagu(lagu) {
        this.daftarLagu.push(lagu);
    }

    static hitungTotalDurasi(playlist) {
        let total = 0;
        for (let i = 0; i < playlist.daftarLagu.length; i++) {
            total += playlist.daftarLagu[i].durasi;
        }
        return total;
    }

    static cariLaguTerpanjang(playlist) {
        if (playlist.daftarLagu.length === 0) return null;
        let terpanjang = playlist.daftarLagu[0];
        for (let i = 1; i < playlist.daftarLagu.length; i++) {
            if (playlist.daftarLagu[i].durasi > terpanjang.durasi) {
                terpanjang = playlist.daftarLagu[i];
            }
        }
        return terpanjang;
    }
}

const playlist1 = new Playlist("Sehat Sehat Dunia");

const lagu1 = new Lagu("Wildflower", "Lius", 800);
const lagu2 = new Lagu("Melangkah", "Galang", 185);
const lagu3 = new Lagu("Dan Bandung", "Bima", 240);

playlist1.tambahLagu(lagu1);
playlist1.tambahLagu(lagu2);
playlist1.tambahLagu(lagu3);

console.log(`Playlist: ${playlist1.namaPlaylist}`);
console.log(`Total durasi: ${Playlist.hitungTotalDurasi(playlist1)} detik`);
const laguMax = Playlist.cariLaguTerpanjang(playlist1);
console.log(`Lagu terpanjang: ${laguMax.judul} - ${laguMax.penyanyi} (${laguMax.durasi} detik)`);