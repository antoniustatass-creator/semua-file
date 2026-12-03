class DataReservasi {
    constructor(namaTamu, nomorKamar, lamaMenginap, hargaPerMalam) {
        this.namaTamu = namaTamu;
        this.nomorKamar = nomorKamar;
        this.lamaMenginap = lamaMenginap;
        this.hargaPerMalam = hargaPerMalam;
    }
}

class ValidatorReservasi {
    validasi(reservasi) {
        if (reservasi.lamaMenginap < 1 || reservasi.lamaMenginap > 30) {
            throw new Error("Durasi menginap tidak valid! Maksimal 30 malam.");
        }
    }
}

class KalkulatorTagihanHotel {
    hitungTotal(reservasi) {
        return (reservasi.lamaMenginap * reservasi.hargaPerMalam) + 50000;
    }
}

class VoucherPrinter {
    cetak(reservasi, totalTagihan) {
        console.log(`Voucher Tamu: ${reservasi.namaTamu}`);
        console.log(`Nomor Kamar: ${reservasi.nomorKamar}`);
        console.log(`Lama Menginap: ${reservasi.lamaMenginap} malam`);
        console.log(`Total Tagihan: Rp ${totalTagihan}`);
    }
}

class ReservasiRepository {
    simpan(reservasi) {
        console.log(`Menyimpan data reservasi untuk tamu: ${reservasi.namaTamu} ke database.`);
    }
}

function alurProsesBookingHotel(reservasi) {
    const validator = new ValidatorReservasi();
    const kalkulator = new KalkulatorTagihanHotel();
    const printer = new VoucherPrinter();
    const repository = new ReservasiRepository();

    try {
        validator.validasi(reservasi);
        const totalTagihan = kalkulator.hitungTotal(reservasi);
        printer.cetak(reservasi, totalTagihan);
        repository.simpan(reservasi);
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

const reservasi1 = new DataReservasi("Andi Pratama", "304", 3, 750000);
alurProsesBookingHotel(reservasi1);

const reservasi2 = new DataReservasi("Siska", "102", 45, 500000);
alurProsesBookingHotel(reservasi2);