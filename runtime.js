class Karyawan {
    tugas() {
        console.log("Karyawan melaksanakan tugas.");
    }
}

class Dosen extends Karyawan {
    tugas() {
        console.log("Dosen mengajar dan membimbing mahasiswa.");
    }
}

class Satpam extends Karyawan {
    tugas() {
        console.log("Satpam menjaga keamanan kampus.");
    }
}

function tampilkanTugas(karyawan) {
    karyawan.tugas();
}

const dosen = new Dosen();
const satpam = new Satpam();

tampilkanTugas(dosen);
tampilkanTugas(satpam)

class memasak {
    pelajaran() {
        console.log("Kelas Memasak ")

    }
}

class tatas {
    hobi() {
        console.log(" kesukaan")

    }
}

function tampilkanHobi(tatas) {
    hobi () {
        
    }

}