class SistemNilai {
    rekapNilai(...args) {
        if (args.length === 1) {
            return `Nilai akhir mahasiswa adalah ${args[0]}.`;
        } else if (args.length === 2) {
            const [uts, uas] = args;
            return (uts + uas) / 2;
        } else if (args.length === 3) {
            const [tugas, uts, uas] = args;
            return (tugas + uts + uas) / 3;
        } else {
            return "Jumlah parameter tidak valid.";
        }
    }
}
const nilaiMahasiswa = new SistemNilai();
console.log("=== Bagian 1 = Rekap Nilai Siakad ===");
console.log("input 1 (Nilai Akhir):", nilaiMahasiswa.rekapNilai(85));
console.log("input 2 (Rata - rata 2):", nilaiMahasiswa.rekapNilai(80, 90));
console.log("input 3 (Rata - rata 3):", nilaiMahasiswa.rekapNilai(70, 80, 90));