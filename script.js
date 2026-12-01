/**
 * PORTFOLIO JHOIWADA SIMANJUNTAK
 * Plain HTML/CSS/JS — no dependencies
 * Animasi: hero load sequence, scroll reveal, counter, parallax, nav scroll
 */

'use strict';

/* =====================================================
   1. DATA
   ===================================================== */

const PROJECTS = [
  {
    id: 'cimohot',
    year: 'Mei 2026',
    name: 'Cimohot',
    subtitle: 'Aplikasi Pemesanan F&B untuk UMKM',
    role: 'Full-Stack Developer',
    stack: ['PHP 8.2', 'Laravel', 'MySQL', 'JavaScript', 'Azure'],
    result: '25 tes PHPUnit · 167 assertions lulus · production Azure',
    thumb: 'asset/images/1.png',
    desc: 'Aplikasi pemesanan digital end-to-end untuk UMKM F&B. Dasbor admin dengan grafik penjualan real-time, manajemen katalog menu (CRUD + kontrol stok), sistem voucher promo, dan ekspor laporan keuangan. Dikonfigurasi sendiri di Linux Ubuntu Microsoft Azure dengan Apache VirtualHost multi-tenant dan SSL Let\'s Encrypt.',
    github: 'https://github.com/jhoiwada',
    demo: 'https://cimohot.web.id/',
    featured: true,
    star: {
      situasi: 'UMKM F&B belum memiliki sistem pemesanan digital — semua masih manual via chat dan catatan kertas.',
      tantangan: 'Harus membangun, mengamankan (CSRF, XSS, prepared statements), dan mendeploy sendiri ke server Linux Azure tanpa pengalaman sebelumnya.',
      solusi: 'Laravel dengan Apache VirtualHost multi-tenant, SSL Let\'s Encrypt otomatis, dan 25 unit test PHPUnit untuk memvalidasi semua fitur sebelum production.',
      hasil: 'Aplikasi live di cimohot.web.id — 25 tes PHPUnit, 167 assertions, semua lulus. Admin bisa kelola menu, voucher, dan ekspor laporan keuangan.'
    }
  },
  {
    id: 'genfaith',
    year: '2024',
    name: 'Genfaith Youth',
    subtitle: 'Sistem Informasi Organisasi Pemuda Gereja',
    role: 'Solo Full-Stack + UI/UX',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind'],
    result: '50 anggota aktif · 6 divisi · 1 sistem terpusat',
    thumb: 'asset/images/genfaith_hero.png',
    desc: 'Sistem informasi terintegrasi untuk organisasi kepemudaan dengan 50 anggota aktif dan 6 divisi. Website publik interaktif sekaligus dashboard internal berbasis peran (RBAC). Penjadwalan ibadah, absensi digital, pencatatan kas, dan manajemen petugas.',
    github: 'https://github.com/jhoiwada/genfaith-youth',
    demo: 'https://genfaith-youth.vercel.app/',
    star: {
      situasi: 'Organisasi kepemudaan dengan 50 anggota dan 6 divisi masih mengelola jadwal, absensi, dan kas lewat spreadsheet dan grup WhatsApp.',
      tantangan: 'Membutuhkan sistem terpusat dengan kontrol akses berbasis peran (RBAC) — pengurus, divisi, dan anggota punya hak akses berbeda.',
      solusi: 'Next.js + Supabase PostgreSQL dengan real-time sync, RBAC dari awal, website publik dan dashboard internal dalam satu repositori.',
      hasil: '50 anggota aktif menggunakan sistem, 6 divisi terkelola dari 1 dashboard, jadwal dan absensi tersinkronisasi otomatis.'
    }
  },
  {
    id: 'maganglink',
    year: '2025',
    name: 'MagangLink',
    subtitle: 'Platform Rekomendasi Magang Berbasis AI',
    role: 'Solo Developer (Skripsi)',
    stack: ['Python', 'PHP', 'TF-IDF', 'MySQL', 'Scikit-Learn'],
    result: '540 dataset diproses · rekomendasi berbasis TF-IDF',
    thumb: 'asset/images/maganglink.png',
    desc: 'Mesin rekomendasi magang IT menggunakan TF-IDF dan Content-Based Filtering untuk mencocokkan profil mahasiswa dengan lowongan secara real-time. Diuji dengan 540 dataset dari web scraping multi-portal.',
    github: 'https://github.com/jhoiwada/maganglink',
    demo: 'http://maganglink.malaysiawest.cloudapp.azure.com/rekomendasi_magang/',
    star: {
      situasi: 'Mahasiswa IT kesulitan menemukan lowongan magang yang relevan dengan keahlian dan minat mereka di antara ratusan lowongan dari berbagai portal.',
      tantangan: 'Dataset lowongan tersebar di Glints, JobStreet, dan Kalibrr — butuh pipeline web scraping + algoritma rekomendasi yang akurat dan valid sebagai skripsi.',
      solusi: 'TF-IDF + Content-Based Filtering dengan Python/Scikit-Learn, web scraping otomatis ke MySQL, dan dashboard admin berbasis PHP untuk manajemen data.',
      hasil: '540 dataset berhasil diproses, sistem rekomendasi berjalan di Azure, dan skripsi berhasil dipertahankan sebagai tugas akhir S1.'
    }
  },
  {
    id: 'sparing',
    year: '2024',
    name: 'Sparing',
    subtitle: 'Platform Booking Venue Olahraga',
    role: 'Full-Stack + Designer',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    result: 'Platform booking venue olahraga online',
    thumb: 'asset/images/sparing.png',
    desc: 'Platform pencarian lawan tanding (matchmaking) dan reservasi venue olahraga. Memfasilitasi booking lapangan, penjadwalan pertandingan, dan komunitas pengguna.',
    github: 'https://github.com/jhoiwada/Sparing.github.io',
    demo: 'http://sparing.gt.tc',
    star: {
      situasi: 'Pemain olahraga lokal kesulitan mencari lawan tanding yang setara dan memesan venue secara online — masih bergantung pada kenalan atau datang langsung.',
      tantangan: 'Desain UI harus menarik sekaligus fungsional di mobile dan desktop, dengan logika matchmaking yang mudah digunakan awam.',
      solusi: 'Desain Figma-first kemudian diimplementasi dengan PHP + MySQL + Tailwind CSS, sistem matchmaking berbasis lokasi dan level permainan.',
      hasil: 'Platform booking venue olahraga online siap pakai dengan antarmuka responsif di mobile dan desktop.'
    }
  },
  {
    id: 'peoplehub',
    year: '2025',
    name: 'PeopleHub',
    subtitle: 'Sistem HRIS & Employee Self-Service Berbasis Web',
    role: 'Fullstack Developer & System Designer',
    stack: ['Laravel 11', 'PHP 8.3', 'React 18', 'TypeScript', 'Inertia.js', 'PostgreSQL', 'Tailwind CSS'],
    result: '25 modul HR · 50 tabel · 5 level RBAC · payroll PPh 21 TER + BPJS',
    thumb: 'asset/images/peoplehub.jpg',
    desc: 'Platform HRIS all-in-one yang menyatukan HR Admin Portal dan Employee Self-Service (ESS) dalam satu sumber data terpusat. Mencakup 25 modul domain (rekrutmen hingga offboarding), kalkulator payroll PPh 21 TER + BPJS, RBAC 5 peran, proteksi data PII, dan audit log ekspor CSV. Dibangun dengan Laravel 11 + Inertia.js + React 18 + TypeScript, siap deploy di server produksi Linux/Apache.',
    github: 'https://github.com/jhoiwada',
    demo: 'http://maganglink.malaysiawest.cloudapp.azure.com:8000/',
    star: {
      situasi: 'Proses HR di banyak perusahaan Indonesia masih tersebar di spreadsheet, chat, dan berkas manual — absensi, cuti, lembur, gaji, dan klaim dikelola terpisah, membuat tim HR kewalahan dan data rawan inkonsistensi.',
      tantangan: 'Membangun sistem HRIS end-to-end yang memenuhi regulasi Indonesia (UU Ketenagakerjaan, PPh 21 TER, BPJS, UU PDP) dengan RBAC 5 peran, proteksi PII, dan audit trail, dalam satu platform kohesif yang mudah digunakan tim HR maupun karyawan.',
      solusi: 'Merancang 25 modul domain dan 50 migrasi tabel, mengimplementasikan kalkulator payroll PPh 21 TER + BPJS otomatis, impor CSV massal, 5 level RBAC via Spatie Permission, proteksi PII + blind index, serta UI responsif dark/light dengan React + Inertia.js.',
      hasil: 'Platform HRIS fungsional mencakup 25 modul HR, 50 tabel terintegrasi, dan 5 level akses — dari rekrutmen hingga offboarding — dengan kalkulasi payroll, approval terpadu, dan audit log yang dapat diekspor CSV. Berjalan di server VM produksi.'
    }
  },
  {
    id: 'nld-wms',
    year: '2025',
    name: 'NLD Logistics WMS',
    subtitle: 'Sistem Manajemen Gudang Enterprise Multi-DC',
    role: 'Full-Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Prisma ORM 6', 'PostgreSQL', 'Supabase', 'Vitest', 'Tailwind CSS'],
    result: '234/234 tes lulus · 0 negative stock · ~32ms latency · deploy Vercel + Supabase SG',
    thumb: 'asset/images/nld-wms.jpg',
    desc: 'Sistem Manajemen Pergudangan (WMS) tingkat enterprise untuk 2 Pusat Distribusi (DC Pulogadung & DC MM2100 Cikarang) di industri FMCG. Dibangun mandiri end-to-end dengan 18 modul operasional, inventory ledger ACID, algoritma FEFO multi-batch, denah gudang 2D interaktif, barcode scanner kamera browser, dan 234 tes Vitest lulus 100%.',
    github: 'https://github.com/jhoiwada',
    demo: 'https://wms-nusantara.vercel.app/',
    star: {
      situasi: 'Industri distribusi FMCG multi-gudang menghadapi masalah kritis: race condition yang menyebabkan saldo stok negatif, kerugian akibat barang kedaluwarsa karena tidak ada alokasi FEFO, manipulasi data opname, dan ketiadaan jejak audit akuntabel.',
      tantangan: 'Merancang dan men-deploy WMS enterprise secara mandiri end-to-end — mengintegrasikan 18 modul operasional, menjamin integritas transaksi ACID, mengotomatisasi seleksi batch FEFO, dan menerapkan keamanan standar produksi untuk 2 Pusat Distribusi.',
      solusi: 'Inventory ledger append-only dengan transaksi ACID + row-level locking (Prisma + PostgreSQL), mesin alokasi FEFO multi-batch otomatis, 4-Eyes Approval + blind count opname, RBAC 4 peran dengan audit trail IP/User-Agent, barcode scanner kamera browser, dan Vercel Cron self-healing harian.',
      hasil: 'Zero negative stock — 100% konsistensi transaksi stok. Alokasi FEFO berjalan otomatis tanpa intervensi manual. Deploy di Vercel + Supabase Singapore dengan latensi ~32ms. 234/234 tes Vitest lulus, 0 error tsc dan ESLint.'
    }
  }
];

