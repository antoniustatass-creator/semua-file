
class Mobil {
    bergerak(tujuan) {
        console.log("Mobil melaju di jalan raya menuju: " + tujuan);
    }
}

class KapalFeri {
    bergerak(tujuan) {
        console.log("Kapal feri berlayar menyeberangi laut menuju: " + tujuan);
    }
}

function berangkatkanArmada(kendaraan, tujuan) {
    kendaraan.bergerak(tujuan);
}

const mobil = new Mobil();
const kapalFeri = new KapalFeri();

berangkatkanArmada(mobil, "Solo");
berangkatkanArmada(kapalFeri, "Bali");
