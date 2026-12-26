/* =====================================================================
   ISI WEBSITE — paling mudah diubah lewat dashboard.html.
   Yang dikosongkan ("") otomatis tidak ditampilkan di website.
   ===================================================================== */
window.KONTEN = {
  profil: {
    kalimat: "Saya mendesain, lalu membangunnya jadi web dengan vibe coding. Web developer dan desainer grafis lepas, berkarya sejak 2021.",
    foto: "assets/images/zulfi.webp"
  },

  desain: [
    {
      judul: "Dies Maulidiyah XXIV Mayapada",
      jenis: "Banner acara · Universitas PGRI Sumenep",
      gambar: "assets/images/mayapada.webp",
      alt: "Banner perayaan 24 tahun Mayapada dengan ilustrasi pendaki dan enam agenda kegiatan.",
      rasio: 1.5
    },
    {
      judul: "Ayo Mondok — Lima Variasi Warna",
      jenis: "Seri umbul-umbul · Pondok Pesantren Nurul Furqon",
      gambar: "assets/images/nurul-furqon-5-variasi.webp",
      alt: "Lima umbul-umbul Ayo Mondok berdampingan dengan ilustrasi dua santri dan variasi garis lengkung hijau, biru, dan kuning.",
      rasio: 3000 / 2366
    },
    {
      judul: "Open PO Kaos Harlah 78",
      jenis: "Poster promosi · P4NJ Jabodetabek-Banten",
      gambar: "assets/images/kaos-harlah-78.webp",
      alt: "Poster hijau dan kuning untuk pemesanan 27 desain kaos Harlah ke-78 PP Nurul Jadid, dengan contoh kaos Trilogi dan Sadar.",
      rasio: 0.8
    }
  ],

  keahlian: [
    {
      judul: "Pengembangan web",
      keterangan: "Full-stack developer lepas sejak 2024",
      deskripsi: "Website dan aplikasi web yang dibangun dengan vibe coding, yaitu ngoding bersama AI, dari tampilan depan sampai API dan basis data.",
      alat: "Laravel, React, Next.js, TypeScript, Node.js, Tailwind CSS, Firebase, REST API, Git"
    },
    {
      judul: "Desain grafis dan UI",
      keterangan: "Desainer lepas sejak 2022",
      deskripsi: "Identitas visual, materi promosi, dan rancangan antarmuka yang siap dibangun.",
      alat: "Adobe Photoshop, CorelDRAW, Figma"
    },
    {
      judul: "Video pendek",
      keterangan: "",
      deskripsi: "Video vertikal untuk Reels dan Shorts, baik dengan talent maupun animasi.",
      alat: ""
    }
  ],

  kontak: {
    // Format internasional tanpa + dan tanpa spasi, contoh: "6281234567890".
    // Jika diisi, form kontak otomatis terkirim lewat WhatsApp.
    whatsapp: "",
    // Dipakai form kontak selama nomor WhatsApp masih kosong.
    email: "hello@zulfizibyan.dev"
  },

  sosial: {
    GitHub: "https://github.com/achzulfizibyan",
    LinkedIn: "",
    Instagram: "",
    Dribbble: "",
    X: ""
  },

  // Proyek pertama tampil paling besar.
  proyek: [
    {
      judul: "ShopTech",
      jenis: "Platform e-commerce",
      deskripsi: "Toko online lengkap dengan dashboard admin, manajemen produk, pembayaran, dan analitik real-time.",
      teknologi: ["Next.js", "TypeScript", "Prisma", "Stripe"],
      gambar: "assets/images/project-ecommerce.webp",
      demo: "",
      github: ""
    },
    {
      judul: "Synergy",
      jenis: "Dashboard analitik SaaS",
      deskripsi: "Visualisasi data interaktif, laporan real-time, dan manajemen tim dalam satu dashboard.",
      teknologi: ["React", "TypeScript", "D3.js", "Node.js"],
      gambar: "assets/images/project-saas.webp",
      demo: "",
      github: ""
    },
    {
      judul: "ZenithFlow",
      jenis: "Aplikasi manajemen tugas",
      deskripsi: "Papan Kanban dengan kolaborasi tim real-time dan integrasi kalender.",
      teknologi: ["Next.js", "Socket.io", "MongoDB", "Tailwind CSS"],
      gambar: "assets/images/project-taskapp.webp",
      demo: "",
      github: ""
    }
  ],

  // Isi hanya dengan ucapan asli dari klien. Bagian testimoni baru muncul
  // setelah ada minimal satu. Contoh format:
  // { kutipan: "…", nama: "…", peran: "Jabatan, Perusahaan" }
  testimoni: []
};
