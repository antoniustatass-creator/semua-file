class Ruangan {
    constructor(namaRuangan, kapasitas, fasilitas) {
        this.namaRuangan = namaRuangan;
        this.kapasitas = kapasitas;
        this.fasilitas = fasilitas;

    }

    gunakan() {
        console.log(`Ruangan ${this.namaRuangan} sedang digunakan`);
    }
    kosongkan(){
        console.log(`Ruangan ${this.namaRuangan} sudah dikosongkan`)
    }
}
const ruang1 = new Ruangan("Lab komputer A", 40, "Ac & Proyektor");
const ruang2 = new Ruangan ("Laboratorium A", 30, "Komputer & Proyektor")

ruang1.gunakan();
ruang2.kosongkan()