
const IStruk = {
    cetakStruk() { throw new Error("Metode cetakStruk() harus diimplementasikan!"); }
};

const INotifikasi = {
    kirimNotifikasi() { throw new Error("Metode kirimNotifikasi() harus diimplementasikan!"); }
};


class MetodePembayaran {
    constructor(nama, saldo) {
        if (new.target === MetodePembayaran) { 
            throw new Error("MetodePembayaran adalah kelas abstrak!");
        }
        this.nama = nama;
        this.saldo = saldo;
    }

    bayar(jumlah) {
        throw new Error("Metode bayar() harus diimplementasikan!");
    }

    cekSaldo() {
        return `Saldo ${this.nama}: Rp${this.saldo.toLocaleString("id-ID").replace(/,/g, ".")}`;
    }
}


class EWallet extends MetodePembayaran {
    bayar(jumlah) {
        if (this.saldo >= jumlah) {
            this.saldo -= jumlah;
            console.log(`Pembayaran Rp${jumlah.toLocaleString("id-ID").replace(/,/g, ".")} via ${this.nama} berhasil.`);
        } else {
            console.log(`Pembayaran Rp${jumlah.toLocaleString("id-ID").replace(/,/g, ".")} via ${this.nama} gagal: saldo tidak cukup.`);
        }
    }
    
    cetakStruk(jumlah) {
        console.log(`Struk: ${this.nama} - Rp${jumlah.toLocaleString("id-ID").replace(/,/g, ".")} - LUNAS`);
    }

    kirimNotifikasi(jumlah) {
        console.log(`Notifikasi ke ${this.nama}: pembayaran Rp${jumlah.toLocaleString("id-ID").replace(/,/g, ".")} diterima.`);
    }
}

class KartuKredit extends MetodePembayaran {
    bayar(jumlah) {
        if (this.saldo >= jumlah) {
            this.saldo -= jumlah;
            console.log(`Pembayaran Rp${jumlah.toLocaleString("id-ID").replace(/,/g, ".")} via ${this.nama} berhasil.`);
        } else {
            console.log(`Pembayaran Rp${jumlah.toLocaleString("id-ID").replace(/,/g, ".")} via ${this.nama} gagal: limit tidak cukup.`);
        }
    }
    
    cetakStruk(jumlah) {
        console.log(`Struk: ${this.nama} - Rp${jumlah.toLocaleString("id-ID").replace(/,/g, ".")} - LUNAS`);
    }
}

