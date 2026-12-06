export type Language = 'id' | 'en';

export interface ConsensusModel {
  id: 'pow' | 'pos' | 'masteraccess';
  tabLabel: string;
  title: string;
  summary: string;
  hardwareCost: string;
  yieldProfile: string;
  priceRisk: string;
  keyChallengeOrAdvantage: string;
  points: string[];
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface RoadmapPhase {
  phase: string;
  period: string;
  statusKey: 'completed' | 'active' | 'upcoming';
  statusLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProgramItem {
  id: string;
  number: string;
  category: 'earning' | 'tech';
  title: string;
  subtitle: string;
  description: string;
  pillars: string[];
}

export interface StsStageItem {
  tag: string;
  label: string;
  detail: string;
}

export interface StsStage {
  number: string;
  shortTitle: string;
  title: string;
  description: string;
  items: StsStageItem[];
}

export interface BossXContentMasterAccess {
  sectionLabel: string;
  title: string;
  lead: string;
  imageAlt: string;
  analogyTitle: string;
  analogyBody: string;
  steps: StepItem[];
  stsProtocol: {
    title: string;
    subtitle: string;
    prevBtn: string;
    nextBtn: string;
    diagramLabels: {
      stage1Input: string;
      stage1Key: string;
      stage1Output: string;
      stage2Input: string;
      stage2Verify: string;
      stage2Pass: string;
      stage2Fail: string;
      stage3Trigger: string;
      stage3Core: string;
      stage3Output: string;
    };
    stages: StsStage[];
  };
}

export interface BossXContent {
  nav: {
    education: string;
    masterAccess: string;
    programs: string;
    tokenomics: string;
    roadmap: string;
    faq: string;
    primaryCta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    kpis: {
      label: string;
      value: string;
      note: string;
    }[];
  };
  education: {
    sectionLabel: string;
    title: string;
    lead: string;
    models: ConsensusModel[];
    tableTitle: string;
    tableHeaders: {
      aspect: string;
      pow: string;
      pos: string;
      masterAccess: string;
    };
    tableRows: {
      aspect: string;
      pow: string;
      pos: string;
      masterAccess: string;
    }[];
  };
  masterAccess: BossXContentMasterAccess;
  programs: {
    sectionLabel: string;
    title: string;
    lead: string;
    filters: {
      all: string;
      earning: string;
      tech: string;
    };
    items: ProgramItem[];
  };
  tokenomics: {
    sectionLabel: string;
    title: string;
    lead: string;
    imageAlt: string;
    stats: {
      label: string;
      value: string;
      detail: string;
    }[];
    smartContractTitle: string;
    smartContractBody: string;
    scarcityTitle: string;
    scarcityBody: string;
    claimLifecycle: {
      title: string;
      subtitle: string;
      stages: {
        step: string;
        scope: string;
        title: string;
        chainState: string;
        description: string;
        isOnChain: boolean;
      }[];
      boundaryLeftLabel: string;
      boundaryLeftValue: string;
      boundaryRightLabel: string;
      boundaryRightValue: string;
    };
    explorer: {
      title: string;
      subtitle: string;
      validatorsLabel: string;
      monthsLabel: string;
      initialPoolLabel: string;
      validatorMintedLabel: string;
      remainingContractLabel: string;
      circulatingShareLabel: string;
      note: string;
    };
  };
  roadmap: {
    sectionLabel: string;
    title: string;
    lead: string;
    filters: {
      all: string;
      active: string;
      upcoming: string;
    };
    phases: RoadmapPhase[];
  };
  faq: {
    sectionLabel: string;
    title: string;
    lead: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    networkNote: string;
    languageLabel: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    copyright: string;
  };
}

export const BOSSX_CONTENT: Record<Language, BossXContent> = {
  id: {
    nav: {
      education: 'Edukasi',
      masterAccess: 'MasterAccess',
      programs: '7 Program',
      tokenomics: 'Tokenomics',
      roadmap: 'Roadmap',
      faq: 'FAQ',
      primaryCta: 'Pelajari BossX',
    },
    hero: {
      eyebrow: 'Jaringan TRON TRC-20 · Total Supply 100.000.000 BOSSX · Ekosistem MasterAccess',
      headline: 'Memadukan Keunggulan PoW dan Efisiensi PoS dalam Ekonomi Validator Per Detik',
      subheadline:
        'BossX Token (TRC-20) menjadi alat bayar dan aset reward utama di program MasterAccess. Tanpa investasi perangkat keras mahal seperti Proof of Work dan tanpa risiko imbal hasil minim saat harga turun seperti Proof of Stake konvensional.',
      primaryCta: 'Pelajari Program MasterAccess',
      secondaryCta: 'Lihat Tokenomics 100 Juta',
      imageAlt: 'Koin emas BossX Token di atas batu obsidian gelap sebagai simbol aset digital TRC-20',
      kpis: [
        {
          label: 'Total Max Supply',
          value: '100.000.000',
          note: 'Suplai maksimum tetap di jaringan TRC-20',
        },
        {
          label: 'Premine (1%)',
          value: '1.000.000',
          note: 'Suplai premine awal untuk menjaga kelangkaan',
        },
        {
          label: 'Smart Contract Lock (99%)',
          value: '99.000.000',
          note: 'Lahirnya ditentukan validator aktif ketika user melakukan claim',
        },
        {
          label: 'Standar Jaringan',
          value: 'TRC-20',
          note: 'Transaksi cepat dengan biaya jaringan rendah',
        },
      ],
    },
    education: {
      sectionLabel: '01. Edukasi Dasar Cryptocurrency',
      title: 'Mengapa Model Konsensus Lama Tidak Lagi Efisien untuk Pengguna Ritel',
      lead: 'Memahami mekanisme Proof of Work (PoW) dan Proof of Stake (PoS) membantu menjelaskan mengapa BossX menghadirkan arsitektur hibrida melalui program MasterAccess.',
      models: [
        {
          id: 'pow',
          tabLabel: 'Proof of Work (PoW)',
          title: 'Biaya Perangkat Mahal & Kompetisi Hashrate Ketat',
          summary:
            'Pada sistem PoW klasik, penambang harus membeli mesin ASIC atau GPU berdaya tinggi, membayar tagihan listrik bulanan yang besar, serta menanggung penyusutan perangkat.',
          hardwareCost: 'Sangat Tinggi (ASIC / Rig GPU + Listrik)',
          yieldProfile: 'Sulit mencapai puluhan persen per bulan karena tingkat kesulitan terus naik',
          priceRisk: 'Arus kas tertekan biaya operasional tetap meski harga pasar turun',
          keyChallengeOrAdvantage: 'Hambatan modal awal dan perawatan teknis sangat berat bagi pengguna individu.',
          points: [
            'Investasi perangkat keras membutuhkan modal besar di awal sebelum menerima hasil pertama.',
            'Persaingan hash rate global membuat porsi reward per unit perangkat semakin menyusut.',
            'Memerlukan ruang khusus, pendinginan, dan pemeliharaan teknis berkelanjutan.',
          ],
        },
        {
          id: 'pos',
          tabLabel: 'Proof of Stake (PoS)',
          title: 'APY Rendah & Risiko Harga Turun Saat Masa Lock Berakhir',
          summary:
            'Banyak platform menyediakan staking dan farming berbasis PoS. Namun imbal hasil tahunan (APY) umumnya rendah dan aset pengguna sering terkunci dalam periode tertentu.',
          hardwareCost: 'Rendah (Berbasis deposit aset kripto)',
          yieldProfile: 'APY tahunan kecil; hasil bulanan sering tidak signifikan',
          priceRisk: 'Tinggi: beli di harga mahal, saat selesai staking harga pasar bisa jauh lebih rendah',
          keyChallengeOrAdvantage: 'Pengguna terpapar risiko penurunan harga pokok selama masa penguncian aset.',
          points: [
            'Persentase APY yang dibagikan per bulan atau per tahun sering kali sangat kecil.',
            'Pengguna berisiko membeli token di harga tinggi lalu menerima pengembalian ketika harga pasar sudah turun.',
            'Fleksibilitas likuiditas terbatas jika program menerapkan periode lock-up panjang.',
          ],
        },
        {
          id: 'masteraccess',
          tabLabel: 'BossX MasterAccess',
          title: 'Perpaduan Hibrida Node Validator dan Akses Digital Praktis',
          summary:
            'MasterAccess memadukan keunggulan PoW dan efisiensi PoS. Pengguna cukup membeli BossX Token untuk membeli dan me-redeem kode otorisasi node unik bernama AccessKey yang menghasilkan reward BossX setiap detik.',
          hardwareCost: 'Nol Perangkat Fisik (Berbasis Kode Unik AccessKey)',
          yieldProfile: 'Reward validator mengalir setiap detik dalam bentuk BossX Token',
          priceRisk: 'Suplai sangat ketat (1% premine) & dapat dijual ke USDT di Internal Market',
          keyChallengeOrAdvantage: 'Menghilangkan kerumitan mesin PoW sekaligus menjaga disiplin suplai terhadap permintaan.',
          points: [
            'Pembayaran pembelian AccessKey menggunakan BossX Token sebagai alat tukar ekosistem.',
            'Kode node AccessKey berfungsi sebagai kunci otorisasi validator digital: beli dan redeem kode unik untuk mengaktifkan node.',
            'Hasil BossX setiap detik dapat langsung dijual ke USDT melalui Internal Market di platform MasterAccess.',
          ],
        },
      ],
      tableTitle: 'Perbandingan Ringkas PoW, PoS, dan BossX MasterAccess',
      tableHeaders: {
        aspect: 'Aspek Evaluasi',
        pow: 'Proof of Work (PoW)',
        pos: 'Proof of Stake (PoS)',
        masterAccess: 'BossX MasterAccess',
      },
      tableRows: [
        {
          aspect: 'Modal Perangkat',
          pow: 'Mesin ASIC / GPU mahal & listrik tinggi',
          pos: 'Tidak perlu hardware, wajib lock token',
          masterAccess: 'Tanpa hardware fisik, cukup beli dan reedem kode AccessKey',
        },
        {
          aspect: 'Mekanisme Hasil',
          pow: 'Kompetisi mining pool / hash rate',
          pos: 'APY staking / farming kecil per tahun',
          masterAccess: 'Reward validator real-time setiap detik',
        },
        {
          aspect: 'Pencairan Likuiditas',
          pow: 'Jual hasil tambang ke exchange luar',
          pos: 'Menunggu masa unstake selesai',
          masterAccess: 'Jual langsung ke USDT di Internal Market',
        },
        {
          aspect: 'Kontrol Suplai',
          pow: 'Jadwal halving tetap tanpa filter demand',
          pos: 'Inflasi staking sering menekan harga',
          masterAccess: '99% terkunci; lahir saat validator aktif melakukan claim',
        },
      ],
    },
    masterAccess: {
      sectionLabel: '02. Cara Kerja MasterAccess & AccessKey',
      title: 'Aktivasi Node Validator Melalui Kredensial Digital 20-Digit STS',
      lead: 'Program MasterAccess menyederhanakan partisipasi validator. Anda tidak membeli perangkat keras fisik; Anda membeli BossX Token lalu membeli dan me-redeem kode otorisasi 20 digit bernama AccessKey.',
      imageAlt: 'Kartu kunci akses hitam matte dengan jalur sirkuit emas melambangkan kode otorisasi node AccessKey 20 digit',
      analogyTitle: 'Kriptografi Standar Internasional: Standard Transfer Specification (STS)',
      analogyBody:
        'Key atau node di balik AccessKey 20 digit bekerja menggunakan protokol kriptografi Standard Transfer Specification (STS). Node tersebut bukanlah angka acak, melainkan pesan terenkripsi rahasia yang membawa instruksi khusus dan hanya dapat dibaca oleh akun UID yang men-generate-nya.',
      steps: [
        {
          number: '01.',
          title: 'Miliki BossX Token (TRC-20)',
          description:
            'Pengguna memperoleh BossX Token di jaringan TRC-20 sebagai alat pembayaran resmi di dalam ekosistem MasterAccess.',
        },
        {
          number: '02.',
          title: 'Beli & Terima AccessKey 20 Digit',
          description:
            'Server vending BossX mengenkripsi UID, nilai bersih, KID, dan NKK menjadi 20 digit angka khusus untuk akun Anda.',
        },
        {
          number: '03.',
          title: 'Dekripsi UID & Nyalakan Power Engine',
          description:
            'Akun mendekripsi 20 digit tersebut, mencocokkan UID, lalu meminta aktivasi Power Engine untuk memvalidasi reward per detik.',
        },
        {
          number: '04.',
          title: 'Jual BossX ke USDT di Internal Market',
          description:
            'Reward BossX yang terkumpul setelah di-claim dapat langsung dijual ke pasangan USDT melalui Internal Market.',
        },
      ],
      stsProtocol: {
        title: 'Tiga Tahap Kerja Kriptografi 20-Digit AccessKey (STS)',
        subtitle:
          'Pilih setiap tahap di bawah untuk melihat bagaimana server BossX mengenkripsi payload 20 digit, akun UID memvalidasinya, hingga menyalakan Power Engine.',
        prevBtn: 'Tahap Sebelumnya',
        nextBtn: 'Tahap Berikutnya',
        diagramLabels: {
          stage1Input: '4 Data Input Vending Server',
          stage1Key: 'Enkripsi Decoder Key Unik (UID)',
          stage1Output: 'Output Terenkripsi 20 Digit STS',
          stage2Input: 'Input 20 Digit di Akun UID',
          stage2Verify: 'Dekripsi Key Pair & Cek Identitas',
          stage2Pass: 'UID & NKK Cocok → Valid',
          stage2Fail: 'UID Berbeda / Salah → Reject',
          stage3Trigger: 'Status Berhasil (Valid)',
          stage3Core: 'Power Engine Validator Aktif',
          stage3Output: 'Validasi Reward Berjalan Setiap Detik',
        },
        stages: [
          {
            number: '01',
            shortTitle: 'Enkripsi Server BossX',
            title: 'Pembuatan Kode di Server BossX (Enkripsi)',
            description:
              'Saat Anda membeli AccessKey, sistem vending BossX menggabungkan empat data penting lalu menguncinya dengan kunci rahasia (decoder key) unik milik UID Anda menjadi deretan 20 digit angka:',
            items: [
              {
                tag: 'a · UID',
                label: 'UID Akun Tujuan',
                detail: 'Mengunci AccessKey khusus untuk satu akun tujuan saja.',
              },
              {
                tag: 'b · NET',
                label: 'Jumlah Pembelian Bersih',
                detail: 'Nilai alokasi AccessKey yang dibeli setelah dipotong fee.',
              },
              {
                tag: 'c · KID',
                label: 'Key Identifier (KID)',
                detail: 'Penanda waktu pembuatan key untuk mencegah node dipakai berulang kali.',
              },
              {
                tag: 'd · NKK',
                label: 'Node Koreksi Kesalahan',
                detail: 'Checksum integritas agar kode tidak rusak jika terjadi salah input.',
              },
            ],
          },
          {
            number: '02',
            shortTitle: 'Dekripsi & Validasi UID',
            title: 'Proses Pembacaan di UID (Dekripsi & Validasi)',
            description:
              'Di dalam setiap akun tersimpan kunci keamanan pasangan dari server BossX. Ketika Anda menginput 20 digit node unik:',
            items: [
              {
                tag: 'a · DEC',
                label: 'Dekripsi 20 Digit STS',
                detail: 'Akun membuka AccessKey dan menerjemahkan 20 digit menjadi data asli.',
              },
              {
                tag: 'b · VER',
                label: 'Pencocokan Identitas UID',
                detail: 'Memeriksa kecocokan UID, KID, dan NKK. Jika berbeda, layar menampilkan Reject.',
              },
            ],
          },
          {
            number: '03',
            shortTitle: 'Aktivasi Power Engine',
            title: 'Penyalaan Power Engine Validator',
            description:
              'Jika seluruh pemeriksaan kriptografi dinyatakan valid, akun menampilkan status berhasil dan sistem internal langsung meminta untuk menyalakan Power Engine:',
            items: [
              {
                tag: 'a · OK',
                label: 'Verifikasi Akun Berhasil',
                detail: 'Instruksi STS terkonfirmasi asli dan ditujukan bagi UID aktif.',
              },
              {
                tag: 'b · PWR',
                label: 'Nyalakan Power Engine',
                detail: 'Sistem internal langsung memulai validasi reward BossX setiap detik.',
              },
            ],
          },
        ],
      },
    },
    programs: {
      sectionLabel: '03. 7 Program Terbaik BossX',
      title: 'Tujuh Pilar Program di Dalam Ekosistem BossX',
      lead: 'Selain MasterAccess, ekosistem BossX dirancang dengan tujuh program terintegrasi yang menggabungkan produktivitas aset digital, pasar internal, kecerdasan buatan, dan dompet kustodian.',
      filters: {
        all: 'Semua (7)',
        earning: 'Program & Market',
        tech: 'Token, AI & Wallet',
      },
      items: [
        {
          id: 'tap-to-earn',
          number: '01',
          category: 'earning',
          title: 'Program Tap to Earn',
          subtitle: 'Produktivitas Aset Digital',
          description:
            'Menghadirkan tiga jalur utama perolehan hasil di ekosistem: partisipasi node validator melalui MasterAccess, program Farming, serta fitur Copy Trade untuk menyalin strategi trading secara terstruktur.',
          pillars: ['MasterAccess', 'Farming', 'Copy Trade'],
        },
        {
          id: 'share-to-earn',
          number: '02',
          category: 'earning',
          title: 'Program Share to Earn',
          subtitle: 'Pertumbuhan Komunitas',
          description:
            'Skema insentif berbasis sistem Affiliate dan Referral bagi pengguna yang memperkenalkan serta memperluas adopsi ekosistem BossX dan program MasterAccess.',
          pillars: ['Affiliate', 'Referral'],
        },
        {
          id: 'play-to-earn',
          number: '03',
          category: 'earning',
          title: 'Program Play to Earn',
          subtitle: 'Hiburan Web3 Interaktif',
          description:
            'Menggabungkan ekosistem Game blockchain, kepemilikan aset koleksi digital NFT, serta pengalaman dunia virtual Metaverse yang terhubung dengan utilitas BossX.',
          pillars: ['Game', 'NFT', 'Metaverse'],
        },
        {
          id: 'internal-market',
          number: '04',
          category: 'earning',
          title: 'Program Internal Market',
          subtitle: 'Likuiditas Ekosistem',
          description:
            'Fasilitas pasar internal yang menjadi tempat transaksi jual dan beli BossX Token secara langsung di dalam platform ekosistem BossX.',
          pillars: ['Jual BossX', 'Beli BossX', 'USDT Pair'],
        },
        {
          id: 'cryptocurrency',
          number: '05',
          category: 'tech',
          title: 'Cryptocurrency',
          subtitle: 'Aset Kripto Utama',
          description:
            'BossX Token pada standar jaringan TRON TRC-20 dengan batas suplai 100 juta token (1% premine dan 99% cadangan smart contract) sebagai instrumen transaksi inti.',
          pillars: ['BossX Token', 'TRC-20 Standard'],
        },
        {
          id: 'ai-agent',
          number: '06',
          category: 'tech',
          title: 'AI & BossX AI Agent',
          subtitle: 'Kecerdasan Buatan',
          description:
            'Pemanfaatan teknologi Artificial Intelligence melalui BossX AI Agent untuk membantu pemrosesan informasi ekosistem, asistensi pengguna, dan otomasi analitik cerdas.',
          pillars: ['Artificial Intelligence', 'BossX AI Agent'],
        },
        {
          id: 'bossx-wallet',
          number: '07',
          category: 'tech',
          title: 'BossX Wallet',
          subtitle: 'Penyimpanan Terpadu',
          description:
            'Dompet digital bertipe Custodial yang memudahkan penyimpanan, pengelolaan saldo BossX dan USDT, serta akses langsung ke seluruh layanan program BossX.',
          pillars: ['Custodial Wallet', 'Manajemen Aset'],
        },
      ],
    },
    tokenomics: {
      sectionLabel: '04. Tokenomics & Logika Smart Contract',
      title: '100 Juta Total Supply: Hanya 1% Premine, 99% Terkendali Klaim Validator',
      lead: 'Struktur suplai BossX dirancang untuk mencegah banjir pasokan di awal peluncuran. Sisa 99 juta token tidak dapat beredar sebelum validator aktif melakukan proses claim.',
      imageAlt: 'Visualisasi arsitektur brankas smart contract obsidian dan emas untuk 99 juta token BossX terkunci',
      stats: [
        {
          label: 'Total Supply Maksimum',
          value: '100.000.000 BOSSX',
          detail: 'Batas keras suplai pada jaringan TRON (TRC-20).',
        },
        {
          label: 'Premine (Suplai Awal)',
          value: '1.000.000 BOSSX (1%)',
          detail: 'Satu-satunya pasokan premine yang beredar saat ekosistem dimulai.',
        },
        {
          label: 'Terkunci di Smart Contract',
          value: '99.000.000 BOSSX (99%)',
          detail: 'Lahirnya ditentukan validator aktif ketika user melakukan claim.',
        },
      ],
      smartContractTitle: 'Kapan 99 Juta Token Sisanya Dikeluarkan?',
      smartContractBody:
        'Jawabannya bergantung sepenuhnya pada validator aktif. Meskipun pencatatan reward berjalan setiap detik, kelahiran token baru dari logika smart contract ke suplai beredar hanya terjadi ketika validator aktif melakukan claim.',
      scarcityTitle: 'Dampak Ekonomi terhadap Keseimbangan Harga',
      scarcityBody:
        'Karena suplai premine hanya 1 juta token sementara permintaan user untuk membeli AccessKey terus bertambah, kelangkaan pasokan membantu developer menjaga ketahanan harga bahkan mendorong potensi apresiasi nilai ketika jumlah pengguna lebih besar daripada pasokan premine.',
      claimLifecycle: {
        title: 'Siklus Pencatatan Off-Chain hingga Penciptaan Token On-Chain (Claim to Wallet)',
        subtitle:
          'Perbedaan tegas antara perhitungan reward internal yang belum menyentuh jaringan blockchain dan momen ketika smart contract melahirkan BossX Token ke circulating supply.',
        stages: [
          {
            step: '01',
            scope: 'Off-Chain · Akumulasi Per Detik',
            title: 'Reward Berjalan Setiap Detik',
            chainState: 'Belum Tercatat di Blockchain · Belum Masuk Circulating Supply',
            description:
              'Saat validator aktif dan reward berjalan per detik, proses ini murni pencatatan internal sistem dan tidak tercatat di blockchain. Logika smart contract belum memanggil satu token pun ke suplai beredar.',
            isOnChain: false,
          },
          {
            step: '02',
            scope: 'Off-Chain · Saldo Internal',
            title: 'Autoclaim Per Menit',
            chainState: 'Belum Tercatat di Blockchain · Belum Masuk Circulating Supply',
            description:
              'Bahkan ketika reward masuk melalui proses autoclaim setiap menit, transaksi ini juga masih tidak tercatat oleh blockchain. Hingga tahap ini, logika smart contract belum memanggil token menjadi circulating supply.',
            isOnChain: false,
          },
          {
            step: '03',
            scope: 'On-Chain · Eksekusi Validator',
            title: 'Klik Tombol Claim to Wallet',
            chainState: 'Tercatat di Blockchain · Melahirkan BossX ke Circulating Supply',
            description:
              'Sistem baru memicu pencatatan on-chain ketika user atau validator menekan tombol Claim to Wallet. Pada momen itulah logika smart contract melahirkan BossX Token dengan jumlah yang sama persis dengan nominal claim.',
            isOnChain: true,
          },
        ],
        boundaryLeftLabel: 'Sebelum Claim to Wallet (Per Detik & Autoclaim)',
        boundaryLeftValue: '0 BOSSX dipanggil dari smart contract · Circulating supply tetap',
        boundaryRightLabel: 'Saat Klik Claim to Wallet',
        boundaryRightValue: 'Smart contract melahirkan jumlah presisi · Resmi masuk circulating supply',
      },
      explorer: {
        title: 'Simulasi Dinamika Pelepasan Smart Contract (99 Juta BOSSX)',
        subtitle:
          'Geser jumlah validator aktif dan durasi bulan untuk melihat bagaimana suplai 99 juta dilepaskan bertahap mengikuti aktivitas validator.',
        validatorsLabel: 'Validator AccessKey Aktif',
        monthsLabel: 'Durasi Berjalan (Bulan)',
        initialPoolLabel: 'Premine (1%)',
        validatorMintedLabel: 'Lahir via Validator',
        remainingContractLabel: 'Sisa Terkunci di Smart Contract',
        circulatingShareLabel: 'Total Beredar dari 100 Juta',
        note: 'Ilustrasi model emisi berbasis aktivitas validator aktif saat realisasi claim (0,0005 BOSSX/detik per unit simulasi). Pelepasan berhenti otomatis jika batas 99 juta tercapai.',
      },
    },
    roadmap: {
      sectionLabel: '05. Roadmap Ekosistem BossX TRC-20',
      title: 'Peta Jalan Pengembangan Jaringan & Utilitas',
      lead: 'Tahapan terukur pengembangan token BossX pada standar TRC-20 hingga ekspansi ekosistem MasterAccess dan likuiditas pasar.',
      filters: {
        all: 'Semua Fase',
        active: 'Selesai & Berjalan',
        upcoming: 'Tahap Berikutnya',
      },
      phases: [
        {
          phase: 'Fase 01',
          period: 'Fondasi & Deploy TRC-20',
          statusKey: 'completed',
          statusLabel: 'Selesai',
          title: 'Smart Contract TRC-20 & Penguncian 99% Suplai',
          summary:
            'Penerapan kontrak pintar BossX di jaringan TRON TRC-20 dengan batas total 100 juta token, premine 1 juta token, dan penguncian 99 juta token dalam logika distribusi validator.',
          deliverables: [
            'Penerbitan token standar TRC-20 berbiaya transaksi rendah',
            'Alokasi premine ketat sebesar 1.000.000 BOSSX',
            'Konfigurasi logika smart contract untuk cadangan 99.000.000 BOSSX',
          ],
        },
        {
          phase: 'Fase 02',
          period: 'Integrasi Program',
          statusKey: 'active',
          statusLabel: 'Aktif Berjalan',
          title: 'Peluncuran MasterAccess, AccessKey & Internal Market',
          summary:
            'Koneksi penuh antara utilitas pembayaran BossX Token dengan pembelian kode node unik AccessKey, pencatatan reward per detik, dan perdagangan langsung ke USDT di Internal Market.',
          deliverables: [
            'Aktivasi sistem lisensi node AccessKey menggunakan BossX',
            'Mesin distribusi reward validator secara real-time setiap detik',
            'Pembukaan Internal Market pasangan BOSSX / USDT',
          ],
        },
        {
          phase: 'Fase 03',
          period: 'Edukasi & Adopsi Pasar',
          statusKey: 'active',
          statusLabel: 'Aktif Berjalan',
          title: 'Portal Edukasi Dwibahasa & Ekspansi Komunitas Global',
          summary:
            'Penyediaan pusat materi edukasi cryptocurrency (PoW, PoS, dan arsitektur MasterAccess) dalam Bahasa Indonesia dan Inggris guna memperluas pemahaman pasar ritel.',
          deliverables: [
            'Publikasi portal informasi resmi BossX (ID / EN)',
            'Simulasi edukatif transparansi suplai dan cara kerja AccessKey',
            'Edukasi adopsi jaringan TRC-20 bagi validator baru',
          ],
        },
        {
          phase: 'Fase 04',
          period: 'Skala Ekosistem',
          statusKey: 'upcoming',
          statusLabel: 'Berikutnya',
          title: 'Perluasan Likuiditas, Audit Publik & Utilitas Lanjutan',
          summary:
            'Penguatan kedalaman pasar seiring bertambahnya validator aktif, dokumentasi verifikasi on-chain TRC-20, serta perluasan integrasi pembayaran berbasis BossX.',
          deliverables: [
            'Publikasi dasbor pemantauan suplai beredar on-chain TRC-20',
            'Pengembangan jalur likuiditas tambahan dan kemitraan ekosistem',
            'Peningkatan infrastruktur keamanan validator AccessKey',
          ],
        },
      ],
    },
    faq: {
      sectionLabel: '06. Pertanyaan yang Sering Diajukan',
      title: 'Memahami BossX, AccessKey, dan MasterAccess Secara Jelas',
      lead: 'Jawaban langsung mengenai mekanisme jaringan TRC-20, cara kerja lisensi node AccessKey, dan aturan pelepasan suplai.',
      items: [
        {
          id: 'what-is-bossx',
          question: 'Apa peran utama BossX Token dalam ekosistem MasterAccess?',
          answer:
            'BossX Token (berjalan di jaringan TRON TRC-20) berfungsi ganda sebagai alat bayar untuk membeli kode node AccessKey sekaligus sebagai aset reward yang diterima validator setiap detik, yang kemudian dapat dijual menjadi USDT di Internal Market MasterAccess.',
        },
        {
          id: 'how-accesskey-works',
          question: 'Bagaimana mekanisme kerja AccessKey 20 digit berbasis STS?',
          answer:
            'Setiap AccessKey 20 digit dibuat oleh server BossX menggunakan protokol kriptografi Standard Transfer Specification (STS) yang menggabungkan UID tujuan, jumlah bersih setelah fee, Key Identifier (KID), dan Node Koreksi Kesalahan (NKK) dengan decoder key unik. Ketika diinput, akun mendekripsi dan memverifikasi kecocokan UID sebelum menyalakan Power Engine.',
        },
        {
          id: 'when-99m-released',
          question: 'Kapan 99 juta BossX yang terkunci di smart contract dikeluarkan?',
          answer:
            'Sisa 99 juta token tidak dirilis sekaligus oleh developer. Lahirnya token baru ke suplai beredar ditentukan sepenuhnya oleh validator aktif ketika pengguna melakukan claim atas reward yang telah terkumpul.',
        },
        {
          id: 'why-trc20',
          question: 'Mengapa BossX memilih jaringan TRC-20?',
          answer:
            'Standar TRC-20 di jaringan TRON dikenal memiliki konfirmasi transaksi yang cepat, stabilitas tinggi, serta biaya transfer yang sangat efisien, sehingga cocok untuk ekosistem dengan perputaran transaksi BossX dan konversi USDT yang rutin.',
        },
        {
          id: 'how-to-usdt',
          question: 'Bagaimana pengguna mengubah reward BossX menjadi USDT?',
          answer:
            'Seluruh reward BossX yang mengalir per detik di platform MasterAccess dapat langsung dijual melalui fitur Internal Market yang tersedia di dalam platform tersebut untuk ditukarkan menjadi USDT.',
        },
      ],
    },
    footer: {
      tagline: 'Edukasi Cryptocurrency, Tokenomics TRC-20, dan Arsitektur Node MasterAccess.',
      networkNote: 'Standar Jaringan: TRON TRC-20 · Max Supply: 100.000.000 BOSSX',
      languageLabel: 'Bahasa',
      disclaimerTitle: 'Penafian Risiko Cryptocurrency',
      disclaimerBody:
        'Seluruh materi di halaman ini disusun untuk tujuan informasi dan edukasi mengenai arsitektur blockchain, mekanisme konsensus, serta tokenomics BossX dan program MasterAccess. Aset kripto memiliki volatilitas harga dan risiko pasar yang tinggi. Informasi ini bukan merupakan nasihat keuangan, ajakan investasi yang menjamin keuntungan pasti, maupun rekomendasi hukum atau pajak. Selalu lakukan riset mandiri dan kelola risiko sesuai kapasitas finansial Anda.',
      copyright: '© 2026 BossX Ecosystem. Materi Edukasi & Informasi Token.',
    },
  },
  en: {
    nav: {
      education: 'Education',
      masterAccess: 'MasterAccess',
      programs: '7 Programs',
      tokenomics: 'Tokenomics',
      roadmap: 'Roadmap',
      faq: 'FAQ',
      primaryCta: 'Learn BossX',
    },
    hero: {
      eyebrow: 'TRON TRC-20 Network · 100,000,000 BOSSX Max Supply · MasterAccess Ecosystem',
      headline: 'Blending PoW Reliability and PoS Efficiency Through Per-Second Validator Economics',
      subheadline:
        'BossX Token (TRC-20) serves as the native payment asset and reward unit inside MasterAccess—built to address costly Proof of Work hardware barriers and low-APY lock-up risks seen in traditional Proof of Stake platforms.',
      primaryCta: 'Explore MasterAccess Program',
      secondaryCta: 'View 100M Tokenomics',
      imageAlt: 'Brushed gold BossX Token emblem coin resting on dark matte obsidian stone',
      kpis: [
        {
          label: 'Total Max Supply',
          value: '100,000,000',
          note: 'Fixed maximum supply cap on TRC-20',
        },
        {
          label: 'Premine (1%)',
          value: '1,000,000',
          note: 'Scarce initial premine supply at launch',
        },
        {
          label: 'Smart Contract Lock (99%)',
          value: '99,000,000',
          note: 'Minted into supply only when active validators execute a claim',
        },
        {
          label: 'Network Standard',
          value: 'TRC-20',
          note: 'Fast settlement with minimal network fees',
        },
      ],
    },
    education: {
      sectionLabel: '01. Cryptocurrency Fundamentals',
      title: 'Why Legacy Consensus Models Strain Everyday Crypto Participants',
      lead: 'Understanding the trade-offs of Proof of Work (PoW) and Proof of Stake (PoS) explains why BossX built a hybrid architecture through MasterAccess.',
      models: [
        {
          id: 'pow',
          tabLabel: 'Proof of Work (PoW)',
          title: 'Expensive Hardware & Diminishing Retail Margins',
          summary:
            'Classic PoW mining demands specialized ASIC miners or high-wattage GPU rigs, continuous electricity expenses, cooling infrastructure, and ongoing hardware depreciation.',
          hardwareCost: 'Very High (ASIC / GPU Rigs + Power)',
          yieldProfile: 'Monthly margins tightly compressed by rising global hash difficulty',
          priceRisk: 'Fixed electricity bills remain even during market downturns',
          keyChallengeOrAdvantage: 'High upfront capital expenditure and technical upkeep exclude most individuals.',
          points: [
            'Requires heavy upfront hardware purchases before generating the first block reward.',
            'Rising network difficulty steadily dilutes output per individual mining unit.',
            'Demands physical space, thermal management, and continuous maintenance.',
          ],
        },
        {
          id: 'pos',
          tabLabel: 'Proof of Stake (PoS)',
          title: 'Low APY & Downside Exposure During Lock-Up Periods',
          summary:
            'Staking and yield farming platforms lower hardware friction, yet often deliver modest annual yields while locking tokens during volatile market cycles.',
          hardwareCost: 'Low (Capital-locked token deposits)',
          yieldProfile: 'Modest annual APY; monthly distributions are often minimal',
          priceRisk: 'High: buying near highs can leave unlocked tokens worth less at maturity',
          keyChallengeOrAdvantage: 'Participants face principal price depreciation risk while rewards accrue slowly.',
          points: [
            'Monthly and annual percentage yields frequently lag behind market inflation.',
            'Tokens purchased at peak prices may unlock into much lower market valuations.',
            'Fixed lock-up windows reduce liquidity flexibility when market conditions shift.',
          ],
        },
        {
          id: 'masteraccess',
          tabLabel: 'BossX MasterAccess',
          title: 'Hybrid Architecture: Validator Rewards Meets Digital Key Access',
          summary:
            'MasterAccess blends the strengths of PoW and PoS: users acquire BossX Token to purchase and redeem unique node authorization codes called AccessKey, receiving BossX validator rewards every second without physical hardware.',
          hardwareCost: 'Zero Physical Hardware (AccessKey Digital Node Codes)',
          yieldProfile: 'Real-time BossX validator rewards accrued every single second',
          priceRisk: 'Tight 1% premine supply with direct USDT exit via Internal Market',
          keyChallengeOrAdvantage: 'Eliminates physical mining complexity while enforcing strict smart-contract supply discipline.',
          points: [
            'BossX Token functions as the exclusive payment instrument to acquire AccessKey codes.',
            'AccessKey functions as a cryptographic node license key—purchase and redeem a unique code to run a digital validator.',
            'Second-by-second BossX rewards can be sold directly for USDT on the MasterAccess Internal Market.',
          ],
        },
      ],
      tableTitle: 'Side-by-Side Comparison: PoW vs. PoS vs. BossX MasterAccess',
      tableHeaders: {
        aspect: 'Evaluation Criteria',
        pow: 'Proof of Work (PoW)',
        pos: 'Proof of Stake (PoS)',
        masterAccess: 'BossX MasterAccess',
      },
      tableRows: [
        {
          aspect: 'Hardware Requirement',
          pow: 'Costly ASIC / GPU rigs & electricity',
          pos: 'No hardware, requires locked capital',
          masterAccess: 'No physical hardware; purchase and redeem an AccessKey code',
        },
        {
          aspect: 'Reward Cadence',
          pow: 'Pool-based hash rate competition',
          pos: 'Low annual APY staking / farming',
          masterAccess: 'Continuous per-second validator distribution',
        },
        {
          aspect: 'Liquidity Path',
          pow: 'Transfer mined coins to external exchange',
          pos: 'Wait for unbonding / lock-up expiry',
          masterAccess: 'Direct sale to USDT on Internal Market',
        },
        {
          aspect: 'Supply Control',
          pow: 'Fixed schedule regardless of active demand',
          pos: 'Staking inflation can dilute token value',
          masterAccess: '99% locked; minted only upon active validator claim',
        },
      ],
    },
    masterAccess: {
      sectionLabel: '02. How MasterAccess & AccessKey Work',
      title: 'Digital Node Activation via 20-Digit STS Cryptographic Credentials',
      lead: 'MasterAccess removes physical mining overhead. Users acquire BossX Token, then purchase and redeem an encrypted 20-digit AccessKey node credential tied exclusively to their account UID.',
      imageAlt: 'Matte black anodized AccessKey security card inlaid with gold circuit lines representing the 20-digit STS node key',
      analogyTitle: 'International Standard: Standard Transfer Specification (STS)',
      analogyBody:
        'The 20-digit key/node behind AccessKey operates on the Standard Transfer Specification (STS) cryptographic standard. Rather than random digits, it is an encrypted payload carrying specific instructions readable solely by the target UID account that generated it.',
      steps: [
        {
          number: '01.',
          title: 'Acquire BossX Token (TRC-20)',
          description:
            'Users obtain BossX Token on the TRON TRC-20 network as the required settlement asset for the ecosystem.',
        },
        {
          number: '02.',
          title: 'Server Encryption into 20-Digit STS',
          description:
            'BossX vending servers encrypt your target UID, net value, KID, and NKK checksum into a unique 20-digit numeric key.',
        },
        {
          number: '03.',
          title: 'UID Decryption & Power Engine Start',
          description:
            'Your account decrypts the 20-digit payload, validates UID identity, and prompts to ignite the Power Engine for per-second validation.',
        },
        {
          number: '04.',
          title: 'Convert to USDT on Internal Market',
          description:
            'Claimed BossX rewards accrued by the Power Engine can be sold directly inside the Internal Market for USDT.',
        },
      ],
      stsProtocol: {
        title: 'Three-Stage 20-Digit AccessKey (STS) Cryptographic Lifecycle',
        subtitle:
          'Select each stage below to trace how BossX servers encrypt the 20-digit payload, how your UID account validates it, and how Power Engine starts.',
        prevBtn: 'Previous Stage',
        nextBtn: 'Next Stage',
        diagramLabels: {
          stage1Input: '4 Vending Server Payload Fields',
          stage1Key: 'Unique Decoder Key Encryption (UID)',
          stage1Output: '20-Digit Encrypted STS Output',
          stage2Input: '20-Digit Input on Account UID',
          stage2Verify: 'Key-Pair Decryption & Identity Check',
          stage2Pass: 'UID & NKK Match → Valid',
          stage2Fail: 'UID Mismatch / Typo → Reject',
          stage3Trigger: 'Verification Status: Valid',
          stage3Core: 'Power Engine Validator Active',
          stage3Output: 'Per-Second Reward Validation Running',
        },
        stages: [
          {
            number: '01',
            shortTitle: 'Server Encryption',
            title: 'BossX Server Code Generation (Encryption)',
            description:
              'When purchasing an AccessKey, the BossX vending system combines four critical fields and encrypts them with a secret decoder key unique to your UID into 20 numeric digits:',
            items: [
              {
                tag: 'a · UID',
                label: 'Target Account UID',
                detail: 'Locks the AccessKey exclusively to one destination account.',
              },
              {
                tag: 'b · NET',
                label: 'Net Purchase Amount',
                detail: 'Exact AccessKey allocation after system fee deduction.',
              },
              {
                tag: 'c · KID',
                label: 'Key Identifier (KID)',
                detail: 'Creation timestamp marker preventing repeated reuse.',
              },
              {
                tag: 'd · NKK',
                label: 'Node Error Correction',
                detail: 'Integrity check ensuring mistyped digits never corrupt validation.',
              },
            ],
          },
          {
            number: '02',
            shortTitle: 'UID Decryption',
            title: 'UID Account Reading (Decryption & Validation)',
            description:
              'Each account stores its paired cryptographic key matching the BossX server. Upon entering the 20-digit node:',
            items: [
              {
                tag: 'a · DEC',
                label: '20-Digit STS Decryption',
                detail: 'The account opens the AccessKey and decodes all 20 digits into raw instructions.',
              },
              {
                tag: 'b · VER',
                label: 'UID Identity Match',
                detail: 'Verifies target UID, KID, and NKK. If mismatched, the system returns Reject.',
              },
            ],
          },
          {
            number: '03',
            shortTitle: 'Power Engine Start',
            title: 'Power Engine Validator Ignition',
            description:
              'Once all checks return valid, the account confirms success and immediately prompts internal activation:',
            items: [
              {
                tag: 'a · OK',
                label: 'Account Verification Passed',
                detail: 'STS instructions confirmed authentic for the active UID.',
              },
              {
                tag: 'b · PWR',
                label: 'Ignite Power Engine',
                detail: 'Internal engine engages immediately to validate BossX rewards every second.',
              },
            ],
          },
        ],
      },
    },
    programs: {
      sectionLabel: '03. 7 Flagship BossX Programs',
      title: 'Seven Integrated Programs Inside the BossX Ecosystem',
      lead: 'Alongside MasterAccess, the BossX ecosystem brings together seven flagship pillars spanning digital earning tracks, internal market liquidity, artificial intelligence, and custodial wallet infrastructure.',
      filters: {
        all: 'All (7)',
        earning: 'Programs & Market',
        tech: 'Token, AI & Wallet',
      },
      items: [
        {
          id: 'tap-to-earn',
          number: '01',
          category: 'earning',
          title: 'Tap to Earn Program',
          subtitle: 'Digital Asset Productivity',
          description:
            'Combines three core earning mechanisms inside one track: validator node participation via MasterAccess, liquidity Farming, and structured Copy Trade execution.',
          pillars: ['MasterAccess', 'Farming', 'Copy Trade'],
        },
        {
          id: 'share-to-earn',
          number: '02',
          category: 'earning',
          title: 'Share to Earn Program',
          subtitle: 'Community Expansion',
          description:
            'Transparent Affiliate and Referral incentive architecture rewarding members who expand participation across BossX and the MasterAccess program.',
          pillars: ['Affiliate', 'Referral'],
        },
        {
          id: 'play-to-earn',
          number: '03',
          category: 'earning',
          title: 'Play to Earn Program',
          subtitle: 'Interactive Web3 Entertainment',
          description:
            'Integrates blockchain Gaming, verifiable NFT digital assets, and Metaverse virtual environments connected directly to BossX utility.',
          pillars: ['Game', 'NFT', 'Metaverse'],
        },
        {
          id: 'internal-market',
          number: '04',
          category: 'earning',
          title: 'Internal Market Program',
          subtitle: 'Ecosystem Liquidity Desk',
          description:
            'Dedicated built-in marketplace serving as the primary venue for buying and selling BossX Token directly inside the ecosystem.',
          pillars: ['Buy BossX', 'Sell BossX', 'USDT Pair'],
        },
        {
          id: 'cryptocurrency',
          number: '05',
          category: 'tech',
          title: 'Cryptocurrency',
          subtitle: 'Core Digital Asset',
          description:
            'BossX Token on the TRON TRC-20 network with a 100 million supply cap (1% premine and 99% smart-contract reserve), functioning as the settlement backbone of every program.',
          pillars: ['BossX Token', 'TRC-20 Standard'],
        },
        {
          id: 'ai-agent',
          number: '06',
          category: 'tech',
          title: 'AI & BossX AI Agent',
          subtitle: 'Artificial Intelligence',
          description:
            'Artificial Intelligence integration powered by BossX AI Agent to streamline ecosystem data analysis, user assistance, and intelligent automation.',
          pillars: ['Artificial Intelligence', 'BossX AI Agent'],
        },
        {
          id: 'bossx-wallet',
          number: '07',
          category: 'tech',
          title: 'BossX Wallet',
          subtitle: 'Unified Asset Custody',
          description:
            'Purpose-built Custodial crypto wallet simplifying BossX and TRC-20 USDT storage while connecting seamlessly across every BossX program.',
          pillars: ['Custodial Wallet', 'Asset Custody'],
        },
      ],
    },
    tokenomics: {
      sectionLabel: '04. Tokenomics & Smart Contract Logic',
      title: '100 Million Max Supply: 1% Premine, 99% Released on Validator Claim',
      lead: 'BossX supply mechanics prevent early market flooding. The remaining 99 million tokens stay locked inside smart-contract logic until active validators execute a claim.',
      imageAlt: 'Obsidian and brushed gold geometric smart contract treasury vault representing locked BossX supply',
      stats: [
        {
          label: 'Total Maximum Supply',
          value: '100,000,000 BOSSX',
          detail: 'Hard supply ceiling deployed on TRON TRC-20.',
        },
        {
          label: 'Initial Premine Supply',
          value: '1,000,000 BOSSX (1%)',
          detail: 'The sole premine float released at ecosystem inception.',
        },
        {
          label: 'Smart Contract Reserve',
          value: '99,000,000 BOSSX (99%)',
          detail: 'Minted into circulation solely when active validators execute a claim.',
        },
      ],
      smartContractTitle: 'When Are the Remaining 99 Million Tokens Released?',
      smartContractBody:
        'Release timing is governed entirely by active validators. While reward accrual runs every second, new BossX tokens enter circulating supply from smart-contract logic only when an active validator executes a claim.',
      scarcityTitle: 'Supply Discipline Against Rising Ecosystem Demand',
      scarcityBody:
        'With only 1 million premine tokens initially circulating while users require BossX to purchase AccessKey codes, constrained premine supply helps protect price stability and supports upward market resilience whenever user demand outpaces available float.',
      claimLifecycle: {
        title: 'Off-Chain Accounting to On-Chain Token Minting (Claim to Wallet)',
        subtitle:
          'A clear architectural boundary between internal reward accrual that stays off-chain and the exact action that triggers smart-contract minting into circulating supply.',
        stages: [
          {
            step: '01',
            scope: 'Off-Chain · Per-Second Accrual',
            title: 'Per-Second Reward Generation',
            chainState: 'Not Recorded On-Chain · Zero Circulating Supply Impact',
            description:
              'While active rewards stream every second, the process remains internal to platform accounting and is not written to the blockchain. Smart-contract logic has not called or emitted any circulating tokens yet.',
            isOnChain: false,
          },
          {
            step: '02',
            scope: 'Off-Chain · Internal Ledger',
            title: 'Per-Minute Autoclaim',
            chainState: 'Not Recorded On-Chain · Zero Circulating Supply Impact',
            description:
              'Even when accrued rewards sweep through per-minute autoclaim into the internal ledger, that step is still not recorded on the blockchain. Smart-contract logic still holds the tokens outside circulating supply.',
            isOnChain: false,
          },
          {
            step: '03',
            scope: 'On-Chain · Validator Execution',
            title: 'Click Claim to Wallet',
            chainState: 'Recorded On-Chain · Mints Exact BOSSX to Circulating Supply',
            description:
              'Only when a user or validator clicks Claim to Wallet does the system commit the event on-chain—triggering smart-contract logic to mint BossX tokens in the exact amount claimed directly to the wallet.',
            isOnChain: true,
          },
        ],
        boundaryLeftLabel: 'Before Claim to Wallet (Per-Second & Autoclaim)',
        boundaryLeftValue: '0 BOSSX called from smart contract · Circulating supply unchanged',
        boundaryRightLabel: 'Upon Clicking Claim to Wallet',
        boundaryRightValue: 'Smart contract mints exact claimed amount · Enters TRC-20 circulation',
      },
      explorer: {
        title: 'Smart Contract Emission Explorer (99M Locked Reserve)',
        subtitle:
          'Adjust active validator count and elapsed months to visualize how the 99M reserve enters circulation gradually rather than all at once.',
        validatorsLabel: 'Active AccessKey Validators',
        monthsLabel: 'Elapsed Time (Months)',
        initialPoolLabel: 'Premine (1%)',
        validatorMintedLabel: 'Born via Validators',
        remainingContractLabel: 'Remaining Smart Contract Lock',
        circulatingShareLabel: 'Circulating Share of 100M',
        note: 'Illustrative validator-driven emission curve upon claim realization (0.0005 BOSSX/sec per simulated unit). Emission caps strictly once 99M reserve is reached.',
      },
    },
    roadmap: {
      sectionLabel: '05. BossX TRC-20 Roadmap',
      title: 'Network Deployment & Ecosystem Milestones',
      lead: 'Structured execution from TRC-20 smart-contract launch and 99% supply lock through MasterAccess integration and liquidity growth.',
      filters: {
        all: 'All Phases',
        active: 'Completed & Active',
        upcoming: 'Upcoming',
      },
      phases: [
        {
          phase: 'Phase 01',
          period: 'TRC-20 Foundation',
          statusKey: 'completed',
          statusLabel: 'Completed',
          title: 'TRC-20 Smart Contract & 99% Supply Lock Architecture',
          summary:
            'Deployment of BossX on the TRON TRC-20 network with a 100M fixed cap, 1M premine float, and 99M smart-contract reserve governed by validator output.',
          deliverables: [
            'Low-fee TRC-20 token standard deployment',
            'Strict 1,000,000 BOSSX premine allocation',
            'Smart-contract lock rules for 99,000,000 BOSSX reserve',
          ],
        },
        {
          phase: 'Phase 02',
          period: 'Program Integration',
          statusKey: 'active',
          statusLabel: 'Active',
          title: 'MasterAccess Launch, AccessKey & Internal Market',
          summary:
            'Connecting BossX payment utility with unique AccessKey node licenses, continuous per-second reward accounting, and direct BOSSX-to-USDT Internal Market settlement.',
          deliverables: [
            'AccessKey node license issuance and redemption settled in BossX Token',
            'Real-time per-second validator reward engine',
            'Internal Market BOSSX / USDT conversion desk',
          ],
        },
        {
          phase: 'Phase 03',
          period: 'Education & Adoption',
          statusKey: 'active',
          statusLabel: 'Active',
          title: 'Bilingual Crypto Education Hub & Community Onboarding',
          summary:
            'Launching bilingual Indonesian and English educational resources covering PoW, PoS, TRC-20 mechanics, and transparent BossX tokenomics.',
          deliverables: [
            'Official BossX bilingual (ID / EN) educational portal',
            'Interactive AccessKey & supply emission visualizers',
            'Guided TRC-20 onboarding documentation for new validators',
          ],
        },
        {
          phase: 'Phase 04',
          period: 'Ecosystem Scale',
          statusKey: 'upcoming',
          statusLabel: 'Upcoming',
          title: 'Liquidity Expansion, Public Verification & New Utilities',
          summary:
            'Scaling market depth alongside validator growth, publishing transparent TRC-20 supply tracking tools, and expanding BossX ecosystem utility.',
          deliverables: [
            'Public on-chain TRC-20 circulating supply monitor',
            'Expanded liquidity corridors and ecosystem partnerships',
            'Next-generation AccessKey validator infrastructure upgrades',
          ],
        },
      ],
    },
    faq: {
      sectionLabel: '06. Frequently Asked Questions',
      title: 'Key Details on BossX, AccessKey, and MasterAccess',
      lead: 'Clear answers covering TRC-20 network design, digital node license keys, and smart-contract emission rules.',
      items: [
        {
          id: 'what-is-bossx',
          question: 'What is the core role of BossX Token in MasterAccess?',
          answer:
            'BossX Token (TRC-20) acts as both the payment asset required to purchase AccessKey node codes and the reward token paid to validators every second, which can then be sold for USDT in the MasterAccess Internal Market.',
        },
        {
          id: 'how-accesskey-works',
          question: 'How does the 20-digit STS AccessKey mechanism work?',
          answer:
            'Every 20-digit AccessKey is encrypted by the BossX server using the Standard Transfer Specification (STS) protocol—binding the target UID, net amount after fee, Key Identifier (KID), and Node Error Correction (NKK) with a unique decoder key. When entered, your account decrypts and verifies UID ownership before igniting the Power Engine.',
        },
        {
          id: 'when-99m-released',
          question: 'When are the 99 million locked BossX tokens released?',
          answer:
            'The 99 million reserve is never dumped arbitrarily. New tokens enter circulating supply only when active validators execute a claim on their accumulated rewards.',
        },
        {
          id: 'why-trc20',
          question: 'Why does BossX run on the TRON TRC-20 standard?',
          answer:
            'TRON TRC-20 provides fast block confirmation and low transaction fees, making frequent BossX transfers and USDT settlements efficient for everyday participants.',
        },
        {
          id: 'how-to-usdt',
          question: 'How do validators convert BossX rewards into USDT?',
          answer:
            'Earned BossX rewards inside the MasterAccess platform can be sold directly for USDT through the built-in Internal Market.',
        },
      ],
    },
    footer: {
      tagline: 'Cryptocurrency Education, TRC-20 Tokenomics, and MasterAccess Validator Architecture.',
      networkNote: 'Network Standard: TRON TRC-20 · Max Supply: 100,000,000 BOSSX',
      languageLabel: 'Language',
      disclaimerTitle: 'Cryptocurrency Risk Disclaimer',
      disclaimerBody:
        'All materials on this site are provided strictly for educational and informational purposes regarding blockchain consensus models, BossX Tokenomics, and the MasterAccess ecosystem. Digital assets carry substantial market volatility and risk of capital loss. Nothing presented here constitutes financial, investment, legal, or tax advice, nor a guarantee of fixed returns. Always conduct independent research before participating.',
      copyright: '© 2026 BossX Ecosystem. Educational & Token Information Portal.',
    },
  },
};
