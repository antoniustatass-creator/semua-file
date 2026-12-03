class Karakter {
    constructor(nama, hp) {
        if (new.target === Karakter) {
            throw new Error("Karakter adalah kelas abstrak!");
        }
        this.nama = nama;
        this.hp = hp;
    }

    serang(target) {
        throw new Error("Metode serang() harus diimplementasikan!");
    }

    terimaDamage(jumlah) {
        this.hp = Math.max(0, this.hp - jumlah);
        console.log(
            `${this.nama} menerima ${jumlah} damage. Sisa HP: ${this.hp}`
        );
    }

    info() {
        console.log(
            `${this.constructor.name} - Nama: ${this.nama}, HP: ${this.hp}`
        );
    }
}

class Ksatria extends Karakter {
    serang(target) {
        console.log(`${this.nama} menyerang ${target.nama} dengan pedang!`);
        target.terimaDamage(15);
    }
}

class Penyihir extends Karakter {
    serang(target) {
        console.log(`${this.nama} menyerang ${target.nama} dengan sihir!`);
        target.terimaDamage(25);
    }
}

console.log("=== STUDI KASUS 1: RPG ===");

const ksatria3159 = new Ksatria("Arka3159", 100);
const penyihir3159 = new Penyihir("Luna3159", 90);
const ksatriaDua3159 = new Ksatria("Bima3159", 80);

ksatria3159.serang(penyihir3159);
penyihir3159.serang(ksatriaDua3159);
ksatriaDua3159.serang(ksatria3159);

console.log("\nInformasi semua karakter:");
ksatria3159.info();
penyihir3159.info();
ksatriaDua3159.info();

try {
    const karakter3159 = new Karakter("Uji3159", 50);
} catch (error) {
    console.log(`Error instansiasi: ${error.message}`);
}