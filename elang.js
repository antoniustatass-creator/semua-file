const IBisaTerbang = {
    terbang() {}
};

const IBisaBerenang = {
    berenang() {}
};

class Hewan {
    constructor(nama) {
        if (new.target === Hewan) {
            throw new Error("Hewan adalah kelas abstrak!");
        }
        this.nama = nama;
    }

    suara() {
        throw new Error("Metode suara() harus diimplementasikan!");
    }

    perkenalan() {
        console.log(`Aku ${this.nama}. Suara: ${this.suara()}`);
    }
}

class Elang extends Hewan {
    suara() {
        return "Kree k!";
    }

    terbang() {
        console.log("Elang terbang tinggi di angkasa.");
    }
}

class Bebek extends Hewan {
    suara() {
        return "Kwek!";
    }

    terbang() {
        console.log("Bebek terbang rendah di atas danau.");
    }

    berenang() {
        console.log("Bebek berenang di kolam.");
    }
}

class Ikan extends Hewan {
    suara() {
        return "...";
    }

    berenang() {
        console.log("Ikan berenang di dalam air.");
    }
}

function cekKontrak(objek, antarmuka) {
    return Object.keys(antarmuka).every(
        metode => typeof objek[metode] === "function"
    );
}

const elang3159 = new Elang("Elang");
const bebek3159 = new Bebek("Bebek");
const ikan3159 = new Ikan("Ikan");

try {
    const hewan3159 = new Hewan("Hewan");
} catch (error) {
    console.log(`Error: ${error.message}`);
}

elang3159.perkenalan();
elang3159.terbang();

bebek3159.perkenalan();
bebek3159.terbang();
bebek3159.berenang();

ikan3159.perkenalan();
ikan3159.berenang();

console.log(
    `Elang -> terbang: ${cekKontrak(elang3159, IBisaTerbang)}, berenang: ${cekKontrak(elang3159, IBisaBerenang)}`
);

console.log(
    `Bebek -> terbang: ${cekKontrak(bebek3159, IBisaTerbang)}, berenang: ${cekKontrak(bebek3159, IBisaBerenang)}`
);

console.log(
    `Ikan -> terbang: ${cekKontrak(ikan3159, IBisaTerbang)}, berenang: ${cekKontrak(ikan3159, IBisaBerenang)}`
);