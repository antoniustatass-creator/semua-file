class Sekolah_3159 {
    constructor(Nama_3159, Umur_3159) {
        this.Nama_3159 = Nama_3159;
        this.Umur_3159 = Umur_3159;
    }

    Info_3159() {
        console.log(`${this.Nama_3159} berumur ${this.Umur_3159}.`);
    }
}

class Siswa_3159 extends Sekolah_3159 {
    constructor(Nama_3159, Umur_3159, Jurusan_3159) {
        super(Nama_3159, Umur_3159);
        this.Jurusan_3159 = Jurusan_3159;
    }

    belajar_3159() {
        console.log(`${this.Nama_3159} merupakan siswa jurusan ${this.Jurusan_3159} yang sedang belajar.`);
    }
}

class Mahasiswa_3159 extends Siswa_3159 {
    constructor(Nama_3159, Umur_3159, Jurusan_3159, Universitas_3159) {
        super(Nama_3159, Umur_3159, Jurusan_3159);
        this.Universitas_3159 = Universitas_3159;
        }

    penelitian_3159() {
        console.log(`${this.Nama_3159} melakukan penelitian di ${this.Universitas_3159}.`);
    }
}

const siswa1 = new Siswa_3159("Andi", 17, "RPL");
const siswa2 = new Siswa_3159("Budi", 18, "TKJ");

const mahasiswa1 = new Mahasiswa_3159( "Citra", 20, "Informatika","Universitas Atma Jaya");
const mahasiswa2 = new Mahasiswa_3159("Doni",21,"Sistem Informasi","Universitas Atma Jaya");

console.log("=== Objek Siswa ===");
siswa1.Info_3159();
siswa1.belajar_3159();

console.log("");

siswa2.Info_3159();
siswa2.belajar_3159();

console.log("");

console.log("=== Mahasiswa 1 ===");
mahasiswa1.Info_3159();
mahasiswa1.belajar_3159();
mahasiswa1.penelitian_3159();

console.log("");

console.log("=== Mahasiswa 2 ===");
mahasiswa2.Info_3159();
mahasiswa2.belajar_3159();
mahasiswa2.penelitian_3159();
