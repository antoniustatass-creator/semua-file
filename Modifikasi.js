class Kurir {
    kirimPaket(...args) {
        var kirim1 = function (pengirim, tujuan) {
            return console.log(`
                ${pengirim} mengirim paket ke ${tujuan}.`
            );
        };

        var kirim2 = function (pengirim, tujuan, layanan) {
            return console.log(`
                ${pengirim} mengirim paket ke ${tujuan} dengan layanan ${layanan}.`
            );
        };

        var kirim3 = function (pengirim, tujuan, layanan, berat) {
            return console.log(`
                ${pengirim} mengirim paket ke ${tujuan} dengan layanan ${layanan} seberat ${berat} kg.`
            );
        };

        if (args.length === 2) {
            return kirim1(args[0], args[1]);
        } else if (args.length === 3) {
            return kirim2(args[0], args[1], args[2]);
        } else if (args.length === 4) {
            return kirim3(args[0], args[1], args[2], args[3]);
        } else {
            console.log("Jumlah parameter tidak sesuai.");
        }
    }
}

const petugas = new Kurir();

petugas.kirimPaket("Sinta", "Bandung");
petugas.kirimPaket("Rama", "Surabaya", "Express");
petugas.kirimPaket("Rama", "Surabaya", "Express", 3);