const CERTIFICATES = [
  {
    title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
    image: 'asset/images/certificates/cert_dicoding_fabric.png',
    pdf: 'asset/images/certificates/cert_dicoding_fabric.pdf',
    verify: 'https://dicoding.com/certificates/2VX3V68LQPYQ',
    issuer: 'Dicoding & Microsoft'
  },
  {
    title: 'Spec-Driven Development dengan Kiro',
    image: 'asset/images/certificates/cert_dicoding_kiro.png',
    pdf: 'asset/images/certificates/cert_dicoding_kiro.pdf',
    verify: 'https://dicoding.com/certificates/72ZDMYYOQZYW',
    issuer: 'Dicoding & AWS'
  },
  {
    title: 'Dasar Bahasa Pemrograman JavaScript',
    image: 'asset/images/certificates/cert_javascript.png',
    pdf: 'asset/images/certificates/928fe702ea3d1cdc0eec0120f70c616d.pdf',
    verify: null,
    issuer: 'Universitas Gunadarma'
  },
  {
    title: 'Membuat Business Intelligence',
    image: 'asset/images/certificates/cert_bi.png',
    pdf: 'asset/images/certificates/signed_887ef2a0a0dad89c7de5b13d88cdd947.pdf.pdf',
    verify: null,
    issuer: 'Universitas Gunadarma'
  },
  {
    title: 'Dasar Sistem Manajemen Basis Data (DBMS)',
    image: 'asset/images/certificates/cert_dbms.png',
    pdf: 'asset/images/certificates/signed_8aa0541f8b43663e4fc31fb4723ca2b2.pdf.pdf',
    verify: null,
    issuer: 'Universitas Gunadarma'
  },
  {
    title: 'Persiapan Data Untuk Proses Bisnis',
    image: 'asset/images/certificates/cert_data_prep.png',
    pdf: 'asset/images/certificates/signed_8dac0b2de44e8ef3f43b7a6ac1b65a94.pdf.pdf',
    verify: null,
    issuer: 'Universitas Gunadarma'
  },
  {
    title: 'Aptitude Test',
    image: 'asset/images/certificates/cert_aptitude.png',
    pdf: 'asset/images/certificates/cert_aptitude.png',
    verify: null,
    issuer: 'Universitas Gunadarma'
  },
  {
    title: 'Cisco Networking Academy — LAN Switching',
    image: 'asset/images/certificates/cert_cisco_lan.png',
    pdf: 'asset/images/certificates/cert_cisco_lan.png',
    verify: null,
    issuer: 'Cisco Networking Academy'
  },
  {
    title: 'Introduction to Cybersecurity',
    image: 'asset/images/certificates/cert_cisco_wan.png',
    pdf: 'asset/images/certificates/cert_cisco_wan.png',
    verify: null,
    issuer: 'Cisco Networking Academy'
  },
  {
    title: 'Introduction to Data Science',
    image: 'asset/images/certificates/cert_networking_basic.png',
    pdf: 'asset/images/certificates/cert_networking_basic.png',
    verify: null,
    issuer: 'Cisco Networking Academy'
  },
  {
    title: 'Introduction to IoT',
    image: 'asset/images/certificates/cert_oracle_beginner.png',
    pdf: 'asset/images/certificates/cert_oracle_beginner.png',
    verify: null,
    issuer: 'Cisco Networking Academy'
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    image: 'asset/images/certificates/cert_oracle_intermediate.png',
    pdf: 'asset/images/certificates/cert_oracle_intermediate.png',
    verify: null,
    issuer: 'freeCodeCamp'
  },
  {
    title: 'BNSP Data Analyst',
    image: 'asset/images/certificates/cert_bnsp.pdf',
    pdf: 'asset/images/certificates/cert_bnsp.pdf',
    verify: null,
    issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)'
  }
];

