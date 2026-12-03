class HewanKonservasi {
    #koordinatGPS;

    constructor(namaHewan, zonaHabitat, koordinatGPS) {
        this.namaHewan = namaHewan;
        this.zonaHabitat = zonaHabitat;
        this.#koordinatGPS = koordinatGPS;
        this._statusKesehatan = 'Sehat';
    }

    mulaiKarantina3159() {
        this._statusKesehatan = 'Dalam Karantina Medis';
        console.log(`[KONSERVASI] ${this.namaHewan} sedang menjalani karantina.`);
    }

    lepaskanKeHabitat3159() {
        this._statusKesehatan = 'Dilepasliarkan / Sehat';
        console.log(`[KONSERVASI] ${this.namaHewan} telah kembali ke habitatnya.`);
    }

    getGPS3159() {
        return this.#koordinatGPS;
    }

    infoHewanDasar3159() {  
        return `Nama Hewan: ${this.namaHewan} | Zona Habitat: ${this.zonaHabitat}`;
    }
}

class Mamalia extends HewanKonservasi {
    constructor(namaHewan, zonaHabitat, koordinatGPS, jenisBulu) {
        super(namaHewan, zonaHabitat, koordinatGPS);
        this.jenisBulu = jenisBulu;
    }

    cekJenisBulu3159() {
        return this.jenisBulu;
    }
}

class Reptil extends HewanKonservasi {
    constructor(namaHewan, zonaHabitat, koordinatGPS, panjangTubuh) {
        super(namaHewan, zonaHabitat, koordinatGPS);
        this.panjangTubuh = panjangTubuh;
    }

    cekPanjangReptil3159() {
        return `${this.panjangTubuh} Meter`;
    }
}

class HarimauSumatera extends Mamalia {
    constructor(namaHewan, zonaHabitat, koordinatGPS, jenisBulu, jumlahBelang) {
        super(namaHewan, zonaHabitat, koordinatGPS, jenisBulu);
        this.jumlahBelang = jumlahBelang;
    }

    analisisPredator3159() {
        return "Predator Puncak Hutan";
    }

    infoLengkap3159() {
        console.log("\n===== DATA HARIMAU SUMATERA =====");
        console.log(this.infoHewanDasar3159());
        console.log(`Jenis Bulu: ${this.cekJenisBulu3159()}`);
        console.log(`Jumlah Belang: ${this.jumlahBelang} | Status Predator: ${this.analisisPredator3159()}`);
        console.log(`Kondisi: ${this._statusKesehatan}`);
        console.log(`GPS Tracking: ${this.getGPS3159()}`);
    }
}

class BuayaMuara extends Reptil {
    constructor(namaHewan, zonaHabitat, koordinatGPS, panjangTubuh, kekuatanGigitan) {
        super(namaHewan, zonaHabitat, koordinatGPS, panjangTubuh);
        this.kekuatanGigitan = kekuatanGigitan;
    }

    analisisAmfibi3159() {
        return "Predator Air Dominan";
    }

    infoLengkap3159() {
        console.log("\n===== DATA BUAYA MUARA =====");
        console.log(this.infoHewanDasar3159());
        console.log(`Panjang Tubuh: ${this.cekPanjangReptil3159()}`);
        console.log(`Kekuatan Gigitan: ${this.kekuatanGigitan} PSI | Status: ${this.analisisAmfibi3159()}`);
        console.log(`Kondisi: ${this._statusKesehatan}`);
        console.log(`GPS Tracking: ${this.getGPS3159()}`);
    }
}

const harimau3159 = new HarimauSumatera(
    "Bara",
    "Zona Hutan 07",
    "GPS#-2.120, 113.450",
    "Loreng Coklat Pekat",
    95
);

const buaya3159 = new BuayaMuara(
    "Guntur",
    "Zona Rawa 02",
    "GPS#-1.245, 104.775",
    4.8,
    3200
);

console.log("\n===== MONITORING HABITAT & KESEHATAN =====");

console.log(
    `Kondisi Awal ${harimau3159.namaHewan}: ${harimau3159._statusKesehatan}`
);

console.log(
    `Kondisi Awal ${buaya3159.namaHewan}: ${buaya3159._statusKesehatan}`
);

console.log("---------------------------------------------");

harimau3159.mulaiKarantina3159();
buaya3159.lepaskanKeHabitat3159();

console.log("---------------------------------------------");
console.log("===== HASIL PEMANTAUAN TERBARU =====");

harimau3159.infoLengkap3159();

console.log("");

buaya3159.infoLengkap3159();