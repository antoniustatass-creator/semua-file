class MejaMonitorVIP{
    nomorMeja;
    namaTamu;
    nomorTelepon;
    statusReservasi;

    constructor(nomorMeja, namaTamu, nomorTelepon){
        this.nomorMeja = nomorMeja;
        this.namaTamu = namaTamu;
        this.nomorTelepon = nomorTelepon;
        this.statusReservasi = "Kosong";
    }

    BookingMeja3159(){
        this.statusReservasi = "Terbooking";
        console.log(`Meja ${this.nomorMeja} Sudah Terbooking Oleh ${this.namaTamu}`);
    }

    KosongkanMeja3159(){
        this.statusReservasi = "Kosong";
        console.log(`Meja ${this.nomorMeja} Sudah ${this.statusReservasi}`);
    }

    infoMeja3159(){
        return console.log(`Nomor Meja : ${this.nomorMeja} | Nama Tamu : ${this.namaTamu} | Status Reservasi : ${this.statusReservasi}`);
    }
}

const Tamu1 = new MejaMonitorVIP("1", "Sam Mosing", "081234566660");
const Tamu2 = new MejaMonitorVIP("2", "Brian Miber", "088887654321");


console.log("=== BOOKING MEJA VIP ===");
Tamu1.BookingMeja3159();
Tamu2.BookingMeja3159();
console.log("");

console.log("=== INFORMASI MEJA VIP ===");
Tamu2.KosongkanMeja3159();
console.log("");

console.log("=== STATUS MEJA VIP ===");
Tamu1.infoMeja3159();
Tamu2.infoMeja3159();