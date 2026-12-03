
class AlatTulis3159 {
    constructor(nama) {
        this.nama = nama;
    }

    fungsi3159() {
        console.log(`Fungsi dari ${this.nama}`);
    }
}

class Pensil3159 extends AlatTulis3159 {
    constructor(nama) {
        super(nama);
    }

    fungsi3159() {
        console.log("Pensil dipakai untuk menggambar sketsa");
    }
}

class Pulpen3159 extends AlatTulis3159 {
    constructor(nama) {
        super(nama);
    }

    fungsi3159() {
        console.log("Pulpen dipakai untuk menulis dengan tinta");
    }
}

class Penghapus3159 extends AlatTulis3159 {
    constructor(nama) {
        super(nama);
    }

    fungsi3159() {
        console.log("Penghapus dipakai untuk menghapus tulisan pensil");
    }
}

function tampilkanFungsiAlat3159(alatTulis) {
    alatTulis.fungsi3159();
}

const pensil3159 = new Pensil3159("Pensil");
const pulpen3159 = new Pulpen3159("Pulpen");
const penghapus3159 = new Penghapus3159("Penghapus");

tampilkanFungsiAlat3159(pensil3159);
tampilkanFungsiAlat3159(pulpen3159);
tampilkanFungsiAlat3159(penghapus3159);
