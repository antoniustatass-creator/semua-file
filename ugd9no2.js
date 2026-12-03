class PintuKeretaCepat {
    prosesBoarding(tiket) {
        console.log(`[KERETA CEPAT] Boarding penumpang ${tiket.nama} dengan tarif Rp ${tiket.tarif}.`);
    }
}

class PintuKapalFeri {
    prosesBoarding(tiket) {
        console.log(`[KAPAL FERI] Boarding penumpang ${tiket.nama} dengan tarif Rp ${tiket.tarif}.`);
    }
}

class TiketRusak {
    gesekManual(tiket) {
        console.log(`[MANUAL] Tiket diproses manual: ${tiket.nama}`);
    }
}


function jalankanGate(gerbang, dataTarif, namaPenumpang) {
    let palangGerbangTerbuka = false;

    try {
        palangGerbangTerbuka = true;
        console.log("[GATE MEKANIK] Palang sensor optik terbuka, mendeteksi antrean masuk.");

        let tarifValid = dataTarif;

        if (typeof tarifValid === "string") {
            tarifValid = Number(tarifValid);
        }

        if (typeof tarifValid !== "number" || isNaN(tarifValid) || tarifValid <= 0) {
            throw new Error("Tarif tidak valid!");
        }

        let tiket = {
            tarif: tarifValid,
            nama: namaPenumpang
        };

        gerbang.prosesBoarding(tiket);

        console.log("[SUKSES] Validasi tiket berhasil, penumpang dipersilakan lewat.");

    } catch (error) {
        console.log("[GATE ERROR] Boarding ditolak: " + error.message);

    } finally {
        if (palangGerbangTerbuka) {
            palangGerbangTerbuka = false;
            console.log("[FINALLY CLEANUP] Mengunci kembali palang turnstile, mengaktifkan rem darurat magnetik, dan mencatat log gerbang.");
        }

        console.log("----------------------------------------\n");
    }
}


const gateKereta = new PintuKeretaCepat();
const gateFeri = new PintuKapalFeri();
const gateBermasalah = new TiketRusak();

jalankanGate(gateKereta, 80000, "Budi Santoso");
jalankanGate(gateFeri, "45000", "Sinta Lestari");
jalankanGate(gateKereta, { diskon: 50 }, "Dewi");
jalankanGate(gateBermasalah, 60000, "Fajar");