/* =====================================================
   2. RENDER — WORK CARDS
   ===================================================== */

function renderWorkCards() {
  const grid = document.getElementById('work-grid');
  if (!grid) return;

  // Each project gets a .work-item wrapper so its inline proses panel
  // sits directly below that card, not at the bottom of all cards.
  grid.innerHTML = PROJECTS.map((p, i) => {
    const isFeatured = p.featured === true;
    const delay = ['', 'delay-100', 'delay-200', 'delay-300'][i] || '';

    const tags = p.stack.map(t =>
      `<span class="work-tag">${t}</span>`
    ).join('');

    const demoBtn = p.demo
      ? `<a href="${p.demo}" target="_blank" rel="noopener" class="work-action-btn primary">
           Demo Live
           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
         </a>`
      : '';

    const starBtn = p.star
      ? `<button class="work-action-btn star-trigger-btn" data-project="${p.id}" aria-expanded="false" aria-controls="proses-inline-${p.id}">
           Detail Proses
           <svg class="star-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
         </button>`
      : '';

    // Inline proses panel — hidden by default, slides open below this card
    const demoLinkInline = p.demo
      ? `<a href="${p.demo}" target="_blank" rel="noopener" class="star-demo-link">
           Lihat Demo
           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
         </a>`
      : '';

    const prosesPanel = p.star
      ? `<div class="proses-inline" id="proses-inline-${p.id}" aria-hidden="true">
           <div class="proses-inline-inner">
             <div class="proses-header">
               <div>
                 <p class="section-label" style="margin-bottom:var(--s1)">Detail Proses</p>
                 <h3 class="proses-title">${p.name}</h3>
               </div>
               <div class="proses-header-right">
                 ${demoLinkInline}
                 <button class="proses-close" data-close="${p.id}" aria-label="Tutup Detail Proses">
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                   Tutup
                 </button>
               </div>
             </div>
             <div class="star-points star-points--full">
               <div class="star-item">
                 <div class="star-label"><span class="star-num">01</span> Situasi</div>
                 <p class="star-text">${p.star.situasi}</p>
               </div>
               <div class="star-item">
                 <div class="star-label"><span class="star-num">02</span> Tantangan</div>
                 <p class="star-text">${p.star.tantangan}</p>
               </div>
               <div class="star-item">
                 <div class="star-label"><span class="star-num">03</span> Solusi</div>
                 <p class="star-text">${p.star.solusi}</p>
               </div>
               <div class="star-item">
                 <div class="star-label"><span class="star-num">04</span> Hasil</div>
                 <p class="star-text">${p.star.hasil}</p>
               </div>
             </div>
           </div>
         </div>`
      : '';

    const imgSection = `
      <div class="work-card-img">
        <img src="${p.thumb}" alt="Screenshot proyek ${p.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.querySelector('.work-card-img-placeholder').style.display='flex'" />
        <div class="work-card-img-placeholder" style="display:none;">📸</div>
      </div>`;

    const cardHtml = isFeatured
      ? `<article class="work-card featured reveal ${delay}" data-thumb="${p.thumb}">
           ${imgSection}
           <div class="work-card-body">
             <div class="work-card-top">
               <span class="work-year-badge mono">${p.year} &middot; ${p.role}</span>
               <h3 class="work-card-name">${p.name}</h3>
               <p class="work-card-sub">${p.subtitle}</p>
               <div class="work-card-tags">${tags}</div>
               <p class="work-card-result mono">${p.result}</p>
             </div>
             <div class="work-card-actions">
               ${demoBtn}
               <a href="${p.github}" target="_blank" rel="noopener" class="work-action-btn">
                 GitHub
                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6.1 0-1.3-.5-2.4-1.3-3.1.1-.3.5-1.5-.1-3.1 0 0-1.1-.4-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.2 5.4 3.2c-.6 1.6-.2 2.8-.1 3.1-.8.7-1.3 1.8-1.3 3.1 0 4.7 2.7 5.8 5.5 6.1-.6.5-1 1.4-1 2.8V21"/></svg>
               </a>
               ${starBtn}
             </div>
           </div>
           <div class="work-card-arrow" aria-hidden="true">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
           </div>
         </article>`
      : `<article class="work-card reveal ${delay}" data-thumb="${p.thumb}">
           <div class="work-card-body">
             <div class="work-card-top">
               <span class="work-year-badge mono">${p.year} &middot; ${p.role}</span>
               <h3 class="work-card-name">${p.name}</h3>
               <p class="work-card-sub">${p.subtitle}</p>
               <div class="work-card-tags">${tags}</div>
               <p class="work-card-result mono">${p.result}</p>
             </div>
             <div class="work-card-actions">
               ${demoBtn}
               <a href="${p.github}" target="_blank" rel="noopener" class="work-action-btn">
                 GitHub
                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6.1 0-1.3-.5-2.4-1.3-3.1.1-.3.5-1.5-.1-3.1 0 0-1.1-.4-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.2 5.4 3.2c-.6 1.6-.2 2.8-.1 3.1-.8.7-1.3 1.8-1.3 3.1 0 4.7 2.7 5.8 5.5 6.1-.6.5-1 1.4-1 2.8V21"/></svg>
               </a>
               ${starBtn}
             </div>
           </div>
           ${imgSection}
           <div class="work-card-arrow" aria-hidden="true">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
           </div>
         </article>`;

    // Wrap card + its proses panel together
    return `<div class="work-item">${cardHtml}${prosesPanel}</div>`;
  }).join('');

  // Bind trigger buttons
  document.querySelectorAll('.star-trigger-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectId = btn.dataset.project;
      toggleProsesInline(projectId, btn);
    });
  });

  // Bind close buttons (delegated — panels are pre-rendered)
  document.querySelectorAll('.proses-close[data-close]').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      const projectId = closeBtn.dataset.close;
      closeProsesInline(projectId);
    });
  });
}

