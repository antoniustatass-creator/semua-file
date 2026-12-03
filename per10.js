class Ruangan {
    constructor(nama, panjang, lebar) {
        this.nama = nama;
        this.panjang = panjang;
        this.lebar = lebar;
    }
}
class Rumah { 
    constructor(alamat) {
        this.alamat =  alamat;
        this.daftarRuangan = [];
    }

    tambahRuangan(nama, panjang, lebar) {
        

    }

}

const rumah1 = new Rumah("Jl. Melati No. 7");
rumah1. tambahRuangan("Kamar Tidur", 4, 3);
rumah1. tambahRuangan("Dapur", 3, 2);
console.log(rumah1);