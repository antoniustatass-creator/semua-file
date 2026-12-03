class MemberGym {
    constructor(nama, paket, idMember) {
        this.nama = nama;
        this.paket = paket;
        this.idMember = idMember;
        this.statusMembership = "Aktif";
    }

    suspendMember() {
        this.statusMembership = "Cuti";
        console.log(`Member ${this.nama} sekarang sedang cuti.`);
    }

    aktifkanMember() {
        this.statusMembership = "Aktif";
        console.log(`Member ${this.nama} kembali aktif.`);
    }

    infoMember() {
        console.log(`Nama Member : ${this.nama}`);
        console.log(`Paket       : ${this.paket}`);
        console.log(`ID Member   : ${this.idMember}`);
        console.log(`Status      : ${this.statusMembership}`);
        console.log("--------------------");
    }

    statusKeaktifan() {
        console.log(`Member ${this.nama} saat ini berstatus ${this.statusMembership}.`);
    }
}

const member1 = new MemberGym("Budi", "Gold", "M001");
const member2 = new MemberGym("Siti", "Silver", "M002");
const member3 = new MemberGym("Anton", "Platinum", "M003");

console.log("=== PROSES SUSPEND MEMBER ===");
member1.suspendMember();
member2.suspendMember();

console.log("\n=== AKTIFKAN KEMBALI MEMBER ===");
member1.aktifkanMember();

console.log("\n=== INFORMASI SEMUA MEMBER ===");
member1.infoMember();
member2.infoMember();
member3.infoMember();

console.log("=== STATUS SEMUA MEMBER ===");
member1.statusKeaktifan();
member2.statusKeaktifan();
member3.statusKeaktifan();