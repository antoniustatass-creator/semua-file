class Programmer {
    constructor(nama, bahasaAndalan, pengalaman) {
        this.nama = nama;
        this.bahasaAndalan = bahasaAndalan;
        this.pengalaman = pengalaman;
    }

    perkenalan() {
        console.log(`Halo, saya ${this.nama}, seorang programmer ${this.bahasaAndalan} dengan pengalaman ${this.pengalaman} tahun.`);
    }
}


const programmer1 = new Programmer("Budi", "JavaScript", 3);

function buatProgrammer(nama, bahasaAndalan, pengalaman) {
    return {
        nama: nama,
        bahasaAndalan: bahasaAndalan,
        pengalaman: pengalaman,
        perkenalan: function() {
            console.log(`Halo, saya ${this.nama}, seorang programmer ${this.bahasaAndalan} dengan pengalaman ${this.pengalaman} tahun.`);
        }
    };
}

const programmer2 = buatProgrammer("Sarah", "Python", 5);

const programmerPrototype = {
    perkenalan: function() {
        console.log(`Halo, saya ${this.nama}, seorang programmer ${this.bahasaAndalan} dengan pengalaman ${this.pengalaman} tahun.`);
    }
};

const programmer3 = Object.create(programmerPrototype);

programmer3.nama = "Tono";
programmer3.bahasaAndalan = "Golang";
programmer3.pengalaman = 2;

programmer1.perkenalan();
programmer2.perkenalan();
programmer3.perkenalan();