class Peserta {
    constructor(nama, umur, nilai) {
        this.nama = nama;
        this.umur = umur;
        this.nilai = nilai; // gunakan _nilai untuk simpan secara private
    }

    // Getter nilai
    get nilai() {
        return this._nilai;
    }

    // Setter nilai + validasi
    set nilai(x) {
        if (x < 0 || x > 100) {
            this._nilai = "Nilai hanya boleh antara 0 sampai 100!";
        } else {
            this._nilai = x;
            console.log(`Nilai berhasil diubah menjadi: ${this._nilai}`);
        }
    }

    // Method untuk menentukan grade
    get grade() {
        const n = this._nilai;
        if (n === "Nilai hanya boleh antara 0 sampai 100!") {
            return 'Nilai tidak valid'
        }
        if (this._nilai >= 90) return "A";
        else if (this._nilai >= 80) return "B";
        else if (this._nilai >= 70) return "C";
        else if (this._nilai >= 60) return "D";
        else return "Tidak Lulus";
    }

    tampilkanInfoPeserta() {
        console.log(`Nama: ${this.nama},\nUmur: ${this.umur} tahun,\nNilai: ${this._nilai}, (${this.grade})`);
    }
}


// CHILD 1: PROGRAM WEB

class ProgramWeb extends Peserta {
    constructor(nama, umur, nilai, jurusan) {
        super(nama, umur, nilai);
        this.jurusan = jurusan;
    }

    infoProgram() {
        console.log(`Program: ${this.jurusan}, Fokus: Pengembangan Web dengan Node.js`);
    }
}

// CHILD 2: PROGRAM DESIGN

class ProgramDesign extends Peserta {
    constructor(nama, umur, nilai, jurusan) {
        super(nama, umur, nilai);
        this.jurusan = jurusan;
    }

    infoProgram() {
        console.log(`Program: ${this.jurusan}, \nFokus: Membuat Desain Vektor dengan Adobe Illustrator`);
    }
}

// UJI COBA

const pesertaWeb = new ProgramWeb("Ani", 25, 85, "Pemrograman Web");
pesertaWeb.tampilkanInfoPeserta();
pesertaWeb.infoProgram();
console.log();
const pesertaDesign = new ProgramDesign("Budi", 23, 92, "Desain Grafis");
pesertaDesign.tampilkanInfoPeserta();
pesertaDesign.infoProgram();

// pesertaDesign.nilai = 62;
// //console.log(pesertaDesign.nilai);