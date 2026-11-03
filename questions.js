/* Bank soal A1: UTS Basis Data.
   Sumber transkripsi: folder ../soal (20 foto) dan ../jawaban (4 foto).
   Urutan opsi dipertahankan persis seperti tampilan aslinya. */
(function () {
  "use strict";

  var ITEMS = [
    {
      id: 1,
      question:
        "Proses pada DBMS yang mendefinisikan tipe data, struktur, dan batasan (constraint) dari data yang disimpan dalam basis data disebut...",
      options: ["Sharing", "Manipulating", "Maintaining", "Defining"],
      answer: 3
    },
    {
      id: 2,
      question:
        "Manfaat sistem basis data yang bertujuan menghindari duplikasi data (redundansi) untuk menghemat ruang penyimpanan adalah...",
      options: [
        "Efisiensi Penyimpanan",
        "Kecepatan dan Kemudahan (Speed)",
        "Kelengkapan (Completeness)",
        "Ketersediaan (Availability)"
      ],
      answer: 0
    },
    {
      id: 3,
      question: "DBMS (Database Management System) berfungsi sebagai...",
      options: [
        "Sistem perangkat lunak untuk membuat, mengelola, dan mengakses basis data",
        "Perangkat keras untuk menyimpan data",
        "Bahasa pemrograman untuk aplikasi web",
        "Alat untuk menghubungkan basis data dengan printer"
      ],
      answer: 0
    },
    {
      id: 4,
      question:
        "Berdasarkan contoh analisis kebutuhan data pada Sistem Informasi Akademik, kelompok data yang dikategorikan sebagai Data Transaksi adalah...",
      options: ["Data Mahasiswa", "Data Dosen", "Data Mata Kuliah", "Data Nilai"],
      answer: 3
    },
    {
      id: 5,
      question: "Apa yang dimaksud dengan basis data?",
      options: [
        "Arsip dokumen fisik dalam sebuah lemari",
        "Kumpulan data terorganisir yang saling berhubungan dan dikelola dengan sistem tertentu",
        "Hanya data numerik dalam tabel Excel",
        "Kumpulan file teks yang tersimpan dalam komputer"
      ],
      answer: 1
    },
    {
      id: 6,
      question:
        "Data yang telah diorganisasikan, disimpan, dan diolah sehingga memiliki arti tertentu serta dapat digunakan untuk proses pengambilan keputusan dinamakan...",
      options: ["Berkas", "Entitas", "Data", "Informasi"],
      answer: 3
    },
    {
      id: 7,
      question:
        "Tahapan kedua dalam <em>Database Life Cycle</em> (DBLC) setelah tahapan Pengumpulan dan Analisis Kebutuhan Data adalah...",
      options: [
        "Desain Skema Konseptual",
        "Desain Basis Data Logik",
        "Desain Basis Data Fisik",
        "Pemilihan DBMS"
      ],
      answer: 0
    },
    {
      id: 8,
      question:
        "Karakteristik utama yang membedakan basis data terdistribusi (<em>distributed database</em>) dari basis data terpusat adalah...",
      options: [
        "Data disimpan dan dipelihara hanya pada satu lokasi saja",
        "Memberikan tampilan yang seragam dan konsisten secara mudah kepada pengguna",
        "Lalu lintas data dalam jaringan jauh lebih padat daripada sistem terpusat",
        "Terdiri dari beberapa basis data yang saling terhubung dan tersebar di lokasi fisik berbeda"
      ],
      answer: 2
    },
    {
      id: 9,
      question:
        "Karakteristik atau sifat yang melekat dan menjelaskan suatu objek/entitas dinamakan...",
      options: ["Key Data Element", "Enterprise", "Atribut (Attribute)", "Record"],
      answer: 2
    },
    {
      id: 10,
      question:
        "Level arsitektur basis data yang berhubungan langsung dengan pengguna (<em>user</em>) sehingga pengguna hanya dapat melihat struktur data sesuai dengan kebutuhannya adalah...",
      options: ["Level Internal", "Level Konseptual", "Level Fisik", "Level Eksternal"],
      answer: 3
    },
    {
      id: 11,
      question:
        "Keuntungan utama dari basis data terdistribusi dibandingkan dengan basis data terpusat dalam hal ketersediaan (<em>availability</em>) dan keandalan (<em>reliability</em>) adalah...",
      options: [
        "Memiliki biaya operasional awal yang jauh lebih murah daripada basis data terpusat",
        "Membutuhkan arsitektur dan pemeliharaan sistem yang sangat sederhana",
        "Tidak memerlukan koneksi jaringan dalam pertukaran data",
        "Jika salah satu <em>site</em> mengalami kegagalan, <em>site</em> lain masih dapat terus beroperasi"
      ],
      answer: 3
    },
    {
      id: 12,
      question:
        "Komponen DBMS yang bertugas memanipulasi penyimpanan file dan mengatur alokasi ruang penyimpanan pada disk adalah...",
      options: ["DDL Compiler", "Query Processor", "File Manager", "Database Manager"],
      answer: 2
    },
    {
      id: 13,
      question:
        "Pengaturan mengenai alokasi ruang penyimpanan data, deskripsi data dalam penyimpanan, kompresi data, dan enkripsi data dilakukan pada level...",
      options: ["Level Konseptual", "Level Logik", "Level Internal", "Level Eksternal"],
      answer: 2
    },
    {
      id: 14,
      question:
        "Kemampuan untuk mengubah skema konseptual tanpa harus mengubah skema eksternal atau program aplikasi pengguna dinamakan...",
      options: [
        "Data Redundancy",
        "Physical Data Independence",
        "Data Integrity",
        "Logical Data Independence"
      ],
      answer: 3
    },
    {
      id: 15,
      question:
        "Salah satu kekurangan utama dari sistem basis data terpusat (<em>centralized database</em>) adalah...",
      options: [
        "Memiliki tingkat redundansi data yang tinggi",
        "Biaya yang sangat mahal dibanding basis data terdistribusi",
        "Pengelolaan dan backup basis data sangat rumit",
        "Jika terjadi kegagalan sistem terpusat, maka pengguna tidak dapat mengakses basis data"
      ],
      answer: 3
    },
    {
      id: 16,
      question:
        "Bahasa dalam DBMS yang digunakan untuk memasukkan, mengambil, dan mengubah data didalam basis data dinamakan...",
      options: [
        "Storage Definition Language (SDL)",
        "Data Definition Language (DDL)",
        "Data Manipulation Language (DML)",
        "Data Control Language (DCL)"
      ],
      answer: 2
    },
    {
      id: 17,
      question:
        "Gabungan dari sejumlah elemen data (field) yang saling berhubungan disebut...",
      options: ["Metadata", "Database", "Berkas (File)", "Rekaman (Record)"],
      answer: 3
    },
    {
      id: 18,
      question: "Contoh DBMS yang umum digunakan adalah...",
      options: ["Microsoft Word", "Ms. Excel", "SQL", "MySQL"],
      answer: 3
    },
    {
      id: 19,
      question: "Perbedaan utama antara basis data dan file non-database adalah...",
      options: [
        "Basis data memiliki pengelolaan terpusat dengan integritas data, file non-database tidak",
        "File non-database lebih aman dibanding basis data",
        "Basis data hanya menyimpan teks, file non-database menyimpan angka",
        "Basis data tidak bisa diakses oleh banyak pengguna"
      ],
      answer: 0
    },
    {
      id: 20,
      question: "Salah satu keuntungan penggunaan basis data adalah...",
      options: [
        "Data disimpan di banyak tempat berbeda tanpa keteraturan",
        "Integritas dan konsistensi data lebih terjamin",
        "Basis data hanya bisa diakses satu orang",
        "Proses pencarian data lebih lambat"
      ],
      answer: 1
    }
  ];

  /* Nomor foto kunci jawaban (folder ../jawaban) untuk tiap soal 1-20. */
  var KUNCI_FOTO = [2, 2, 1, 4, 1, 2, 3, 4, 2, 3, 4, 3, 3, 4, 4, 3, 2, 1, 1, 1];
  ITEMS.forEach(function (q, i) {
    q.src = "soal/foto_" + (i + 1) + " \u00b7 jawaban/foto_" + KUNCI_FOTO[i];
  });

  window.QUIZ_BANKS = window.QUIZ_BANKS || {};

  window.QUIZ_BANKS.a1 = {
    id: "a1",
    name: "Latihan Soal A1",
    kicker: "20 soal asli",
    accent: "#ffd84d",
    note:
      "Transkrip persis 20 foto soal UTS di folder ../soal dengan kunci dari 4 foto di folder ../jawaban. Semua tipe pilihan ganda.",
    sources: ["soal/ (20 foto)", "jawaban/ (4 foto)"],
    secondsPerQuestion: 30,
    mcq: ITEMS,
    essay: []
  };
})();
