const MemberGym = require("./memberGym");

// 1. Membuat 3 objek member berbeda
const budi = new MemberGym("Budi", "3 Bulan", "G001");
const siti = new MemberGym("Siti", "6 Bulan", "G002");
const anton = new MemberGym("Anton", "1 Tahun", "G003");

const semuaMember = [budi, siti, anton];

// 2. Suspend 2 member
console.log("=== SUSPEND MEMBER ===");
budi.suspendMember();
siti.suspendMember();

console.log("\n=== AKTIFKAN MEMBER ===");
// 3. Aktifkan kembali 1 member
budi.aktifkanMember();

console.log("\n=== INFORMASI MEMBER ===");
// 4. Tampilkan info semua member
semuaMember.forEach((member) => member.infoMember());

console.log("\n=== STATUS KEANGGOTAAN ===");
// 5. Tampilkan status semua member
semuaMember.forEach((member) => member.statusKeaktifan());