/* =====================================================
   2b. DETAIL PROSES — INLINE BELOW EACH CARD
   ===================================================== */

function toggleProsesInline(projectId, triggerBtn) {
  const panel = document.getElementById(`proses-inline-${projectId}`);
  if (!panel) return;

  const isOpen = panel.classList.contains('open');

  // Close all other open panels + deactivate their buttons
  document.querySelectorAll('.proses-inline.open').forEach(p => {
    if (p.id !== `proses-inline-${projectId}`) {
      p.classList.remove('open');
      p.setAttribute('aria-hidden', 'true');
    }
  });
  document.querySelectorAll('.star-trigger-btn').forEach(b => {
    if (b !== triggerBtn) {
      b.classList.remove('active');
      b.setAttribute('aria-expanded', 'false');
    }
  });

  if (isOpen) {
    // Toggle off
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    triggerBtn.classList.remove('active');
    triggerBtn.setAttribute('aria-expanded', 'false');
  } else {
    // Open
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    triggerBtn.classList.add('active');
    triggerBtn.setAttribute('aria-expanded', 'true');
    // Scroll so the panel is visible
    setTimeout(() => {
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }
}

function closeProsesInline(projectId) {
  const panel = document.getElementById(`proses-inline-${projectId}`);
  const btn = document.querySelector(`.star-trigger-btn[data-project="${projectId}"]`);
  if (panel) {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  }
  if (btn) {
    btn.classList.remove('active');
    btn.setAttribute('aria-expanded', 'false');
  }
}

/* =====================================================
   3. RENDER — CERTIFICATES
   ===================================================== */

function renderCertPreviewStrip() {
  const strip = document.getElementById('certs-preview-strip');
  if (!strip) return;

  // Show first 3 certs + "+N more" card
  const preview = CERTIFICATES.slice(0, 3);
  const remaining = CERTIFICATES.length - 3;

  strip.innerHTML = preview.map((c, i) => {
    const isPdf = c.image && c.image.endsWith('.pdf');
    const inner = isPdf
      ? `<div class="certs-preview-card-placeholder">📄<span style="font-size:0.65rem;font-family:var(--mono);text-align:center;padding:0 4px;">${c.issuer}</span></div>`
      : `<img src="${c.image}" alt="${c.title}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=certs-preview-card-placeholder>📜</div>'" />`;

    return `<div class="certs-preview-card" data-index="${i}" tabindex="0" role="button" aria-label="Lihat sertifikat: ${c.title}">${inner}</div>`;
  }).join('') + `
    <div class="certs-preview-card" style="cursor:pointer;" id="certs-preview-more" role="button" aria-label="Lihat semua sertifikat" tabindex="0">
      <div class="certs-preview-more">+${remaining} lagi</div>
    </div>`;

  // Click preview cards → open modal at that cert
  strip.querySelectorAll('.certs-preview-card[data-index]').forEach(card => {
    card.addEventListener('click', () => {
      document.getElementById('certs-open-btn').click();
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.getElementById('certs-open-btn').click(); }
    });
  });

  const moreBtn = document.getElementById('certs-preview-more');
  if (moreBtn) {
    moreBtn.addEventListener('click', () => document.getElementById('certs-open-btn').click());
    moreBtn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.getElementById('certs-open-btn').click(); }
    });
  }
}

