class ServerTimeoutError extends Error {
  constructor(message) {
    super(message);
    this.name = "ServerTimeoutError";
  }
}

function kirimNilaiKePusat(npm, kelas, dataNilai, statusServer) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (statusServer === "OK") {
        resolve({
          pesan: "Sinkronisasi nilai sukses",
          mahasiswa: npm,
          kelas: kelas,
          data: dataNilai,
        });
      } else if (statusServer === "TIMEOUT") {
        reject(new ServerTimeoutError("Server pusat tidak merespons (Timeout)!"));
      } else {
        reject(new Error("Koneksi database pusat terputus!"));
      }
    }, 500);
  });
}

async function eksekusiSinkronisasi(npm, kelas, dataNilai, statusServer) {
  const identitas = `[Kelas ${kelas} - ${npm}]`;

  try {
    const hasil = await kirimNilaiKePusat(npm, kelas, dataNilai, statusServer);
    console.log(JSON.stringify(hasil));
  } catch (error) {
    if (error instanceof ServerTimeoutError) {
      console.log(
        `${identitas} [PERINGATAN LOKAL] ` +
          error.message +
          " (Silakan coba lagi nanti)"
      );
    } else {
      console.log(
        `${identitas} [CRITICAL LOG] Error diteruskan ke Global Handler...`
      );
      throw error;
    }
  } finally {
    console.log(
      `${identitas} [FINALLY] Menutup sesi koneksi database & membersihkan cache...`
    );
  }
}

async function main() {
  const NPM = "251713159";
  const KELAS = "B";
  const dataNilai = { matkul: "PBO", nilai: "A" };
  const identitas = `[Kelas ${KELAS} - ${NPM}]`;

  await eksekusiSinkronisasi(NPM, KELAS, dataNilai, "TIMEOUT");

  try {
    await eksekusiSinkronisasi(NPM, KELAS, dataNilai, "DB_DOWN");
  } catch (err) {
    console.log(`${identitas} [GLOBAL HANDLER] Menangkap fatal error: ` + err.message);
  }

  
  await eksekusiSinkronisasi(NPM, KELAS, dataNilai, "OK");
}

main();