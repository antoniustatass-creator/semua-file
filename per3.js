class Sekolah_3308 {
    constructor(Nama_3308, Umur_3308) {
        this.Nama_3308 = Nama_3308;
        this.Umur_3308 = Umur_3308;
    }

    Info_3308() {
        console.log("Nama: " + this.Nama_3308);
        console.log("Umur: " + this.Umur_3308);
    }
}

class Siswa_3308 extends Sekolah_3308 {
    constructor(Nama_3308, Umur_3308, Jurusan_3308) {
        super(Nama_3308, Umur_3308);
        this.Jurusan_3308 = Jurusan_3308;
    }

    belajar_3308() {
        console.log(this.Nama_3308 + " sedang belajar " + this.Jurusan_3308);
    }
}

class Mahasiswa_3308 extends Siswa_3308 {
    constructor(Nama_3308, Umur_3308, Jurusan_3308, Universitas_3308) {
        super(Nama_3308, Umur_3308, Jurusan_3308);
        this.Universitas_3308 = Universitas_3308;
    }

    penelitian_3308() {
        console.log(this.Nama_3308 + " sedang melakukan penelitian di " + this.Universitas_3308);
    }
}


let siswa1 = new Siswa_3308("Andi", 17, "RPL");
let siswa2 = new Siswa_3308("Budi", 18, "TKJ");

console.log("=== Siswa 1 ===");
siswa1.Info_3308();
siswa1.belajar_3308();

console.log("=== Siswa 2 ===");
siswa2.Info_3308();
siswa2.belajar_3308();


// Objek Mahasiswa
let mahasiswa1 = new Mahasiswa_3308(
    "Citra",
    20,
    "Informatika",
    "Universitas Atma Jaya"
);

let mahasiswa2 = new Mahasiswa_3308(
    "Doni",
    21,
    "Sistem Informasi",
    "Universitas Atma Jaya"
);

console.log("=== Mahasiswa 1 ===");
mahasiswa1.Info_3308();
mahasiswa1.belajar_3308();
mahasiswa1.penelitian_3308();

console.log("=== Mahasiswa 2 ===");
mahasiswa2.Info_3308();
mahasiswa2.belajar_3308();
mahasiswa2.penelitian_3308();