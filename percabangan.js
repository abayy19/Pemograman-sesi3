function konversiNilai(nilai) {
    if (nilai >= 80 && nilai <= 100) {
        return 'A';
    } else if (nilai >= 70 && nilai <= 79) {
        return 'B';
    } else if (nilai >= 60 && nilai <= 69) {
        return 'C';
    } else if (nilai >= 50 && nilai <= 59) {
        return 'D';
    } else if (nilai < 50) {
        return 'E';
    } else {
        return 'Nilai tidak valid';
    }
}

// Contoh penggunaan
let nilai = 75;
console.log(`Nilai ${nilai} mendapatkan huruf: ${konversiNilai(nilai)}`);
