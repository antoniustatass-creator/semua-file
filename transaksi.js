function prosesTransaksi(dataPembayaran) {
    console.log("Tipe data transaksi:", typeof dataPembayaran);

    if (typeof dataPembayaran === "number") {
        console.log(`Tagihan sebesar: Rp ${dataPembayaran} diterima`);
    } else if (typeof dataPembayaran === "string") {
        console.log(`Status pembayaran: ${dataPembayaran}`);
    } else if (typeof dataPembayaran === "object" && dataPembayaran !== null) {
        console.log(
            `Pembayaran via ${dataPembayaran.metode} sebesar Rp ${dataPembayaran.nominal} dengan No Ref: ${dataPembayaran.referensi}`
        );
    }
}

let transaksi = 150000;
prosesTransaksi(transaksi);

transaksi = "LUNAS - Pembayaran via Tunai"; 
prosesTransaksi(transaksi);

transaksi = { metode: "QRIS", nominal: 150000, referensi: "TRX-9981" }; // berubah menjadi detail nota (object)
prosesTransaksi(transaksi);
