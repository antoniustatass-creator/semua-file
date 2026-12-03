class PesananDelivery {
    idpesanan;
    namaPelanggan;
    koordinatGPS;
    status;

    constructor(idpesanan, namaPelanggan, koordinatGPS) {
        this.idpesanan = idpesanan;
        this.namaPelanggan = namaPelanggan;
        this.koordinatGPS = koordinatGPS;
        this.status = "Proses";
    }

    kirimpesanan3159() {
        this.status = "Sedang Dikirim";
        console.log(`Pesanan ${this.idpesanan} Sedang Dikirim ke Tujuan Seseorang yang Rahasia`);
    }

    selesaipesanan3159() {
        this.status = "selesai";
        console.log(`Pesanan ${this.idpesanan} Sudah ${this.status}`);
    }

    infoPesanan3159() {
        console.log(`ID Pesanan : ${this.idpesanan} | Nama Pelanggan : ${this.namaPelanggan} | Status Pesanan : ${this.status}`);
    }
}

const pesanan1 = new PesananDelivery("P001", "Lius Marmut", "-6.2088, 101.8476");
const pesanan2 = new PesananDelivery("P002", "Rizky Kaltim", "-6.2100, 102.8430");

console.log("=== PENGIRIMAN PESANAN ===");
pesanan1.kirimpesanan3159();
pesanan2.kirimpesanan3159();
console.log("");

console.log("=== SELESAI PESANAN ===");
pesanan2.selesaipesanan3159();
console.log("");

console.log("=== INFORMASI PESANAN ===");
pesanan1.infoPesanan3159();
pesanan2.infoPesanan3159();