class Civitas {
    #idAkademik;
    constructor(idAkademik, nama) {
        this.#idAkademik = idAkademik;
        this.nama = nama;
    }
    kegiatanHarian() {
        console.log("Melakukan aktivitas umum di area kampus.");
    }
}
class Dosen extends Civitas {
    constructor(idAkademik, nama) {
        super(idAkademik, nama);
    }
    kegiatanHarian() {
        console.log(`Dosen ${this.nama} sedang mengajar kelas Pemrograman Berorientasi Objek.`);
    }
}
class Mahasiswa extends Civitas {
    constructor(idAkademik, nama) {
        super(idAkademik, nama);
    }
    kegiatanHarian() {
        console.log(`Mahasiswa ${this.nama} sedang mengerjakan tugas praktikum di laboratorium.`);
    }
}
const dosen1 = new Dosen("NIK113554", "Budi Santoso, S.Kom, M.Cs.");
const mahasiswa1 = new Mahasiswa("NPM251713535", "Afreeza");
console.log("=== Bagian 2: Hierarki Civitas ===");
dosen1.kegiatanHarian();
mahasiswa1.kegiatanHarian();