function renderCerts() {
  const grid = document.getElementById('certs-grid');
  if (!grid) return;

  grid.innerHTML = CERTIFICATES.map((c, i) => {
    const isPdf = c.image && c.image.endsWith('.pdf');

    // For PDF-only certs: render a styled placeholder, not a broken image
    const abbrev = c.title.split(' ').filter(w => w.length > 2).slice(0, 2).map(w => w[0]).join('');
    const imgEl = isPdf
      ? `<div class="cert-thumb cert-thumb-placeholder">
           <div class="cert-placeholder-abbrev">${abbrev}</div>
           <div class="cert-placeholder-name">${c.title}</div>
         </div>`
      : `<img class="cert-thumb" src="${c.image}" alt="${c.title}" loading="lazy" onerror="this.outerHTML='<div class=\\'cert-thumb cert-thumb-placeholder\\'><div class=\\'cert-placeholder-abbrev\\'>${abbrev}</div><div class=\\'cert-placeholder-name\\'>${c.title.substring(0,30)}</div></div>'" />`;

    return `
      <div class="cert-card" role="listitem" tabindex="0"
           data-index="${i}" aria-label="${c.title}">
        ${imgEl}
        <div class="cert-info">
          <div class="cert-title">${c.title}</div>
          <div class="cert-issuer">${c.issuer}</div>
        </div>
      </div>`;
  }).join('');
}

