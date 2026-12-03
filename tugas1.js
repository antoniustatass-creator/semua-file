class Produk {
    constructor(nama, harga) {
        if (new.target === Produk) {
            throw new Error("Produk adalah kelas abstrak!");
        }

        this.nama = nama;
        this.harga = harga;
    }

    hitungDiskon() {
        throw new Error(
            "Metode hitungDiskon() harus diimplementasikan!"
        );
    }

    hargaAkhir() {
        return this.harga - this.hitungDiskon();
    }

    getInfo() {
        const diskon = this.hitungDiskon();

        const formatRupiah = (angka) =>
            "Rp" + angka.toLocaleString("id-ID");

        return `${this.nama}: ${formatRupiah(this.harga)} - ${formatRupiah(diskon)} = ${formatRupiah(this.hargaAkhir())}`;
    }
}

class Elektronik extends Produk {
    hitungDiskon() {
        return this.harga * 0.10;
    }
}

class Pakaian extends Produk {
    hitungDiskon() {
        return this.harga * 0.25;
    }
}

const produk1 = new Elektronik("Laptop", 8000000);
const produk2 = new Pakaian("Jaket", 400000);

console.log(produk1.getInfo());
console.log(produk2.getInfo());

try {
    const produk3 = new Produk("Barang", 50000);
} catch (error) {
    console.log("Error: " + error.message);
}