/**
 * Data Portofolio - Nabilah Sahda Firjatullah
 * UI/UX Designer & Data Analyst
 */

const portfolioData = {
  profile: {
    name: "Nabilah Sahda Firjatullah",
    nickname: "Nabilah",
    initials: "NSF",
    taglineEyebrow: "nabilah@portfolio:~$ whoami",
    avatar: "assets/avatar-nabilah.jpg",
    badgeStatus: "Tersedia untuk Full-Time & Proyek UI/UX & Data",
    roles: [
      "UI/UX Design",
      "System Analyst"
    ],
    headline: "Transforming complex data into intuitive, human-centered digital experiences.",
    bio: "Lulusan S1 Sistem Informasi UPN 'Veteran' Jawa Timur (IPK 3.74) dengan passion kuat pada UI/UX Design dan Data Analysis. Berpengalaman di Infinite Learning (MSIB) dalam Design Thinking & Figma, serta Dinas Komunikasi dan Informatika Provinsi Jawa Timur dalam pengolahan data & statistik.",
    location: "Kab. Bekasi, Jawa Barat, Indonesia",
    email: "nabilahsahdaf@gmail.com",
    phone: "081288473857",
    whatsapp: "https://wa.me/6281288473857",
    cvUrl: "assets/CV-Nabilah-Sahda-Firjatullah.pdf",
    socialLinks: {
      email: "mailto:nabilahsahdaf@gmail.com",
      whatsapp: "https://wa.me/6281288473857",
      linkedin: "https://www.linkedin.com/in/nabilahsahdaf/",
      instagram: "https://www.instagram.com/nabilahsahdaf/?utm_source=ig_web_button_share_sheet",
      github: "https://github.com/nabilahsahdaf"
    },
    stats: [
      { label: "IPK Kumulatif", value: "3.74", suffix: "/4.00", icon: "academic-cap" },
      { label: "Proyek Unggulan", value: "4+", suffix: "Karya", icon: "sparkles" },
      { label: "Sertifikasi Resmi", value: "2", suffix: "Lisensi", icon: "badge-check" },
      { label: "Pelatihan Profesional", value: "4+", suffix: "MySkill", icon: "certificate" }
    ]
  },

  about: {
    story: `**Information Systems** graduate from Universitas Pembangunan Nasional "Veteran" Jawa Timur with a strong focus on **UI/UX Design, User Flow, and Prototyping**. Gained hands-on experience through the MSIB Independent Study program as a **Web Development & UI/UX Design intern at Infinite Learning - PT Kinema Systrans Multimedia**, covering the application of Design Thinking, user needs identification, flowchart and wireframe creation, and prototyping using Figma. Also experienced as a **Data Analyst Intern at Dinas Komunikasi dan Informatika Provinsi Jawa Timur (Bidang Data dan Statistik)**, processing, cleaning, and visualizing sector data using Python, SQL, and Looker Studio. Skilled in cross-team collaboration, creative thinking, detail-oriented, and committed to delivering projects on time.`,

    quickInfo: [
      { label: "Domisili", value: "Kab. Bekasi, Jawa Barat, Indonesia" },
      { label: "Pendidikan", value: "S1 Sistem Informasi - UPN 'Veteran' Jatim (2022 - 2026 • Lulus)" },
      { label: "IPK", value: "3.74 / 4.00" },
      { label: "Fokus Bidang", value: "UI/UX Design, System Analyst" },
      { label: "Bahasa", value: "Indonesia (Native), English (Certified EPT)" },
      { label: "Ketersediaan", value: "Full-time, Internship, Freelance, Collaboration" }
    ],

    principles: [
      {
        title: "User Empathy",
        description: "Memahami kebutuhan dan sudut pandang pengguna dalam proses desain.",
        icon: "heart"
      },
      {
        title: "Critical Thinking",
        description: "Mampu menganalisis masalah dan menyusun solusi berbasis data maupun riset pengguna.",
        icon: "moon"
      },
      {
        title: "Time Management",
        description: "Mampu mengatur prioritas dan menyelesaikan proyek sesuai deadline.",
        icon: "clock"
      },
      {
        title: "Team Collaboration",
        description: "Terbiasa bekerja dalam tim lintas divisi (developer, designer, data).",
        icon: "users"
      }
    ]
  },

  experiences: [
    {
      id: "exp-diskominfo",
      role: "Data Analyst",
      company: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
      period: "18 Feb 2025 - 30 Jun 2025",
      type: "Program Magang Resmi (Predikat BAIK)",
      location: "Surabaya, Jawa Timur",
      tagColor: "teal",
      summary: "Mengolah, menganalisis, dan memvisualisasikan data strategis sektoral pemerintah di Bidang Data dan Statistik dengan pencapaian Predikat BAIK.",
      achievements: [
        "Melakukan Data Cleaning & Exploratory Data Analysis (EDA) skala besar memanfaatkan Google Colab, Python (Pandas/NumPy), SQL, dan Microsoft Excel.",
        "Merancang dan membangun dashboard analitik interaktif berbasis Looker Studio untuk memudahkan pemangku kepentingan memantau tren data secara real-time.",
        "Menyusun dan menerbitkan Buku Infografis Data Kesehatan Jawa Timur dengan visualisasi data yang komunikatif, menarik, dan mudah dipahami publik."
      ],
      skills: ["Python", "SQL", "Looker Studio", "Google Colab", "Microsoft Excel", "EDA", "Data Visualization"],
      certificates: [
        {
          label: "Lihat Sertifikat Magang Diskominfo",
          title: "Sertifikat Program Magang - Bidang Data dan Statistik",
          issuer: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
          details: "Nomor: 000.6.5.6/923.2/114.1 /2025 • Predikat: BAIK • NIM: 22082010240",
          image: "assets/cert-magang-diskominfo.jpg"
        }
      ]
    },
    {
      id: "exp-infinite",
      role: "Web Development & UI/UX Design",
      company: "Infinite Learning - PT Kinema Systrans Multimedia",
      period: "06 Sep 2024 - 31 Des 2024",
      type: "MSIB Angkatan 7 Studi Independen Bersertifikat",
      location: "Batam / Hybrid",
      tagColor: "indigo",
      summary: "Mengembangkan produk digital berbasis Design Thinking mulai dari riset kebutuhan pengguna hingga prototipe interaktif dan frontend web.",
      achievements: [
        "Bertindak sebagai peran Hipster (pemberi konsep, perancang visual branding, dan penentu arah gaya kreatif produk dalam tim).",
        "Merancang rancang bangun UI/UX aplikasi mobile Agrofriend (platform pertanian digital terpadu untuk mendampingi petani mengoptimalkan hasil panen).",
        "Berkontribusi pada perancangan antarmuka dan pengembangan website Paddle Pals (sistem digital manajemen stok dan inventaris bagi komunitas nelayan).",
        "Menerapkan metodologi Design Thinking secara komprehensif: Empathize, Define problem, Ideate flowchart & wireframe, Prototype di Figma, dan Usability Testing."
      ],
      skills: ["Figma", "Design Thinking", "User Flow", "Wireframing", "Interactive Prototyping", "UI/UX Design", "HTML/CSS"],
      certificates: [
        {
          label: "Lihat Sertifikat Infinite Learning",
          title: "Certificate of Internship - Web Development Batch 7",
          issuer: "Infinite Learning (PT Kinema Systrans Multimedia)",
          details: "Number: 4621/IL-SIB/XII/2024 • ID: 10523839 • Batam, 31 Des 2024",
          image: "assets/cert-msib-infinite-learning.jpg"
        },
        {
          label: "Lihat Sertifikat MSIB Kemendikbud",
          title: "Sertifikat Kepesertaan MSIB Angkatan 7",
          issuer: "Pelaksana Pusat Kampus Merdeka (Kemendikbudristek)",
          details: "ID Kegiatan: 10523839 • NIM: 22082010240 • PT Kinema Systrans Multimedia",
          image: "assets/cert-msib-kemendikbud.jpg"
        }
      ]
    }
  ],

  projects: [
    {
      id: "agrofriend",
      title: "Agrofriend - Smart Farming Companion",
      category: "uiux",
      categoryLabel: "UI/UX Mobile App",
      badge: "Infinite Learning MSIB",
      year: "2024",
      thumbnail: "assets/project-agrofriend.jpg",
      summary: "Platform aplikasi mobile inovatif yang dirancang untuk membantu para petani memantau kesehatan tanaman, prakiraan cuaca pertanian, serta manajemen panen yang terukur.",
      role: "Hipster & Lead UI/UX Designer",
      tags: ["Figma", "Design Thinking", "User Flow", "Prototyping", "Mobile UI"],
      highlights: [
        "Riset pengguna mendalam mengenai tantangan petani tradisional dalam mendeteksi hama dan penyakit tanaman lebih dini.",
        "Pembuatan user journey, flowchart navigasi, serta wireframe low-fidelity hingga high-fidelity.",
        "Desain sistem terstruktur dengan palet warna natural yang nyaman bagi mata pengguna di luar ruangan.",
        "Prototipe interaktif Figma dengan animasi transisi micro-interaction yang intuitif."
      ],
      tools: ["Figma", "Canva", "FigJam", "Design Thinking"],
      figma: "https://www.figma.com/design/bcWPzHDoD3b96pYqDuhMkY/Argo-Friend?node-id=52-4295&t=1vqzy7DBfFb4CxaH-1",
      caseStudyUrl: "#modal-agrofriend"
    },
    {
      id: "paddlepals",
      title: "Amarine - Fishery Stock Management Website",
      category: "web-uiux",
      categoryLabel: "Web App UI/UX & Frontend",
      badge: "Team Collaboration Project",
      year: "2024",
      thumbnail: "assets/project-paddlepals-real.png",
      summary: "Dashboard berbasis web untuk komunitas nelayan dan distributor hasil laut dalam mencatat hasil tangkapan harian, mengelola persediaan es & perahu, serta visualisasi penjualan.",
      role: "UI/UX Designer & Frontend Contributor",
      tags: ["Figma", "Web Dashboard", "Data Viz", "HTML/CSS", "Design System"],
      highlights: [
        "Perancangan antarmuka dashboard desktop modern dengan hierarki visual data yang memudahkan pembacaan metrik penting.",
        "Visualisasi grafik tren tangkapan bulanan, status kapal aktif, serta stok inventaris bahan bakar dan logistik.",
        "Kolaborasi implementasi frontend web menggunakan HTML, modern CSS, dan interaktivitas JavaScript.",
        "Desain responsif yang tetap rapi saat diakses melalui tablet maupun monitor kapal."
      ],
      github: "https://github.com/MuhammadIrfanMusthofa/Amarine-Orien",
      link: "https://github.com/MuhammadIrfanMusthofa/Amarine-Orien",
      tools: ["Figma", "HTML5", "CSS3", "JavaScript", "Looker Studio Concept"],
      figma: "https://www.figma.com/design/SRnGL9kdK2QS8gRSP3rQnL/UIUX-Amarine---Massive-Project?node-id=1-3&t=bqLYuvM1EkkFVQ6T-1",
      caseStudyUrl: "#modal-paddlepals"
    },
    {
      id: "peduligula",
      title: "Peduli Gula - Diabetes Monitoring App",
      category: "uiux",
      categoryLabel: "UI/UX Mobile App (Award Winning)",
      badge: "Semi Finalis Nasional 2023",
      year: "2023",
      thumbnail: "assets/Thumbnail.jpg",
      summary: "Aplikasi mobile ramah pengguna untuk membantu penderita diabetes melacak kadar glukosa darah berkala, asupan karbohidrat, serta pengingat konsumsi obat.",
      role: "Co-Designer (Team of 3) - Research & UI Prototyping",
      tags: ["Award Winning", "Figma", "Healthcare UX", "Accessibility", "Prototyping"],
      highlights: [
        "Meraih predikat Semi Finalis pada ajang UI/UX Design Competition Dies Natalis Sistem Informasi 2023 (ITASE 5.0), Institut Teknologi Telkom Purwokerto.",
        "Merancang antarmuka dengan standar aksesibilitas tinggi (tipografi jelas, kontras warna ramah lansia, dan grafik tren visual yang intuitif).",
        "Riset empati bersama penderita diabetes untuk mereduksi beban mental pencatatan medis harian.",
        "Pengembangan prototipe interaktif Figma yang diuji langsung kepada pengguna sasaran."
      ],
      tools: ["Figma", "UX Research", "Usability Testing", "Prototyping"],
      figma: "https://www.figma.com/design/bRWTzsADrlXXqyDdrOwATa/IMK-LOMBA?node-id=1-17&t=mizM6mVw1SCi74XT-1",
      certificateImage: "assets/cert-lomba-uiux-itase.jpg",
      certificateTitle: "Sertifikat Semi Finalis UI/UX Design Competition ITASE 5.0",
      certificateIssuer: "Institut Teknologi Telkom Purwokerto (ITASE 5.0)",
      certificateDetails: "No. 50/HMSI/XI/2023 • Lomba UI/UX Design Competition",
      caseStudyUrl: "#modal-peduligula"
    },
    {
      id: "infografis-kesehatan",
      title: "Buku Infografis Data Kesehatan Jawa Timur & Dashboard",
      category: "data",
      categoryLabel: "Data Analytics & Visualization",
      badge: "Diskominfo Surabaya",
      year: "2025",
      thumbnail: "assets/Screenshot 2026-09-08 111855.png",
      summary: "Penyusunan infografis visual dan dashboard interaktif Looker Studio untuk menyajikan indikator kesehatan publik Jawa Timur secara komprehensif.",
      role: "Data Analyst & Visualizer",
      tags: ["Python", "SQL", "Looker Studio", "Google Colab", "Excel", "Infographics"],
      highlights: [
        "Data cleaning dan transformasi dataset kesehatan lintas kabupaten/kota menggunakan Python (Pandas) dan SQL queries.",
        "Pembuatan visualisasi data tematik yang informatif untuk publik dan pejabat pembuat kebijakan dinas.",
        "Penyusunan layout buku infografis berstandar visual profesional yang siap cetak dan dipublikasikan secara digital."
      ],
      tools: ["Python", "SQL", "Looker Studio", "Google Colab", "Microsoft Excel", "Canva"],
      figma: "https://datastudio.google.com/reporting/cfac9458-8d38-464c-9971-d4b55f50a699",
      caseStudyUrl: "#modal-infografis"
    }
  ],

  skillsData: {
    categories: [
      { id: "uiux", name: "UI/UX & Product Design", tagline: "Riset pengguna, arsitektur informasi, & prototipe interaktif", icon: "palette" },
      { id: "soft", name: "System Analyst & Soft Skills", tagline: "Analisis kebutuhan sistem, pemodelan proses, & komunikasi stakeholder", icon: "workflow" },
      { id: "data", name: "Data Analysis & Viz", tagline: "Pengolahan dataset, EDA, dan visualisasi dashboard interaktif", icon: "chart" },
      { id: "tech", name: "Web & Technical", tagline: "Implementasi antarmuka web modern yang responsif", icon: "code" }
    ],
    items: [
      // UI/UX
      { name: "Figma", category: "uiux", level: "Advanced", icon: "figma", desc: "Design system, auto-layout, component variants, & interactive prototyping" },
      { name: "UI/UX Design", category: "uiux", level: "Advanced", icon: "palette", desc: "User research, user journey mapping, hierarki visual, & desain responsif" },
      { name: "Design Thinking", category: "uiux", level: "Advanced", icon: "lightbulb", desc: "Siklus Empathize, Define, Ideate, Prototype, & Usability Testing" },
      { name: "User Flow & Wireframing", category: "uiux", level: "Advanced", icon: "git-merge", desc: "Arsitektur informasi, flowchart navigasi, & wireframe low-to-high fidelity" },
      { name: "Canva", category: "uiux", level: "Advanced", icon: "brush", desc: "Visual storytelling, aset presentasi, & tata letak buku infografis" },

      // System Analyst & Soft Skills
      { name: "Requirement Gathering & Elicitation", category: "soft", level: "Advanced", icon: "message-square", desc: "Menggali kebutuhan pengguna & bisnis menjadi spesifikasi sistem terstruktur" },
      { name: "Analytical & Critical Thinking", category: "soft", level: "Advanced", icon: "brain", desc: "Mengurai kompleksitas alur sistem menjadi solusi logis berbasis bukti" },
      { name: "Business Process & System Modeling", category: "soft", level: "Advanced", icon: "workflow", desc: "Pemetaan proses bisnis, flowchart/UML, & ketelitian dokumentasi sistem" },
      { name: "Stakeholder Communication", category: "soft", level: "Advanced", icon: "users", desc: "Menjembatani komunikasi teknis antara pengguna, desainer, & developer" },
      { name: "Cross-Functional Collaboration", category: "soft", level: "Advanced", icon: "check-circle", desc: "Kolaborasi lintas peran (Hipster, Hacker, Data) untuk keselarasan produk" },
      { name: "Time Management & Adaptability", category: "soft", level: "Advanced", icon: "clock", desc: "Pengelolaan prioritas deliverables agar proyek selesai tepat waktu & presisi" },

      // Data
      { name: "Looker Studio", category: "data", level: "Advanced", icon: "bar-chart-2", desc: "Dashboard analitik interaktif, KPI cards, grafik tren, & peta sebaran" },
      { name: "Data Visualization", category: "data", level: "Advanced", icon: "pie-chart", desc: "Komunikasi insight dataset kompleks melalui grafik & buku infografis" },
      { name: "Microsoft Excel", category: "data", level: "Advanced", icon: "file-spreadsheet", desc: "Formula (VLOOKUP/XLOOKUP), pivot table, & validasi dataset" },
      { name: "Data Analysis & EDA", category: "data", level: "Intermediate", icon: "table", desc: "Exploratory Data Analysis, ringkasan statistik, & penemuan pola tren" },
      { name: "Python (Pandas)", category: "data", level: "Intermediate", icon: "python", desc: "Data cleaning, transformasi dataset, & skrip analisis di Google Colab" },
      { name: "SQL & MySQL", category: "data", level: "Intermediate", icon: "database", desc: "Query database relasional, agregasi data, filter, & relasi antar tabel" },

      // Tech
      { name: "HTML5", category: "tech", level: "Advanced", icon: "html5", desc: "Tag semantik web, standar aksesibilitas, & fondasi SEO bersih" },
      { name: "CSS3", category: "tech", level: "Intermediate", icon: "css3", desc: "Flexbox, CSS Grid, desain responsif, animasi, & CSS variables" },
      { name: "JavaScript", category: "tech", level: "Intermediate", icon: "javascript", desc: "Manipulasi DOM, fetch API, scripting asinkron, & interaksi UI" }
    ]
  },

  education: [
    {
      degree: "S1 Sistem Informasi",
      institution: "Universitas Pembangunan Nasional 'Veteran' Jawa Timur",
      period: "2022 - 2026 (Lulus)",
      gpa: "IPK 3.74 / 4.00",
      description: "Menyelesaikan studi sarjana dengan pemahaman mendalam pada integrasi rekayasa perangkat lunak, analisis sistem informasi bisnis, tata kelola data, dan rekayasa interaksi manusia-komputer. Aktif dalam kompetisi desain produk dan program MSIB nasional."
    }
  ],

  certifications: [
    {
      id: "cert-ept",
      title: "English Proficiency Test (EPT)",
      issuer: "UPA Bahasa UPN Veteran Jawa Timur",
      validity: "09 April 2026 - 2028",
      type: "Language Certification",
      badge: "Certified • Skor 450",
      score: "450",
      scoreDetail: "Listening: 47 • Structure: 41 • Reading: 47 (Benchmark: 310 - 677)",
      credentialId: "No Seri: 131840 • ID: 22082010240",
      icon: "globe",
      description: "Sertifikasi kemahiran berbahasa Inggris resmi (setara TOEFL Institutional) dari UPA Bahasa UPN 'Veteran' Jawa Timur dengan pencapaian skor 450.",
      image: "assets/cert-ept.jpg"
    },
    {
      id: "cert-bnsp",
      title: "Junior Web Programmer",
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP) - LSP UPN Veteran Jawa Timur",
      validity: "15 Desember 2025 - 2028",
      type: "Sertifikasi Nasional",
      badge: "BNSP Resmi",
      credentialId: "No: 62010.2513.3.0008250.2025 • Reg: J.1030.02327.2025",
      icon: "award",
      description: "Pengujian kompetensi nasional mencakup pemahaman arsitektur pemrograman web, logika algoritma, database relational, serta implementasi standar industri.",
      image: "assets/cert-bnsp.jpg"
    }
  ],

  trainings: [
    {
      id: "train-uxwriting",
      title: "Short Class UI/UX Research & Design: UX Writing Fundamental",
      provider: "MySkill.id",
      date: "17 Oktober 2023",
      category: "UI/UX Design",
      certId: "94040/UIX/LM/10/2023",
      desc: "Prinsip penulisan microcopy yang jelas, padat, dan berempati untuk membimbing pengguna dalam navigasi produk digital.",
      image: "assets/cert-myskill-ux-writing.jpg"
    },
    {
      id: "train-figma",
      title: "Short Class UI/UX Design: Introduction to Figma",
      provider: "MySkill.id",
      date: "25 Maret 2023",
      category: "UI/UX Design",
      certId: "32109/UIX/LM/03/2023",
      desc: "Fundamental penguasaan Figma: layouting, design system components, interactive prototyping, dan best practice collaboration.",
      image: "assets/cert-myskill-figma.jpg"
    },
    {
      id: "train-dataviz",
      title: "Short Class Data Analysis: Basic Statistics and Data Visualization",
      provider: "MySkill.id",
      date: "19 Maret 2023",
      category: "Data Analysis",
      certId: "28829/DTA/LM/03/2023",
      desc: "Fundamental analisis data: statistik dasar, visualisasi data, pengolahan variabel, dan interpretasi grafik untuk insight bisnis.",
      image: "assets/cert-myskill-data-visualization.jpg"
    },
    {
      id: "train-frontend",
      title: "Short Class Software Engineering: Introduction to Frontend",
      provider: "MySkill.id",
      date: "18 Maret 2023",
      category: "Software Engineering",
      certId: "26669/WEB/LM/03/2023",
      desc: "Pemahaman dasar arsitektur web client-side, semantic HTML5, styling CSS modern, dan integrasi logika dasar JavaScript.",
      image: "assets/cert-myskill-frontend.jpg"
    }
  ],

  achievements: [
    {
      id: "achieve-telkom",
      title: "Semi Finalis UI/UX Design Competition",
      event: "Dies Natalis Sistem Informasi 2023 (ITASE 5.0)",
      organizer: "Institut Teknologi Telkom Purwokerto",
      year: "2023",
      badge: "Tingkat Nasional",
      icon: "trophy",
      certificateNumber: "No. 50/HMSI/XI/2023",
      image: "assets/cert-lomba-uiux-itase.jpg",
      projectTitle: "Aplikasi Mobile 'Peduli Gula'",
      description: "Merancang inovasi aplikasi mobile kesehatan 'Peduli Gula' bersama 2 anggota tim. Bertanggung jawab penuh mulai dari riset kebutuhan penderita diabetes, arsitektur informasi, perancangan UI/UX, hingga pengujian prototipe interaktif di hadapan dewan juri."
    }
  ],

  publications: [
    {
      id: "pub-chatgpt-utaut2",
      title: "ANALISIS PENERIMAAN DAN PENGGUNAAN CHATGPT PADA MAHASISWA BIDANG IT MENGGUNAKAN METODE UTAUT2 DAN TPB",
      journal: "ZONAsi: Jurnal Sistem Informasi",
      volumeIssue: "Vol. 8, No. 3",
      sinta: "SINTA 4",
      year: "2026",
      authors: "Nabilah Sahda Firjatullah, Anita Wulansari, Tri Puspa Rinjeni",
      authorRole: "Penulis Pertama",
      doi: "10.31849/j9z7z518",
      url: "https://doi.org/10.31849/j9z7z518",
      tags: ["UTAUT2", "TPB", "ChatGPT", "User Acceptance"]
    },
    {
      id: "pub-prisma-genai",
      title: "PRISMA Systematic Literature Review: Penerimaan Generative AI dalam Bidang Pendidikan",
      journal: "Prosiding Seminar Nasional Informatika Bela Negara (SANTIKA)",
      volumeIssue: "Vol. 6, No. 1",
      year: "2026",
      authors: "Nabilah Sahda Firjatullah",
      authorRole: "Penulis Tunggal",
      doi: "10.33005/santika.v6i1.949",
      url: "https://doi.org/10.33005/santika.v6i1.949",
      tags: ["PRISMA SLR", "Generative AI", "Pendidikan"]
    },
    {
      id: "pub-logistock-oop",
      title: "Analisis Desain Berbasis Objek Pada Pengembangan Aplikasi “Logistock” Untuk Sistem Informasi Manajemen Stok Barang Pada CV. Nuranech Jaya Gemilang Sidoarjo",
      journal: "Innovative: Journal Of Social Science Research",
      volumeIssue: "Vol. 4, No. 3",
      sinta: "SINTA 5",
      year: "2024",
      authors: "Hawa Shabilla Fanfa, Nabilah Sahda Firjatullah, Dika Maulana Putra Pratama, Anindo Saka Fitri",
      authorRole: "Co-Author",
      doi: "10.31004/innovative.v4i3.11768",
      url: "https://doi.org/10.31004/innovative.v4i3.11768",
      tags: ["Object-Oriented Design", "System Analysis", "Inventory"]
    },
    {
      id: "pub-sman1-wonoayu-ppdioo",
      title: "DESAIN DAN MANAJEMEN JARINGAN PADA SMA NEGERI 1 WONOAYU MENGGUNAKAN CISCO PACKET TRACER DENGAN METODE PPDIOO",
      journal: "TEKTONIK: Jurnal Ilmu Teknik",
      volumeIssue: "Vol. 1, No. 2",
      year: "2024",
      authors: "Nabilah Sahda Firjatullah, Dika Maulana Putra Pratama, Agussalim",
      authorRole: "Penulis Pertama",
      doi: "10.62017/tektonik.v1i2.662",
      url: "https://doi.org/10.62017/tektonik.v1i2.662",
      tags: ["Cisco Packet Tracer", "PPDIOO", "Network Design"]
    },
    {
      id: "pub-teknologi-digital-pendidikan",
      title: "Dampak Perkembangan Teknologi Digital Di Sektor Pendidikan",
      journal: "Journal of Comprehensive Science (JCS)",
      volumeIssue: "Vol. 2, No. 6",
      year: "2023",
      authors: "Muhhamad Satria Ramadhan, Salsa Diah Apriliani, Nabilah Sahda Firjatullah, Rakha Yolanda Puji Pratama",
      authorRole: "Co-Author",
      doi: "10.59188/jcs.v2i6.399",
      url: "https://doi.org/10.59188/jcs.v2i6.399",
      tags: ["Digital Technology", "Education", "Literature Study"]
    }
  ]
};

// Export to window or CommonJS
if (typeof window !== "undefined") {
  window.portfolioData = portfolioData;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = portfolioData;
}