/* =====================================================
   4. HERO LOAD SEQUENCE
   ===================================================== */

function initHeroAnimation() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const badge = document.getElementById('hero-badge');
  const line1 = document.getElementById('hero-line-1');
  const line2 = document.getElementById('hero-line-2');
  const tagline = document.getElementById('hero-tagline');
  const stats = document.getElementById('hero-stats');
  const ctas = document.getElementById('hero-ctas');
  const photoFrame = document.getElementById('hero-photo-frame');

  if (prefersReduced) {
    // Skip animation — show immediately
    [badge, line1, line2, tagline, stats, ctas, photoFrame].forEach(el => {
      if (el) el.style.opacity = '1';
    });
    return;
  }

  // Initial hide
  [badge, line1, line2, tagline, stats, ctas, photoFrame].forEach(el => {
    if (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.6s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)';
    }
  });

  // Photo: scale from below
  if (photoFrame) {
    photoFrame.style.transform = 'scale(0.92) translateY(24px)';
    photoFrame.style.transition = 'opacity 0.9s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)';
  }

  function show(el, delay) {
    if (!el) return;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0) scale(1)';
    }, delay);
  }

  show(badge, 100);
  show(line1, 200);
  show(line2, 320);
  show(tagline, 480);
  show(stats, 640);
  show(ctas, 760);
  show(photoFrame, 300);

  // Trigger counters after stats are visible
  setTimeout(() => initCounters(), 900);
}

