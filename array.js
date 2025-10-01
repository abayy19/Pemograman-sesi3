let mahasiswa = ["Andi", "Budi", "Citra", "Dewi", "Eka"];

// menampilkan semua nama menggunakan looping
console.log("Daftar mahasiswa awal:");
for (let i = 0; i < mahasiswa.length; i++) {
  console.log(mahasiswa[i]);
}

// menambahkan 1 nama baru ke array menggunakan push()
mahasiswa.push("Fajar");

// Hapus nama pertama menggunakan shift()
mahasiswa.shift();

// menampilkan kembali isi array setelah dimodifikasi
console.log("\nDaftar mahasiswa setelah dimodifikasi:");
for (let i = 0; i < mahasiswa.length; i++) {
  console.log(mahasiswa[i]);
}
