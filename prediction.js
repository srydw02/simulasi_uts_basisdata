/* Bank soal PREDIKSI - disusun dari enam slide di folder ../materi.
   Tidak dicampur dengan bank A1 (questions.js). Field `src` menyebut nomor slide
   aslinya supaya tiap kunci bisa dicek ulang ke PDF-nya.
   Posisi kunci sudah disebar merata ke A/B/C/D; urutan distractor diacak
   dengan seed tetap sehingga tampilannya konsisten antar sesi. */
(function () {
  "use strict";

  var MCQ = [
    {
      id: 1,
      question: "Dalam materi, kata <em>basis</em> diartikan sebagai...",
      options: ["Markas, tempat berkumpul, atau tempat bersarang", "Data yang telah diolah untuk pengambilan keputusan", "Kumpulan record-record yang bertipe sama", "Representasi fakta dunia nyata yang dapat disimpan"],
      answer: 0,
      src: "Materi 1 - Konsep Database, h. 6-7"
    },
    {
      id: 2,
      question: "Satuan data terkecil yang tidak dapat dipecah lagi menjadi unit lain yang bermakna, dalam suatu basis data disebut...",
      options: ["Key data elemen", "Field", "Berkas", "Rekaman"],
      answer: 1,
      src: "Materi 1 - Konsep Database, h. 7"
    },
    {
      id: 3,
      question: "&ldquo;Kumpulan dari record-record yang bertipe sama&rdquo; merupakan definisi dari...",
      options: ["Elemen data", "Rekaman (record)", "Enterprise", "Berkas (file)"],
      answer: 3,
      src: "Materi 1 - Konsep Database, h. 7"
    },
    {
      id: 4,
      question: "Pada NIM 240103001, digit <em>03</em> menurut slide menunjukkan...",
      options: ["Tahun angkatan", "Nomor urut mahasiswa", "Jenjang S1", "Jurusan T. Informatika"],
      answer: 3,
      src: "Materi 1 - Konsep Database, h. 8"
    },
    {
      id: 5,
      question: "Dalam diagram sistem INPUT - PROSES - OUTPUT, yang termasuk keluaran (OUTPUT) adalah...",
      options: ["Proses pengolahan data dan informasi", "Data", "Hasil keputusan", "Proses berpikir"],
      answer: 2,
      src: "Materi 1 - Konsep Database, h. 5"
    },
    {
      id: 6,
      question: "Basis data memiliki prinsip kerja dan tujuan utama. Prinsip kerja basis data adalah...",
      options: ["Pengamanan data", "Penghapusan duplikasi", "Pengambilan keputusan", "Pengaturan data"],
      answer: 3,
      src: "Materi 1 - Konsep Database, h. 10"
    },
    {
      id: 7,
      question: "Pada komponen sistem basis data, &ldquo;Windows, Linux, dan Mac&rdquo; merupakan contoh dari...",
      options: ["Perangkat keras", "Sistem operasi", "DBMS", "Aplikasi"],
      answer: 1,
      src: "Materi 1 - Konsep Database, h. 13"
    },
    {
      id: 8,
      question: "Dalam slide, padanan istilah untuk <em>user mahir</em> adalah...",
      options: ["Casual user", "Specialized user", "End user", "Programmer aplikasi"],
      answer: 0,
      src: "Materi 1 - Konsep Database, h. 13"
    },
    {
      id: 9,
      question: "Manfaat sistem basis data yang menjamin pengguna dapat menambahkan field pada tabel atau menambah tabel baru adalah...",
      options: ["Kecepatan dan Kemudahan (Speed)", "Kelengkapan (Completeness)", "Ketersediaan (Availability) dan Kebersamaan (Sharability)", "Akurasi dan Keamanan"],
      answer: 1,
      src: "Materi 1 - Konsep Database, h. 14"
    },
    {
      id: 10,
      question: "Proses DBMS yang mencakup fungsi dan query untuk mendapatkan data yang dicari, termasuk operasi insert, update, delete, serta generate report data, disebut...",
      options: ["Sharing", "Maintain", "Manipulating", "Defining"],
      answer: 2,
      src: "Materi 1 - Konsep Database, h. 17"
    },
    {
      id: 11,
      question: "Fungsi DBMS yang menangani kondisi malfunction (crash) pada hardware maupun software serta security protection dari pengaksesan user terlarang adalah...",
      options: ["Maintain", "Proteksi", "Sharing", "Defining"],
      answer: 1,
      src: "Materi 1 - Konsep Database, h. 18"
    },
    {
      id: 12,
      question: "Kelebihan DBMS yang berarti informasi yang tersedia bersifat mutakhir atau akurat setiap saat dinamakan...",
      options: ["Mengurangi Kejenuan", "Kepraktisan", "Kekinian", "Kecepatan"],
      answer: 2,
      src: "Materi 1 - Konsep Database, h. 19"
    },
    {
      id: 13,
      question: "Kekurangan DBMS yang timbul karena pengetahuan khusus agar kemampuan DBMS terpakai penuh disediakan paling baik oleh pengelola basis data adalah...",
      options: ["Memperoleh konfigurasi perangkat keras yang besar", "Memperoleh perangkat lunak yang mahal", "Sulit memberikan tampilan yang seragam kepada pengguna", "Mempekerjakan dan mempertahankan staf DBA"],
      answer: 3,
      src: "Materi 1 - Konsep Database, h. 20"
    },
    {
      id: 14,
      question: "Transaction Manager pada struktur DBMS mengendalikan proses secara bersamaan untuk mencapai dua sasaran, yaitu...",
      options: ["Kecepatan dan kemudahan", "Konsistensi (Consistency) dan daya tahan (Durability)", "Skema eksternal dan skema internal", "Kompresi dan enkripsi"],
      answer: 1,
      src: "Materi 1 - Konsep Database, h. 22"
    },
    {
      id: 15,
      question: "Istilah DBMS untuk &ldquo;tanda pengenal yang secara unik mengidentifikasikan entitas dari suatu kumpulan entitas&rdquo; adalah...",
      options: ["Attribute", "Record data", "Key data elemen", "Data value"],
      answer: 2,
      src: "Materi 1 - Konsep Database, h. 23"
    },
    {
      id: 16,
      question: "Bank, universitas, rumah sakit, dan pabrik dalam istilah-istilah DBMS disebut...",
      options: ["Attribute", "Record data", "Entity", "Enterprise"],
      answer: 3,
      src: "Materi 1 - Konsep Database, h. 23"
    },
    {
      id: 17,
      question: "Dalam sepuluh tahapan desain database, tahapan yang tepat setelah &ldquo;membuat prototipe&rdquo; adalah...",
      options: ["Konversi data", "Pemeliharaan operasional", "Pelaksanaan", "Pemeriksaan"],
      answer: 2,
      src: "Materi 1 - Konsep Database, h. 24"
    },
    {
      id: 18,
      question: "DBMS berupa basis data relasional dengan ukuran penulisan kode yang relatif kecil, menggunakan Bahasa C, dan bersifat ACID compliant adalah...",
      options: ["IBM DB2", "MS Access", "PostgreSQL", "SQLite"],
      answer: 3,
      src: "Materi 1 - Konsep Database, h. 25"
    },
    {
      id: 19,
      question: "Pengelolaan data administrasi kabel/data pelanggan dan penanganan gangguan merupakan penerapan basis data bidang...",
      options: ["Telekomunikasi", "Pendidikan/sekolah", "Perbankan", "Rumah Sakit"],
      answer: 0,
      src: "Materi 1 - Konsep Database, h. 28"
    },
    {
      id: 20,
      question: "Urutan lapisan arsitektur basis data pada slide, dari yang paling dekat dengan pandangan pemakai sampai ke tempat data disimpan secara fisik, adalah...",
      options: ["Internal - Konseptual - Eksternal", "Konseptual - Eksternal - Internal", "Eksternal - Internal - Konseptual", "Eksternal - Konseptual - Internal"],
      answer: 3,
      src: "Materi 2 - Model Database, h. 4-5"
    },
    {
      id: 21,
      question: "Pada contoh tiga level arsitektur di slide, field <em>Jekel</em> dan <em>Agama</em> dalam <em>struct Mahasiswa</em> bertipe...",
      options: ["int", "char[15]", "struct Mahasiswa *next", "char[8]"],
      answer: 0,
      src: "Materi 2 - Model Database, h. 6"
    },
    {
      id: 22,
      question: "Komponen DBMS yang merubah perintah DDL menjadi kumpulan tabel yang berisi metadata adalah...",
      options: ["DDL Compiler", "Dictionary Manager", "DML Preprocessor", "Query Processsor"],
      answer: 0,
      src: "Materi 2 - Model Database, h. 9"
    },
    {
      id: 23,
      question: "Komponen DBMS yang menerima query dan menguji skema eksternal serta konseptual untuk menentukan record yang dibutuhkan adalah...",
      options: ["Recovery", "Database Manager", "File Manager", "Access Method"],
      answer: 1,
      src: "Materi 2 - Model Database, h. 9"
    },
    {
      id: 24,
      question: "Jenis bahasa dalam DBMS yang digunakan untuk menjabarkan data yang diinginkan tanpa menyebutkan bagaimana cara pengambilannya adalah...",
      options: ["Non Procedural", "Procedural DML", "Storage Definition Language", "Data Definition Language"],
      answer: 0,
      src: "Materi 2 - Model Database, h. 10"
    },
    {
      id: 25,
      question: "DDL digunakan mendefinisikan struktur atau kerangka basis data; di dalamnya termasuk...",
      options: ["Kompresi dan enkripsi data", "Record, elemen data, kunci elemen, dan relasinya", "Insert, update, dan delete", "Waktu respon dan transaction throughput"],
      answer: 1,
      src: "Materi 2 - Model Database, h. 10"
    },
    {
      id: 26,
      question: "Menurut slide, sifat <em>conceptual schema</em> pada tahap desain skema konseptual adalah...",
      options: ["Berulang", "Mudah berubah", "Bergantung pada DBMS", "Tetap"],
      answer: 3,
      src: "Materi 2 - Model Database, h. 16"
    },
    {
      id: 27,
      question: "Langkah kedua dalam memilih DBMS menurut Connoly adalah...",
      options: ["Rekomendasi dan buat reportnya", "Buat daftar 2 atau 3 produk", "Evaluasi produk", "Lihat informasi DBMS dari referensi"],
      answer: 1,
      src: "Materi 2 - Model Database, h. 17"
    },
    {
      id: 28,
      question: "Bentuk pemetaan model data yang tidak mempertimbangkan karakteristik khusus atau kasus khusus yang diaplikasikan ke implementasi DBMS disebut...",
      options: ["Schema modification", "System-independent mapping", "Tailoring the schemas to specific DBMS", "Physical data mapping"],
      answer: 1,
      src: "Materi 2 - Model Database, h. 18"
    },
    {
      id: 29,
      question: "&ldquo;Rata-rata jumlah transaksi yang diproses per menit oleh sistem basis data&rdquo; adalah definisi dari...",
      options: ["Transaction throughput", "Penempatan record", "Penggunaan ruang penyimpanan", "Waktu respon"],
      answer: 0,
      src: "Materi 2 - Model Database, h. 20"
    },
    {
      id: 30,
      question: "Pada tahap implementasi basis data, jika data diubah dari sistem komputerisasi sebelumnya, yang diperlukan adalah...",
      options: ["Rutin konversi", "Replikasi data", "Kompresi data", "Tailoring skema"],
      answer: 0,
      src: "Materi 2 - Model Database, h. 21"
    },
    {
      id: 31,
      question: "Dalam tabel perbandingan centralized vs distributed, pihak yang dinyatakan memiliki konsistensi data lebih banyak adalah basis data...",
      options: ["Keduanya sama", "Terdistribusi", "Hybrid", "Terpusat"],
      answer: 3,
      src: "Materi 2 - Model Database, h. 27"
    },
    {
      id: 32,
      question: "Menurut slide, basis data terdistribusi mungkin memiliki konsistensi data yang kurang karena...",
      options: ["Backup-nya sulit dilakukan", "Biayanya sangat mahal", "Mungkin memiliki beberapa replikasi data", "Lalu lintas datanya lebih sedikit"],
      answer: 2,
      src: "Materi 2 - Model Database, h. 27"
    },
    {
      id: 33,
      question: "Selain Nilai, kelompok data yang termasuk DATA TRANSAKSI pada analisis kebutuhan sistem akademik adalah...",
      options: ["KHS", "Perkuliahan", "Data Matakuliah", "Data Dosen"],
      answer: 1,
      src: "Materi 2 - Model Database, h. 32"
    },
    {
      id: 34,
      question: "Field Kehadiran, Tugas, UTS, UAS, dan Nilai Akhir terdapat dalam kelompok data...",
      options: ["DATA DOSEN", "DATA NILAI", "DATA MK", "DATA MHS"],
      answer: 1,
      src: "Materi 2 - Model Database, h. 33"
    },
    {
      id: 35,
      question: "Tiga jalur (swimlane) pada diagram alur sistem akademik adalah...",
      options: ["KRS, KHS, NILAI", "MAHASISWA, DOSEN, STAF", "START, PENILAIAN, END", "AKADEMIK, MAHASISWA, DOSEN"],
      answer: 3,
      src: "Materi 2 - Model Database, h. 31"
    },
    {
      id: 36,
      question: "Model data adalah kumpulan perangkat konseptual untuk menggambarkan data, hubungan data, semantik (makna) data, dan...",
      options: ["Normalisasi data", "Keamanan data", "Query data", "Batasan data"],
      answer: 3,
      src: "Materi 3 - ERM, h. 4"
    },
    {
      id: 37,
      question: "Model ER terdiri dari tiga komponen dasar, yaitu...",
      options: ["Entitas, baris, dan kolom", "Himpunan entitas, himpunan relasi, dan atribut", "Skema, subschema, dan instance", "Tabel, view, dan index"],
      answer: 1,
      src: "Materi 3 - ERM, h. 6"
    },
    {
      id: 38,
      question: "&ldquo;Sekumpulan entitas yang memiliki tipe yang sama dan berbagi sifat-sifat (atribut) yang sama&rdquo; adalah definisi...",
      options: ["Atribut", "Entitas", "Himpunan Entitas", "Enterprise"],
      answer: 2,
      src: "Materi 3 - ERM, h. 10"
    },
    {
      id: 39,
      question: "Entitas yang keberadaannya bergantung pada relationship terhadap entitas lain disebut...",
      options: ["Himpunan entitas", "Entitas kuat (strong entity)", "Atribut deskriptif", "Entitas lemah (weak entity)"],
      answer: 3,
      src: "Materi 3 - ERM, h. 12"
    },
    {
      id: 40,
      question: "Kumpulan atribut <em>minimal</em> yang dapat membedakan setiap baris data dalam sebuah tabel secara unik disebut...",
      options: ["Key primer", "Atribut deskriptif", "Candidate-key", "Superkey"],
      answer: 2,
      src: "Materi 3 - ERM, h. 15"
    },
    {
      id: 41,
      question: "Atribut-atribut yang tidak menjadi atau bukan anggota dari key primer disebut...",
      options: ["Atribut deskriptif", "Derived attribute", "Candidate-key", "Superkey"],
      answer: 0,
      src: "Materi 3 - ERM, h. 15"
    },
    {
      id: 42,
      question: "Atribut <em>alamat</em> yang terdiri atas jalan, kota, provinsi, dan kode_pos termasuk jenis atribut...",
      options: ["Derived attribute", "Atribut komposit", "Non mandatory attribute", "Simple attribute"],
      answer: 1,
      src: "Materi 3 - ERM, h. 17"
    },
    {
      id: 43,
      question: "Atribut yang dapat diisi lebih dari satu nilai tetapi jenisnya sama, misalnya <em>hobby</em>, disebut...",
      options: ["Atribut bernilai tunggal (single-valued)", "Atribut komposit", "Derived attribute", "Atribut bernilai banyak (multivalued)"],
      answer: 3,
      src: "Materi 3 - ERM, h. 19"
    },
    {
      id: 44,
      question: "Karena nilainya diperoleh dari perhitungan <em>mhs_usia = tanggal sistem - tanggal_lahir</em>, maka <em>mhs_usia</em> adalah atribut jenis...",
      options: ["Composite attribute", "Candidate-key", "Derived attribute", "Multivalued attribute"],
      answer: 2,
      src: "Materi 3 - ERM, h. 20"
    },
    {
      id: 45,
      question: "Atribut yang harus berisi data dan nilainya tidak boleh kosong, contohnya <em>email</em> dan <em>password</em>, disebut...",
      options: ["Atribut harus bernilai (mandatory attribute)", "Derived attribute", "Non mandatory attribute", "Atribut deskriptif"],
      answer: 0,
      src: "Materi 3 - ERM, h. 21"
    },
    {
      id: 46,
      question: "&ldquo;Jumlah maksimum entitas yang dapat berelasi dengan entitas pada himpunan entitas yang lain&rdquo; adalah definisi...",
      options: ["Kardinalitas relasi", "Atribut turunan", "Himpunan relasi", "Key data elemen"],
      answer: 0,
      src: "Materi 3 - ERM, h. 25"
    },
    {
      id: 47,
      question: "Kasus &ldquo;satu dosen mengepalai satu jurusan, dan satu jurusan dikepalai oleh satu orang dosen&rdquo; di FIKOM UDB termasuk kardinalitas...",
      options: ["Banyak ke satu (many to one)", "Satu ke satu (one to one)", "Satu ke banyak (one to many)", "Banyak ke banyak (many to many)"],
      answer: 1,
      src: "Materi 3 - ERM, h. 26"
    },
    {
      id: 48,
      question: "Kasus &ldquo;seorang anggota dapat meminjam satu atau beberapa buku, dan setiap buku dapat dipinjam oleh satu atau beberapa anggota&rdquo; termasuk kardinalitas...",
      options: ["Banyak ke banyak (many to many)", "Satu ke banyak (one to many)", "Banyak ke satu (many to one)", "Satu ke satu (one to one)"],
      answer: 0,
      src: "Materi 3 - ERM, h. 29"
    },
    {
      id: 49,
      question: "Pada notasi ERD, simbol persegi panjang menyatakan...",
      options: ["Atribut turunan", "Himpunan relasi", "Himpunan entitas", "Atribut"],
      answer: 2,
      src: "Materi 4 - ERD, h. 7"
    },
    {
      id: 50,
      question: "Pada notasi ERD, simbol belah ketupat menyatakan...",
      options: ["Atribut", "Himpunan relasi", "Multi-value attribute", "Himpunan entitas"],
      answer: 1,
      src: "Materi 4 - ERD, h. 7"
    },
    {
      id: 51,
      question: "Simbol linkaran/elip dengan garis putus-putus pada ERD menyatakan...",
      options: ["Atribut turunan (derived attribute)", "Multi-value attribute", "Atribut yang berfungsi sebagai key", "Composite attribute"],
      answer: 0,
      src: "Materi 4 - ERD, h. 8"
    },
    {
      id: 52,
      question: "Simbol double elip pada ERD menyatakan...",
      options: ["Himpunan relasi", "Atribut key", "Multi-value attribute", "Atribut turunan"],
      answer: 2,
      src: "Materi 4 - ERD, h. 8"
    },
    {
      id: 53,
      question: "Fungsi garis/link pada ERD adalah...",
      options: ["Menyatakan key primer", "Menyatakan himpunan entitas", "Menyatakan atribut turunan", "Menghubungkan himpunan relasi dengan himpunan entitas, dan himpunan entitas dengan atributnya"],
      answer: 3,
      src: "Materi 4 - ERD, h. 8"
    },
    {
      id: 54,
      question: "Pada tabel notasi kardinalitas ERD, relasi Banyak ke-Banyak (many to many) dinotasikan...",
      options: ["N:N", "1:1", "1:N", "N:1"],
      answer: 0,
      src: "Materi 4 - ERD, h. 9"
    },
    {
      id: 55,
      question: "Urutan lima tahapan pembuatan ERD yang benar adalah...",
      options: ["Relasi - Entitas - Atribut - Atribut Deskriptif - Kardinalitas", "Entitas - Kardinalitas - Atribut - Relasi - Atribut Deskriptif", "Atribut - Entitas - Relasi - Atribut Deskriptif - Kardinalitas", "Entitas - Atribut - Relasi &amp; Key - Kardinalitas Relasi - Atribut Deskriptif"],
      answer: 3,
      src: "Materi 4 - ERD, h. 11"
    },
    {
      id: 56,
      question: "Tahapan pembuatan ERD yang menetapkan seluruh himpunan relasi di antara himpunan-himpunan entitas beserta foreign-key-nya adalah tahap...",
      options: ["01 Entitas", "05 Atribut Deskriptif", "03 Relasi &amp; Key", "02 Atribut"],
      answer: 2,
      src: "Materi 4 - ERD, h. 11"
    },
    {
      id: 57,
      question: "Langkah pertama untuk mengidentifikasi atau menemukan entitas adalah...",
      options: ["Tandai setiap objek yang diwakili oleh kata benda", "Membuat ilustrasi atau gambaran cerita (role of business) tentang sistem yang akan dicari entitasnya", "Menggambarkan entitas beserta atributnya dengan notasi simbol", "Menentukan objek yang merupakan entitas"],
      answer: 1,
      src: "Materi 4 - ERD, h. 14"
    },
    {
      id: 58,
      question: "Pada kasus Sistem Informasi Akademik (KHS), himpunan relasi yang menampung proses penilaian mahasiswa diberi nama...",
      options: ["MENGAMBIL", "MENGEPALAI", "MEMINJAM", "MENILAI"],
      answer: 3,
      src: "Materi 4 - ERD, h. 18"
    },
    {
      id: 59,
      question: "Yang bertindak sebagai foreign key pada relasi MENILAI dalam contoh ERD kasus KHS adalah...",
      options: ["nama_mhs, nama_dosen, mk", "kehadiran, tugas, uts, uas", "NIM, kode_mk, NIP", "email, tlp, alamat"],
      answer: 2,
      src: "Materi 4 - ERD, h. 18"
    },
    {
      id: 60,
      question: "Aplikasi web gratis pembuat ERD yang dapat diintegrasikan dengan berbagai layanan cloud storage adalah...",
      options: ["Draw.io", "Lucidchart", "Microsoft Visio", "ERDplus"],
      answer: 0,
      src: "Materi 4 - ERD, h. 23"
    },
    {
      id: 61,
      question: "ERD dikategorikan sebagai model data...",
      options: ["Internal", "Konseptual", "Fisik", "Eksternal"],
      answer: 1,
      src: "Materi 4 - ERD, h. 4"
    },
    {
      id: 62,
      question: "Menurut aturan umum transformasi model data, setiap himpunan entitas pada Diagram E-R diimplementasikan sebagai...",
      options: ["Sebuah tabel (file data)", "Sebuah atribut turunan", "Foreign key dari himpunan entitas lain", "Sebuah kolom tambahan pada tabel relasi"],
      answer: 0,
      src: "Materi 6 - Transfer Model Data, h. 4"
    },
    {
      id: 63,
      question: "Relasi berderajat 1:1 yang menghubungkan dua himpunan entitas direpresentasikan dalam bentuk...",
      options: ["Pembentukan tabel (file data) khusus", "Penggabungan kedua himpunan entitas menjadi satu tabel", "Penambahan atau penyertaan atribut-atribut relasi ke tabel yang mewakili salah satu dari kedua himpunan entitas", "Pencantuman atribut key entitas pertama ke tabel entitas kedua"],
      answer: 2,
      src: "Materi 6 - Transfer Model Data, h. 5"
    },
    {
      id: 64,
      question: "Pada relasi berderajat 1-N, atribut key dari himpunan entitas pertama (yang berderajat 1) dicantumkan ke...",
      options: ["Kolom primary key entitas pertama itu sendiri", "Tabel yang mewakili himpunan entitas kedua (yang berderajat N)", "Tabel yang mewakili himpunan entitas pertama", "Sebuah tabel khusus baru"],
      answer: 1,
      src: "Materi 6 - Transfer Model Data, h. 6"
    },
    {
      id: 65,
      question: "Relasi berderajat N-N yang menghubungkan dua himpunan entitas diwujudkan dalam bentuk...",
      options: ["Penyertaan atribut relasi ke salah satu tabel", "Atribut turunan pada himpunan entitas X", "Atribut key entitas pertama yang dilekatkan ke entitas kedua", "Tabel khusus yang memiliki foreign key berasal dari key-key himpunan entitas yang dihubungkan"],
      answer: 3,
      src: "Materi 6 - Transfer Model Data, h. 8"
    },
    {
      id: 66,
      question: "Pada contoh relasi MENGAMPU antara DOSEN dan MATAKULIAH, tabel khusus hasil implementasi relasi tersebut berisi kolom...",
      options: ["NIP, kode_mk, sks", "kode_mk, mk, sks, jurusan", "NIP, Kode_mk, Thn_ajar, kelas", "NIP, nama_dosen, tlp"],
      answer: 2,
      src: "Materi 6 - Transfer Model Data, h. 9"
    },
    {
      id: 67,
      question: "Himpunan entitas lemah dan sub entitas dapat ditransformasikan menjadi sebuah tabel dengan syarat...",
      options: ["Langsung menjadi tabel utuh tanpa melihat relasinya", "Menggunakan field key dua kali untuk fungsi yang berbeda", "Membentuk tabel khusus dengan dua buah field foreign key", "Menyertakan pula atribut key yang ada di himpunan entitas kuat yang berelasi dengannya"],
      answer: 3,
      src: "Materi 6 - Transfer Model Data, h. 11"
    },
    {
      id: 68,
      question: "Relasi tunggal (unary relation) berderajat satu-ke-banyak pada himpunan entitas yang sama diimplementasikan melalui...",
      options: ["Tabel khusus dengan dua buah field", "Pembentukan tabel baru yang merepresentasikan relasi tersebut", "Penggunaan field key dua kali tetapi untuk fungsi yang berbeda", "Penambahan atribut key dari himpunan entitas lain"],
      answer: 2,
      src: "Materi 6 - Transfer Model Data, h. 14"
    },
    {
      id: 69,
      question: "Relasi multi entitas yang menghubungkan N himpunan entitas (N &gt; 2) tidak perlu diwujudkan sebagai tabel khusus apabila...",
      options: ["Derajat relasi parsial di antara (N-1) himpunan entitas dengan suatu himpunan entitas X adalah satu-ke-banyak", "N sama dengan dua", "Derajat relasi parsial antara salah satu pasang himpunan entitas adalah N-N", "Setiap himpunan entitas sudah direpresentasikan sebagai tabel terpisah"],
      answer: 0,
      src: "Materi 6 - Transfer Model Data, h. 18"
    },
    {
      id: 70,
      question: "Berikut yang BUKAN termasuk tujuan normalisasi menurut slide adalah...",
      options: ["Minimalisasi redundansi (pengulangan data)", "Memudahkan identifikasi entitas", "Memberikan tampilan yang seragam kepada pengguna", "Mempermudah pemodifikasian data"],
      answer: 2,
      src: "Materi 7 - Normalisasi, h. 5"
    },
    {
      id: 71,
      question: "Bentuk normal 1NF, 2NF, 3NF, dan BCNF dikelompokkan berdasarkan...",
      options: ["Anomali insert, update, dan delete", "Keys and functional dependencies", "Struktur penyimpanan fisik dan index", "Keys and multi-valued dependencies"],
      answer: 1,
      src: "Materi 7 - Normalisasi, h. 8"
    },
    {
      id: 72,
      question: "Bentuk normal 4NF dan 5NF menurut slide didasarkan pada kunci dan...",
      options: ["Ketergantungan fungsional penuh", "Ketergantungan banyak nilai (multi-valued dependencies)", "Ketergantungan parsial", "Ketergantungan transitif"],
      answer: 1,
      src: "Materi 7 - Normalisasi, h. 8"
    },
    {
      id: 73,
      question: "Pada bagan tahapan normalisasi, transisi dari Bentuk Normal Kedua (2NF) ke Bentuk Normal Ketiga (3NF) dilakukan dengan...",
      options: ["Menghilangkan ketergantungan transitif", "Menghilangkan ketergantungan multivalue", "Menghilangkan perulangan group", "Menghilangkan ketergantungan sebagian"],
      answer: 0,
      src: "Materi 7 - Normalisasi, h. 9"
    },
    {
      id: 74,
      question: "Atribut Z pada relasi R dikatakan tergantung transitif pada atribut X apabila...",
      options: ["Y tergantung pada X dan Z tergantung pada Y", "Z hanya bergantung pada sebagian atribut key", "Z memiliki lebih dari satu nilai pada satu baris", "Z tergantung langsung pada X tanpa perantara"],
      answer: 0,
      src: "Materi 7 - Normalisasi, h. 14-15"
    },
    {
      id: 75,
      question: "Menurut slide, ketergantungan transitif (transitive dependency) adalah ketergantungan fungsional antara...",
      options: ["Atribut bukan key dengan atribut key", "Subset dari key gabungan", "Beberapa nilai pada satu atribut multivalue", "Dua atau lebih atribut bukan key"],
      answer: 3,
      src: "Materi 7 - Normalisasi, h. 25"
    },
    {
      id: 76,
      question: "Syarat suatu relasi disebut berada dalam bentuk 1NF adalah...",
      options: ["Semua atribut simple/atomic, tidak ada atribut composit maupun multivalue, dan tidak mengandung grup atribut yang berulang", "Tidak dijumpai ketergantungan transitif", "Setiap atribut kunci merupakan kunci kandidat", "Setiap atribut bukan kunci tergantung pada seluruh atribut kunci"],
      answer: 0,
      src: "Materi 7 - Normalisasi, h. 21"
    },
    {
      id: 77,
      question: "Suatu relasi memenuhi bentuk normal kedua (2NF) jika memenuhi 1NF, menghilangkan redundansi, dan...",
      options: ["Tidak dijumpai ketergantungan transitif", "Setiap atribut kunci adalah kunci kandidat", "Setiap atribut yang bukan kunci utama tergantung secara fungsional terhadap semua atribut kunci, bukan hanya sebagian", "Tidak boleh ada atribut yang composit atau multivalue"],
      answer: 2,
      src: "Materi 7 - Normalisasi, h. 23"
    },
    {
      id: 78,
      question: "Penghapusan NIDN 1078523 pada tabel peminjaman yang menyebabkan informasi matakuliah ikut terhapus merupakan contoh...",
      options: ["Anomali modifikasi (update)", "Anomali penghapusan (delete)", "Timbulnya null value", "Anomali penyisipan (insert)"],
      answer: 1,
      src: "Materi 7 - Normalisasi, h. 26"
    },
    {
      id: 79,
      question: "Suatu relasi R dikatakan dalam bentuk BCNF jika dan hanya jika...",
      options: ["Semua atribut bersifat atomic", "Tidak dijumpai ketergantungan transitif", "Setiap atribut kunci pada relasi tersebut adalah kunci kandidat (candidate key)", "Grup atribut yang berulang telah dihilangkan"],
      answer: 2,
      src: "Materi 7 - Normalisasi, h. 28"
    },
    {
      id: 80,
      question: "Hubungan antara BCNF dan 3NF menurut slide adalah...",
      options: ["BCNF merupakan bentuk sebelum 3NF", "BCNF dan 3NF selalu sama", "Setiap BCNF adalah 3NF, namun 3NF belum tentu BCNF", "Setiap 3NF pasti BCNF"],
      answer: 2,
      src: "Materi 7 - Normalisasi, h. 28"
    },
    {
      id: 81,
      question: "Normalisasi disebut bersifat &ldquo;normatif&rdquo;, yang berarti...",
      options: ["Memungkinkan dilanggar dengan alasan kecepatan proses dan ketepatan waktu pelayanan informasi", "Harus dipakai sebagai aturan baku DBMS", "Hanya berlaku untuk bentuk normal 1NF dan 2NF", "Tidak boleh dilanggar dalam kondisi apa pun"],
      answer: 0,
      src: "Materi 7 - Normalisasi, h. 37"
    },
    {
      id: 82,
      question: "Pembuatan atribut turunan seperti <em>Cost = Qty * Price</em> di dalam tabel merupakan salah satu bentuk...",
      options: ["Transposisi", "Dekomposisi", "Normalisasi ke 3NF", "Denormalisasi"],
      answer: 3,
      src: "Materi 7 - Normalisasi, h. 37"
    }
  ];

  var ESSAY = [
    {
      id: 1,
      question: "Jelaskan pengertian <em>data</em>, <em>informasi</em>, <em>basis data</em>, dan <em>sistem basis data</em>, kemudian hubungkan keempat istilah tersebut.",
      answer: "Poin yang harus muncul:<ul><li><strong>Data</strong>: representasi fakta dunia nyata yang dapat disimpan dan mempunyai arti tertentu; dinyatakan dengan nilai (angka, huruf, simbol, teks, gambar, suara, atau kombinasinya).</li><li><strong>Informasi</strong>: data yang diorganisasikan, disimpan, dan diolah sehingga mempunyai arti tertentu dan dapat dipakai untuk proses pengambilan keputusan.</li><li><strong>Basis data</strong>: kumpulan data yang saling terkait secara logis beserta deskripsi datanya, dirancang untuk memenuhi kebutuhan informasi suatu organisasi; juga disebut <em>self-describing collection of integrated tables</em>. Prinsipnya pengaturan data, tujuannya kemudahan dan kecepatan pengambilan kembali data.</li><li><strong>Sistem basis data</strong>: sistem yang terdiri atas sekumpulan tabel data yang saling berhubungan dan sekumpulan program (DBMS) yang memungkinkan berbagai user atau program lain mengakses serta memanipulasi tabel tersebut.</li><li>Hubungan: data diolah menjadi informasi; informasi disimpan terstruktur dalam basis data; basis data dikelola dan diakses melalui DBMS sehingga membentuk sistem basis data.</li></ul>",
      src: "Materi 1 - Konsep Database, h. 7, 9-11"
    },
    {
      id: 2,
      question: "Uraikan lima komponen sistem basis data beserta peran dan contohnya masing-masing.",
      answer: "Poin yang harus muncul:<ul><li><strong>Perangkat keras</strong>: perangkat fisik komputer yang berkaitan dengan sistem kerja komputer - komputer, server, jaringan komputer, media penyimpanan.</li><li><strong>Sistem operasi</strong>: perangkat lunak sistem yang mengatur sumber daya dari perangkat keras dan program aplikasi - Windows, Linux, Mac; harus disesuaikan dengan DBMS yang dipakai.</li><li><strong>DBMS</strong>: software yang berperan mengelola, menyimpan, dan mengambil data kembali - MySQL, MS Access, Oracle, MongoDB.</li><li><strong>User</strong>: pengguna yang berinteraksi langsung dengan database; empat tipe: programmer aplikasi, user mahir (casual user), user umum (end user), dan user khusus (specialized user).</li><li><strong>Aplikasi</strong>: perangkat lunak lain sesuai kebutuhan pemakai - MS Visual Basic, Java, PHP.</li><li>Disebutkan pula bahwa kelima komponen itu mengelilingi inti berupa <strong>basis data</strong>, yaitu sekumpulan data terorganisir sehingga mudah disimpan, diakses, dan dimanipulasi.</li></ul>",
      src: "Materi 1 - Konsep Database, h. 12-13"
    },
    {
      id: 3,
      question: "Jelaskan struktur DBMS yang terdiri atas Query Processor, Storage Manager, Transaction Manager, dan Physical Storage.",
      answer: "Poin yang harus muncul:<ul><li><strong>Query Processor</strong>: komponen yang mengubah bentuk query ke dalam database; berisi DDL interpreter dan DML compiler serta query evaluation-optimization. Menerima masukan berupa schema definitions, queries, dan schema modifications.</li><li><strong>Storage Manager</strong>: menyediakan interface antara basis data dengan program aplikasi dan query yang ditujukan ke sistem; bertanggung jawab atas interaksi dengan file manager, efisiensi penyimpanan, serta memperoleh dan meng-update data.</li><li><strong>Transaction Manager</strong>: mengontrol proses yang berjalan bersamaan berdasarkan query processing terhadap storage agar tercapai konsistensi (consistency) dan daya tahan (durability).</li><li><strong>Physical Storage</strong>: lapisan paling bawah yang berisi data dan metadatanya.</li></ul>",
      src: "Materi 1 - Konsep Database, h. 21-22"
    },
    {
      id: 4,
      question: "Jelaskan tiga level arsitektur basis data (eksternal, konseptual, internal) dan berikan contoh isinya.",
      answer: "Poin yang harus muncul:<ul><li><strong>Level Eksternal</strong>: level yang berhubungan langsung dengan pengguna (user); user hanya melihat struktur data sesuai kebutuhannya sehingga setiap user dapat memiliki pandangan berbeda. Contoh view: <em>NIM, Nama, Alamat, Jekel</em> dan <em>NIM, Nama, Agama, Hobi</em>.</li><li><strong>Level Konseptual</strong>: level administrator database; mendefinisikan hubungan antar data secara logik sehingga diperlukan struktur data lengkap. Contoh: gabungan seluruh field <em>NIM, Nama, Alamat, Jekel, Agama, Hobi</em>.</li><li><strong>Level Internal</strong>: level tempat data disimpan secara fisik dalam bentuk kode, teks, angka, atau bit; mendefinisikan alokasi ruang penyimpanan data, deskripsi data dalam penyimpanan, kompresi data (agar lebih hemat), dan enkripsi data (agar lebih aman). Contoh: <em>struct Mahasiswa</em> dengan tipe tiap field dan <em>Index</em>.</li><li>Disebutkan urutan lapisan: User-View - Eksternal - Konseptual - Internal - Database.</li></ul>",
      src: "Materi 2 - Model Database, h. 4-6"
    },
    {
      id: 5,
      question: "Sebutkan dan jelaskan enam tahapan Database Life Cycle (DBLC) beserta kegiatan pada setiap tahapannya.",
      answer: "Poin yang harus muncul (urutan):<ol><li><strong>Pengumpulan dan analisis kebutuhan data</strong>: menentukan area aplikasi mayor dan kelompok pemakai; mempelajari dokumen yang sudah ada (policy manual, form, report, struktur organisasi); menganalisis lingkungan operasi, tipe transaksi, frekuensi, dan aliran informasi; menulis respon kuesioner pemakai potensial.</li><li><strong>Desain konseptual (Desain Skema Konseptual)</strong>: memberikan gambaran lengkap struktur basis data (arti, hubungan, batasan-batasan); bersifat tetap, alat komunikasi pemakai-designer-analis; harus mampu menyatakan relationship dan batasan, berupa diagram, formal dan minimum (tanpa duplikasi), serta simple. Tools: ERD atau EERD.</li><li><strong>Pemilihan DBMS</strong>: empat langkah menurut Connoly - lihat informasi DBMS dari referensi, buat daftar 2 atau 3 produk, evaluasi produk, rekomendasi dan buat reportnya.</li><li><strong>Desain logik (Pemetaan Model Data)</strong>: membuat skema konseptual dan skema eksternal dalam model data dari DBMS terpilih; dua bentuk pemetaan, yaitu system-independent mapping dan penyesuaian skema ke DBMS spesifik yang hasilnya berupa pernyataan DDL.</li><li><strong>Desain basis data secara fisik</strong>: memilih struktur penyimpanan dan jalur akses pada file basis data untuk penampilan terbaik; berkaitan dengan struktur penyimpanan fisik, penempatan record, dan jalur akses. Petunjuk pemilihannya: waktu respon, penggunaan ruang penyimpanan, dan transaction throughput.</li><li><strong>Implementasi basis data</strong>: DBA dan desainer memakai pernyataan DDL dan SDL untuk membuat skema serta file basis data kosong; basis data dipopulasikan data; rutin konversi bila memindahkan data dari sistem lama; transaksi diimplementasikan lewat aplikasi programmer; uji coba kode dengan perintah DML; setelah itu tahap operasi dimulai.</li></ol>",
      src: "Materi 2 - Model Database, h. 14-21"
    },
    {
      id: 6,
      question: "Bandingkan basis data terpusat (centralized database) dan basis data terdistribusi (distributed database) dari segi definisi, kelebihan, dan kekurangan.",
      answer: "Poin yang harus muncul:<ul><li><strong>Definisi</strong> - terpusat: disimpan, terletak, dan dipelihara di satu lokasi saja, dimodifikasi dan dikelola dari lokasi itu, diakses melalui koneksi internet (LAN, WAN), biasa dipakai institusi/organisasi. Terdistribusi: terdiri dari beberapa basis data yang saling terhubung dan tersebar di lokasi fisik berbeda, tiap lokasi dapat dikelola secara independen, komunikasinya memakai jaringan komputer.</li><li><strong>Kelebihan terpusat</strong>: data di satu lokasi sehingga lebih mudah diakses dan dikoordinasikan; redundansi data sangat minim; lebih murah.</li><li><strong>Kekurangan terpusat</strong>: lalu lintas data lebih banyak; jika terjadi kegagalan pada sistem terpusat maka seluruh data ikut musnah.</li><li><strong>Kelebihan terdistribusi</strong>: mudah diakses dari jaringan yang berbeda; lebih aman dibandingkan basis data terpusat.</li><li><strong>Kekurangan terdistribusi</strong>: sangat mahal dan sulit dipelihara karena kerumitannya; sulit memberikan tampilan yang seragam karena data tersebar.</li><li>Pembanding lain dari tabel: waktu akses lebih lama untuk multipel user pada yang terpusat dan lebih sedikit pada yang terdistribusi; pengelolaan-modifikasi-backup lebih mudah pada yang terpusat; konsistensi data lebih banyak pada yang terpusat, sedangkan yang terdistribusi kurang konsisten karena replikasi; pada kegagalan, pengguna terpusat tidak bisa mengakses sedangkan terdistribusi masih punya akses ke basis data lain.</li></ul>",
      src: "Materi 2 - Model Database, h. 23-27"
    },
    {
      id: 7,
      question: "Bedakan superkey, candidate-key, dan key primer. Sebutkan pula kriteria yang menjadi dasar pemilihan key primer.",
      answer: "Poin yang harus muncul:<ul><li><strong>Key</strong> secara umum: satu atau gabungan beberapa atribut yang dapat membedakan semua baris data (row) dalam tabel secara unik.</li><li><strong>Superkey</strong>: satu atau lebih atribut (kumpulan atribut) yang dapat membedakan setiap baris data dalam sebuah tabel secara unik.</li><li><strong>Candidate-key</strong>: kumpulan atribut <em>minimal</em> yang dapat membedakan setiap baris data secara unik.</li><li><strong>Key primer (primary-key)</strong>: kandidat yang dipilih menjadi acuan utama.</li><li>Kriteria pemilihan key primer: key tersebut lebih sering/lebih natural dijadikan acuan; key tersebut lebih ringkas; jaminan keunikan key tersebut lebih baik.</li><li>Disebutkan pula <strong>atribut deskriptif</strong>: atribut yang tidak menjadi anggota key primer (contoh: nama_mhs, alamat_mhs, tgl_lahir, kota).</li></ul>",
      src: "Materi 3 - ERM, h. 15"
    },
    {
      id: 8,
      question: "Jelaskan tiga kelompok jenis atribut (simple/composite, single-valued/multivalued, derived) beserta contoh dari materi. Kaitkan pula dengan mandatory dan non mandatory attribute.",
      answer: "Poin yang harus muncul:<ul><li><strong>Simple attribute</strong>: atribut atomik yang tidak dapat dibagi lagi menjadi subbagian yang lebih kecil (contoh: NIM).</li><li><strong>Composite attribute</strong>: atribut yang dapat dibagi menjadi sub-atribut yang lebih kecil dan bermakna (contoh: nama menjadi nama_depan, nama_tengah, nama_belakang; alamat menjadi jalan, kota, provinsi, kode_pos; dapat bertingkat, misal alamat_jalan menjadi nama_jalan, nomor_blok, nomor_rumah).</li><li><strong>Single-valued attribute</strong>: atribut yang memiliki paling banyak satu nilai untuk setiap baris data (contoh: NIM, nama, tgl_lahir).</li><li><strong>Multivalued attribute</strong>: atribut yang dapat diisi lebih dari satu nilai tetapi jenisnya sama (contoh: hobby; ada pula yang tidak memiliki nilai).</li><li><strong>Derived attribute</strong>: nilainya diambil dari atribut lain, contoh mhs_usia = tanggal sistem - tanggal_lahir.</li><li><strong>Mandatory attribute</strong>: atribut yang harus berisi data dan tidak boleh kosong (contoh: email, password). <strong>Non mandatory attribute</strong>: boleh dikosongkan dan menggunakan nilai NULL bila belum siap atau tidak ada (contoh: tlp, no_fax, gelar, berat_badan).</li></ul>",
      src: "Materi 3 - ERM, h. 16-21"
    },
    {
      id: 9,
      question: "Jelaskan pengertian kardinalitas relasi dan empat bentuknya, lalu tentukan kardinalitas untuk kasus: (a) dosen-jurusan di FIKOM UDB, (b) mahasiswa-jurusan, (c) anggota-buku perpustakaan.",
      answer: "Poin yang harus muncul:<ul><li><strong>Kardinalitas relasi</strong>: jumlah maksimum entitas yang dapat berelasi dengan entitas pada himpunan entitas yang lain.</li><li>Empat bentuk antara himpunan entitas A dan B: <strong>1:1</strong>, <strong>1:N</strong>, <strong>N:1</strong>, <strong>M:N</strong>.</li><li><strong>1:1</strong>: setiap entitas di A berhubungan dengan paling banyak satu entitas di B, dan sebaliknya. Contoh dosen-jurusan: satu dosen mengepalai satu jurusan.</li><li><strong>1:N</strong>: setiap entitas A berhubungan dengan banyak entitas B tetapi tidak sebaliknya. Contoh jurusan-mahasiswa: satu jurusan dapat dipilih beberapa mahasiswa, tetapi mahasiswa hanya memilih satu jurusan. Kebalikannya disebut <strong>N:1</strong>.</li><li><strong>M:N</strong>: entitas A berhubungan dengan banyak entitas B dan sebaliknya. Contoh anggota-buku: seorang anggota meminjam beberapa buku dan setiap buku dapat dipinjam beberapa anggota.</li></ul>",
      src: "Materi 3 - ERM, h. 25-29"
    },
    {
      id: 10,
      question: "Sebutkan notasi-notasi ERD dan fungsinya: persegi panjang, belah ketupat, elip, elip bergaris bawah, elip putus-putus, double elip, dan garis/link.",
      answer: "Poin yang harus muncul:<ul><li><strong>Persegi panjang</strong>: menyatakan himpunan entitas.</li><li><strong>Belah ketupat</strong>: menyatakan himpunan relasi.</li><li><strong>Linkaran/elip</strong>: menyatakan atribut; dalam notasi atribut berlapis, elip juga dipakai untuk composite attribute.</li><li><strong>Elip dengan garis bawah (underline)</strong>: atribut yang berfungsi sebagai key.</li><li><strong>Elip garis putus-putus</strong>: atribut turunan (derived attribute).</li><li><strong>Double elip</strong>: multi-value attribute.</li><li><strong>Garis/link</strong>: penghubung antara himpunan relasi dengan himpunan entitas, dan antara himpunan entitas dengan atributnya.</li><li>Disebutkan pula tabel notasi kardinalitas: 1:1, 1:N, N:1, N:N.</li></ul>",
      src: "Materi 4 - ERD, h. 7-9"
    },
    {
      id: 11,
      question: "Uraikan lima tahapan pembuatan ERD dan apa yang dikerjakan pada masing-masing tahap.",
      answer: "Poin yang harus muncul (urutan):<ol><li><strong>01 Entitas</strong>: mengidentifikasi dan menetapkan seluruh entitas yang akan terlibat.</li><li><strong>02 Atribut</strong>: menentukan atribut-atribut key dari masing-masing himpunan entitas.</li><li><strong>03 Relasi &amp; Key</strong>: mengidentifikasi dan menetapkan seluruh himpunan relasi di antara himpunan-himpunan entitas yang ada beserta foreign-key-nya.</li><li><strong>04 Kardinalitas Relasi</strong>: menentukan derajat/kardinalitas relasi untuk setiap himpunan relasi.</li><li><strong>05 Atribut Deskriptif</strong>: melengkapi himpunan entitas dan himpunan relasi dengan atribut-atribut deskriptif (non key).</li></ol>",
      src: "Materi 4 - ERD, h. 11"
    },
    {
      id: 12,
      question: "Berdasarkan kasus Sistem Informasi Akademik (KHS) pada materi, tentukan himpunan entitas beserta key-nya, nama himpunan relasi, atribut yang menempel pada relasi, dan foreign key-nya.",
      answer: "Poin yang harus muncul:<ul><li>Entitas hasil tahap 01: <strong>MAHASISWA, DOSEN, MATAKULIAH, NILAI</strong>.</li><li>Key masing-masing: MAHASISWA = <em>NIM</em>; DOSEN = <em>NIP</em>; MATAKULIAH = <em>kode_mk</em> (data disimpan dengan kode unik sehingga tidak ada kode yang sama).</li><li>Atribut contoh: MAHASISWA (nama_mhs, jenis_kel, jurusan, alamat, email, tlp); MATAKULIAH (mk, sks, jurusan); DOSEN (nama_dosen, jenis_kel, alamat, email, tlp).</li><li>Himpunan relasi: <strong>MENILAI</strong> - entitas NILAI pada tahap awal berubah menjadi relasi pada tahap relasi &amp; key.</li><li>Atribut yang menempel pada relasi MENILAI: <em>kehadiran, tugas, uts, uas</em> (nilai yang diinput berupa angka untuk setiap komponen penilaian; KHS menampilkan nilai dalam bentuk indeks).</li><li>Foreign key pada relasi MENILAI: <em>NIM</em>, <em>kode_mk</em>, dan <em>NIP</em>.</li><li>Atribut deskriptif tambahan pada tahap 05: <em>ipk, thn_ajar, kelas, thn_msk</em>.</li><li>Ketentuan relasi: satu mahasiswa dapat mengikuti satu atau lebih matakuliah; matakuliah dapat diampu satu atau beberapa dosen; dosen dapat mengampu lebih dari satu matakuliah.</li></ul>",
      src: "Materi 4 - ERD, h. 13, 15-20"
    },
    {
      id: 13,
      question: "Sebutkan dan jelaskan empat aturan umum transformasi model data dari Diagram E-R menjadi basis data fisik.",
      answer: "Poin yang harus muncul:<ol><li>Konteks: pemetaan dilakukan dari model data yang digambarkan dengan Diagram E-R (level konseptual dalam abstraksi data) menjadi basis data fisik (level fisik dalam abstraksi data).</li><li><strong>Aturan 1</strong>: setiap himpunan entitas diimplementasikan sebagai sebuah tabel (file data).</li><li><strong>Aturan 2 - relasi 1:1</strong>: direpresentasikan dalam bentuk penambahan/penyertaan atribut-atribut relasi ke tabel yang mewakili salah satu dari kedua himpunan entitas.</li><li><strong>Aturan 3 - relasi 1-N</strong>: atribut key dari himpunan entitas pertama (berderajat 1) dicantumkan ke tabel yang mewakili himpunan entitas kedua (berderajat N); atribut key tersebut menjadi atribut tambahan bagi himpunan entitas kedua.</li><li><strong>Aturan 4 - relasi N-N</strong>: diwujudkan dalam bentuk tabel (file data) khusus yang memiliki field, tepatnya foreign key, yang berasal dari key-key himpunan entitas yang dihubungkannya.</li></ol>",
      src: "Materi 6 - Transfer Model Data, h. 4-8"
    },
    {
      id: 14,
      question: "Bandingkan implementasi himpunan entitas kuat dengan himpunan entitas lemah/sub entitas. Jelaskan pula mengapa relasi MENGAMPU antara DOSEN dan MATAKULIAH menghasilkan Tabel Pengampu.",
      answer: "Poin yang harus muncul:<ul><li>Keduanya diimplementasikan dalam bentuk tabel sebagaimana himpunan entitas kuat.</li><li>Beda: himpunan entitas kuat sudah dapat langsung menjadi tabel utuh/sempurna walaupun tanpa melihat relasinya dengan himpunan entitas lain; sedangkan himpunan entitas lemah dan sub entitas hanya dapat ditransformasikan menjadi tabel dengan menyertakan atribut key yang ada di himpunan entitas kuat yang berelasi dengannya.</li><li>Relasi MENGAMPU berderajat N-N (satu dosen mengampu lebih dari satu matakuliah dan satu matakuliah dapat diampu lebih dari satu dosen), sehingga menurut aturan 4 harus diwujudkan sebagai tabel khusus.</li><li>Tabel Pengampu berisi <em>NIP</em> dan <em>Kode_mk</em> (foreign key dari key kedua himpunan entitas) ditambah atribut relasi <em>Thn_ajar</em> dan <em>kelas</em>; slide menyebutnya tabel khusus yang mewakili himpunan relasi.</li><li>Tabel Dosen dan Tabel Matakuliah tetap berdiri sendiri sebagai tabel hasil aturan 1.</li></ul>",
      src: "Materi 6 - Transfer Model Data, h. 8-9, 11"
    },
    {
      id: 15,
      question: "Jelaskan perbedaan implementasi relasi tunggal (unary relation) berderajat 1:N dan berderajat M:N, serta bagaimana relasi ganda (redundant relation) diimplementasikan.",
      answer: "Poin yang harus muncul:<ul><li>Implementasi relasi tunggal dari/ke himpunan entitas yang sama tergantung pada derajat relasinya.</li><li><strong>1:N</strong>: diimplementasikan dengan menggunakan field key dua kali tetapi untuk fungsi yang berbeda. Pada himpunan entitas A dengan atribut x (key) dan y, field x ditambahkan kembali ke tabel A; karena nama field dalam satu tabel harus unik, field x yang kedua diganti namanya sesuai fungsi atau relasinya.</li><li><strong>M:N</strong>: diimplementasikan dengan membentuk tabel baru yang merepresentasikan relasi tersebut; tabel baru itu mendapatkan field dari semua atribut relasi (jika ada) ditambah atribut key dari himpunan entitasnya.</li><li><strong>Relasi ganda</strong>: implementasinya ditinjau pada masing-masing relasi tanpa terikat satu sama lain, berdasarkan derajat relasi di masing-masing relasi tersebut.</li><li>Contoh: relasi mengajar berderajat satu-ke-banyak sehingga field <em>kode_dos</em> ditambahkan ke tabel Kuliah; relasi Menguasai berderajat banyak-ke-banyak sehingga dinyatakan dalam tabel khusus dengan dua field, yaitu <em>kode_dos</em> dan <em>kode_kul</em>.</li></ul>",
      src: "Materi 6 - Transfer Model Data, h. 14, 16, 22"
    },
    {
      id: 16,
      question: "Jelaskan pengertian dan tujuan normalisasi, ciri-ciri rancangan database yang buruk, serta tahapan bentuk normal beserta aksi pada tiap transisinya.",
      answer: "Poin yang harus muncul:<ul><li><strong>Pengertian</strong> (salah satu rumusan slide): normalisasi merupakan teknik dalam logical desain sebuah basis data yang mengelompokkan atribut dari suatu relasi sehingga membentuk struktur relasi yang baik tanpa redundansi; juga disebut teknik mengorganisasi data ke dalam tabel-tabel untuk memenuhi kebutuhan pemakai dalam suatu organisasi, dan proses pembentukan struktur basis data sehingga sebagian besar ambiguitas dapat dihilangkan.</li><li><strong>Tujuan</strong>: minimalisasi redundansi (pengulangan data), memudahkan identifikasi entitas, dan mempermudah pemodifikasian data.</li><li><strong>Ciri rancangan buruk</strong>: data yang sama tersimpan di beberapa tempat (file atau record); ketidakmampuan menghasilkan informasi tertentu; terjadi kehilangan informasi; redundansi/duplikasi yang memboroskan ruang dan menyulitkan updating; timbulnya null value. Kehilangan informasi dapat terjadi bila dekomposisi yang dilakukan keliru.</li><li><strong>Proses</strong>: data diuraikan dalam bentuk tabel lalu dianalisis berdasarkan persyaratan tertentu ke beberapa tingkat; bila belum memenuhi, tabel dipecah menjadi tabel yang lebih sederhana sampai mencapai bentuk optimal.</li><li><strong>Tahapan dan aksinya</strong>: Bentuk Tidak Normal - hilangkan perulangan group - 1NF - hilangkan ketergantungan sebagian - 2NF - hilangkan ketergantungan transitif - 3NF - hilangkan anomali hasil ketergantungan fungsional - BCNF - hilangkan ketergantungan multivalue - 4NF - hilangkan anomali yang tersisa - 5NF.</li><li>Pengelompokan: 1NF, 2NF, 3NF, BCNF berdasarkan keys and functional dependencies; 4NF dan 5NF berdasarkan keys and multi-valued dependencies.</li></ul>",
      src: "Materi 7 - Normalisasi, h. 4-9"
    },
    {
      id: 17,
      question: "Uraikan syarat bentuk normal 1NF, 2NF, 3NF, dan BCNF. Sebutkan pula tiga anomali pembaharuan yang muncul pada tabel yang belum ternormalisasi.",
      answer: "Poin yang harus muncul:<ul><li><strong>1NF</strong>: seluruh atribut harus simple/atomic dan tidak dapat dibagi-bagi lagi; tidak boleh ada atribut composit maupun multivalue; tidak boleh mengandung grup atribut yang berulang. Tujuannya agar semantik tabel lebih eksplisit (say anything once) dan seluruh operator aljabar relasional dapat diterapkan.</li><li><strong>2NF</strong>: harus memenuhi 1NF, menghilangkan redundansi, dan setiap atribut yang bukan kunci utama tergantung secara fungsional terhadap <em>seluruh</em> atribut kunci, bukan hanya sebagian (fully functionally dependent). Bila masih ada ketergantungan parsial maka ketergantungan itu dihilangkan melalui dekomposisi.</li><li><strong>3NF</strong>: harus sudah memenuhi 2NF dan tidak dijumpai ketergantungan transitif, yaitu ketergantungan fungsional antara dua atau lebih atribut yang bukan key. Caranya memisahkan atribut yang menjadi atribut detail (tidak tergantung langsung pada primary key).</li><li><strong>BCNF</strong>: setiap atribut kunci pada relasi adalah kunci kandidat (candidate key), yaitu atribut-atribut entitas yang mungkin dapat digunakan sebagai kunci. BCNF ditemukan R.F. Boyce dan E.F. Codd; setiap BCNF adalah 3NF, tetapi 3NF belum tentu BCNF. Secara praktis tujuan rancangan cukup sampai 3NF.</li><li><strong>Tiga anomali</strong>: penyisipan (insert) - saat memasukkan matakuliah, data NIDN dan data lain harus ikut dimasukkan; penghapusan (delete) - menghapus NIDN tertentu membuat informasi matakuliah ikut terhapus; modifikasi (update) - memperbarui data matakuliah mengharuskan update pada semua baris sehingga tidak efisien.</li></ul>",
      src: "Materi 7 - Normalisasi, h. 21-28"
    },
    {
      id: 18,
      question: "Perhatikan kasus nota penjualan: tentukan field yang merupakan grup berulang, kunci yang dipakai, hasil normalisasi kedua, dan alasan kolom Terbilang serta Jumlah dihapus pada normalisasi ketiga. Kapan denormalisasi dibenarkan?",
      answer: "Poin yang harus muncul:<ul><li><strong>Grup berulang</strong> pada tabel belum normal: No_Nota, DateTime_Nota, Nama_Plg, Alm_Plg, Kota_Plg, Total, dan Terbilang.</li><li><strong>Kunci</strong>: yang dapat dijadikan kunci adalah No_Nota, Kode_Plg (ditambahkan sebagai kunci data pelanggan), dan Kode_Brg (ditambahkan sebagai kunci data barang); duplikasi dihilangkan dengan mencari ketergantungan parsial.</li><li>Aturan pemisahan: field yang tergantung pada satu field dipisah dengan tepat - Kode_Plg menjelaskan Nama_Plg, Alm_Plg, Kota_Plg, KdPos_Plg; Kode_Brg menjelaskan Nama_Brg, Satuan, Harga_Brg; No_Nota menjelaskan DateTime_Nota, Kode_Plg, Kode_Brg, Qty, Harga, Total.</li><li><strong>Empat tabel hasil</strong>: TABEL PELANGGAN, TABEL BARANG, TABEL JUAL Header, dan TABEL JUAL Detail.</li><li><strong>Alasan tahap ketiga</strong>: Terbilang merupakan hasil penjabaran dari Total sehingga tidak tergantung penuh pada field kunci, begitu pula Jumlah yang merupakan hasil Qty x Harga; keduanya dihapus.</li><li><strong>Denormalisasi</strong> dibenarkan karena normalisasi hanya pendekatan, bukan aturan baku DBMS; bersifat normatif sehingga boleh dilanggar demi kecepatan proses (efisiensi) dan pelayanan informasi yang tepat waktu. Bentuknya: atribut turunan (Cost = Qty * Price), atribut yang berlebihan (Program Studi padahal NIM sudah mencerminkannya), summary table, dan membiarkan relasi transitif dalam satu tabel. Konsekuensinya: redundancy, not atomic, dan pemborosan ruang.</li></ul>",
      src: "Materi 7 - Normalisasi, h. 32-35, 37"
    }
  ];

  window.QUIZ_BANKS = window.QUIZ_BANKS || {};

  window.QUIZ_BANKS.prediksi = {
    id: "prediksi",
    name: "Soal Prediksi",
    kicker: "disusun dari materi",
    accent: "#55e2ca",
    note:
      "Prediksi soal dari enam slide di folder ../materi: Konsep Database, Model Database, ERM, ERD, Transfer Model Data ke Database, dan Normalisasi. Terpisah dari bank A1 dan tidak dicampur; tiap butir punya rujukan nomor slide.",
    sources: [
      "materi/1. Konsep Database",
      "materi/2. Model Database",
      "materi/3. Entity Relational Model",
      "materi/4. Entity Relational Diagram",
      "materi/6. Transfer Model Data ke Database",
      "materi/7. Normalisasi"
    ],
    secondsPerQuestion: 45,
    mcq: MCQ,
    essay: ESSAY
  };
})();