/* =====================================================
   5. SCROLL REVEAL
   ===================================================== */

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');
  if (!els.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  });

  els.forEach(el => observer.observe(el));
}

/* =====================================================
   6. NUMBER COUNTERS
   ===================================================== */

function initCounters() {
  const counters = document.querySelectorAll('.count-anim');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  counters.forEach(el => {
    const target = parseInt(el.dataset.to, 10);
    const duration = parseInt(el.dataset.duration || '1200', 10);
    const isDecimal = el.dataset.decimal === '1';

    if (prefersReduced) {
      el.textContent = isDecimal ? (target / 100).toFixed(2) : target;
      return;
    }

    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      if (isDecimal) {
        el.textContent = (current / 100).toFixed(2);
      } else {
        el.textContent = current;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

/* =====================================================
   7. PARALLAX — HERO PHOTO
   ===================================================== */

function initParallax() {
  const photo = document.getElementById('hero-photo');
  if (!photo) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const offset = scrollY * 0.18;
        photo.style.transform = `translateY(${offset}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* =====================================================
   8. NAV — scroll opacity + spy
   ===================================================== */

function initNav() {
  const nav = document.getElementById('site-nav');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  // Nav scrolled state
  if (nav) {
    const updateNav = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  // Mobile drawer
  if (mobileBtn && drawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('open');
      drawer.classList.toggle('open', !isOpen);
      mobileBtn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      mobileBtn.textContent = isOpen ? '☰' : '✕';
    });

    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.textContent = '☰';
      });
    });

    document.addEventListener('click', (e) => {
      if (!drawer.contains(e.target) && !mobileBtn.contains(e.target)) {
        drawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.textContent = '☰';
      }
    });
  }

  // Scroll spy
  if (navLinks.length && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
  }
}

/* =====================================================
   9. THEME TOGGLE
   ===================================================== */

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  // Default: dark. Respect saved preference.
  const saved = localStorage.getItem('theme');
  const initial = saved || 'dark';
  applyTheme(initial, btn);

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, btn);
    localStorage.setItem('theme', next);
  });
}

function applyTheme(theme, btn) {
  document.documentElement.setAttribute('data-theme', theme);
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    btn.textContent = theme === 'dark' ? '☀' : '◐';
  }
}

/* =====================================================
   10. CURSOR THUMBNAIL PREVIEW (desktop only)
   ===================================================== */

function initCursorPreview() {
  const thumb = document.getElementById('cursor-thumb');
  const thumbImg = document.getElementById('cursor-thumb-img');
  if (!thumb || !thumbImg) return;

  if (!window.matchMedia('(pointer: fine)').matches) return;

  const cards = document.querySelectorAll('.work-card[data-thumb]');

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const src = card.dataset.thumb;
      if (!src) return;
      thumbImg.src = src;
      thumb.classList.add('active');
    });
    card.addEventListener('mouseleave', () => {
      thumb.classList.remove('active');
    });
  });

  document.addEventListener('mousemove', (e) => {
    thumb.style.left = e.clientX + 'px';
    thumb.style.top = e.clientY + 'px';
  }, { passive: true });
}

/* =====================================================
   11. CERTIFICATES MODAL
   ===================================================== */

function initCertsModal() {
  const openBtn = document.getElementById('certs-open-btn');
  const modal = document.getElementById('certs-modal');
  const closeBtn = document.getElementById('certs-close-btn');
  if (!openBtn || !modal || !closeBtn) return;

  function openModal() {
    modal.classList.add('open');
    modal.removeAttribute('aria-hidden');
    closeBtn.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openBtn.focus();
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Open image viewer on cert card click
  const grid = document.getElementById('certs-grid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.cert-card');
      if (!card) return;
      const idx = parseInt(card.dataset.index, 10);
      if (!isNaN(idx)) openImgViewer(idx);
    });

    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.cert-card');
        if (!card) return;
        e.preventDefault();
        const idx = parseInt(card.dataset.index, 10);
        if (!isNaN(idx)) openImgViewer(idx);
      }
    });
  }
}

/* =====================================================
   12. IMAGE VIEWER
   ===================================================== */

function openImgViewer(index) {
  const cert = CERTIFICATES[index];
  if (!cert) return;

  const overlay = document.getElementById('img-viewer');
  const img = document.getElementById('img-viewer-img');
  const title = document.getElementById('img-viewer-title');
  const pdfLink = document.getElementById('img-viewer-pdf');
  const verifyLink = document.getElementById('img-viewer-verify');
  const closeBtn = document.getElementById('img-viewer-close');

  if (!overlay || !img) return;

  const isPdf = cert.image && cert.image.endsWith('.pdf');

  title.textContent = cert.title;
  if (isPdf) {
    img.src = '';
    img.style.display = 'none';
  } else {
    img.src = cert.image;
    img.alt = cert.title;
    img.style.display = 'block';
  }

  pdfLink.href = cert.pdf || '#';
  pdfLink.style.display = cert.pdf ? 'inline-flex' : 'none';

  if (cert.verify) {
    verifyLink.href = cert.verify;
    verifyLink.style.display = 'inline-flex';
  } else {
    verifyLink.style.display = 'none';
  }

  overlay.classList.add('open');
  overlay.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
  if (closeBtn) closeBtn.focus();
}

function initImgViewer() {
  const overlay = document.getElementById('img-viewer');
  const closeBtn = document.getElementById('img-viewer-close');
  if (!overlay || !closeBtn) return;

  function closeViewer() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'hidden'; // keep cert modal scroll locked
  }

  closeBtn.addEventListener('click', closeViewer);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeViewer();
  });

  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeViewer();
  });
}

/* =====================================================
   13. CONTACT FORM — validation before mailto
   ===================================================== */

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    const name = form.querySelector('#contact-name').value.trim();
    const email = form.querySelector('#contact-email').value.trim();
    const message = form.querySelector('#contact-message').value.trim();

    if (!name || !email || !message) {
      e.preventDefault();
      if (!name) form.querySelector('#contact-name').focus();
      else if (!email) form.querySelector('#contact-email').focus();
      else form.querySelector('#contact-message').focus();
    }
  });
}

/* =====================================================
   14. INIT
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderWorkCards();
  renderCerts();
  renderCertPreviewStrip();
  initHeroAnimation();
  initScrollReveal();
  initParallax();
  initNav();
  initThemeToggle();
  initCursorPreview();
  initCertsModal();
  initImgViewer();
  initContactForm();
});
