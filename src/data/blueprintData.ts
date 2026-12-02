import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase A (Kelas 1) Mata Pelajaran Pendidikan Pancasila
 * Lingkup Materi: Teman Baru
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan 30 butir soal Kurikulum Merdeka Fase A (Kelas 1) - Pancasila (Teman Baru)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali pentingnya menyapa dan memperkenalkan diri saat bertemu teman baru di sekolah.',
    indikatorSoal:
      'Disajikan situasi hari pertama masuk sekolah di kelas 1, peserta didik dapat menentukan sikap awal yang tepat saat bertemu teman baru.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu mempraktikkan sikap sopan santun dan ramah saat berkenalan dengan teman baru.',
    indikatorSoal:
      'Disajikan gambar dua siswa kelas 1 sedang berkenalan di kelas, peserta didik dapat mengidentifikasi sikap tubuh yang sopan sesuai gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu menyebutkan identitas diri (nama lengkap, nama panggilan, dan tempat tinggal) saat memperkenalkan diri.',
    indikatorSoal:
      'Disajikan narasi kegiatan perkenalan di depan kelas, peserta didik dapat menentukan informasi utama identitas diri yang perlu disampaikan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu mengucapkan kalimat sapaan yang santun saat bertemu teman di lingkungan sekolah.',
    indikatorSoal:
      'Disajikan situasi dua teman baru bertemu di gerbang sekolah pada pagi hari, peserta didik dapat memilih kalimat sapaan yang sopan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi dan menghargai perbedaan ciri fisik teman baru di lingkungan sekolah.',
    indikatorSoal:
      'Disajikan narasi perbedaan bentuk rambut dua teman sekelas, peserta didik dapat menentukan sikap saling menghargai terhadap perbedaan fisik tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu menunjukkan sikap rukun dan tidak membeda-bedakan teman saat bermain bersama.',
    indikatorSoal:
      'Disajikan gambar anak-anak yang beragam latar belakang sedang bermain bersama di halaman sekolah, peserta didik dapat menentukan nilai kerukunan yang ditunjukkan gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu menghargai perbedaan kegemaran atau hobi teman baru sebagai bagian dari keberagaman.',
    indikatorSoal:
      'Disajikan cerita dua teman yang memiliki kegemaran berbeda (menggambar dan membaca), peserta didik dapat menentukan sikap saling menghargai kegemaran.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu membiasakan memanggil teman dengan nama panggilan yang baik sebagai bentuk penghormatan.',
    indikatorSoal:
      'Disajikan konteks memanggil teman baru di kelas, peserta didik dapat menentukan cara memanggil teman yang sopan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu membiasakan mengucapkan kata "terima kasih" setelah menerima bantuan dari teman.',
    indikatorSoal:
      'Disajikan kejadian teman baru membantu mengambilkan pensil yang jatuh, peserta didik dapat menentukan ucapan santun yang harus disampaikan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu membiasakan meminta maaf dengan tulus ketika tidak sengaja melakukan kesalahan kepada teman.',
    indikatorSoal:
      'Disajikan peristiwa siswa tidak sengaja menabrak teman saat berlari, peserta didik dapat menentukan tindakan tanggung jawab dan permintaan maaf yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan sikap peduli dan tolong-menolong kepada teman baru yang mengalami kesulitan.',
    indikatorSoal:
      'Disajikan gambar siswa membantu teman baru memungut buku yang terjatuh, peserta didik dapat mengidentifikasi sikap terpuji pada gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu menyambut siswa baru atau pindahan dengan ramah agar tercipta lingkungan pertemanan yang nyaman.',
    indikatorSoal:
      'Disajikan cerita tentang siswa pindahan yang masih pemalu di kelas, peserta didik dapat menentukan sikap penerimaan yang ramah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu menghormati teman baru yang berbeda agama ketika sedang berdoa sesuai ajaran agamanya.',
    indikatorSoal:
      'Disajikan situasi teman baru sedang berdoa sebelum makan bekal, peserta didik dapat menentukan sikap toleransi yang sesuai sila pertama Pancasila.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik mampu menggunakan kata "tolong" dengan santun saat meminta bantuan atau meminjam barang teman.',
    indikatorSoal:
      'Disajikan kebutuhan meminjam penghapus milik teman sebangku, peserta didik dapat memilih kalimat permintaan tolong yang santun.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu bekerja sama melaksanakan tugas piket kelas bersama teman baru dengan adil.',
    indikatorSoal:
      'Disajikan situasi pembagian jadwal piket kelas bersama teman baru, peserta didik dapat menentukan sikap kerja sama yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik mampu mematuhi aturan kelas dengan mendengarkan teman yang sedang memperkenalkan diri di depan kelas.',
    indikatorSoal:
      'Disajikan gambar suasana kelas saat seorang siswa memperkenalkan diri di depan teman-temannya, peserta didik dapat menentukan sikap tertib pendengar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Peserta didik mampu memahami manfaat menjaga kerukunan dengan teman baru untuk menciptakan suasana sekolah yang damai.',
    indikatorSoal:
      'Disajikan narasi kehidupan berteman yang rukun di kelas, peserta didik dapat mengidentifikasi dampak positif kerukunan di sekolah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali peran bahasa Indonesia sebagai alat pemersatu dalam berteman dengan teman dari berbagai daerah.',
    indikatorSoal:
      'Disajikan cerita dua teman baru yang berasal dari daerah berbeda (Bali dan Jawa), peserta didik dapat menganalisis bahasa persatuan yang digunakan agar saling mengerti.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi beberapa perilaku santun saat berkenalan dengan teman baru di sekolah.',
    indikatorSoal:
      'Disajikan tiga pilihan sikap saat berkenalan dengan teman baru, peserta didik dapat memilih dua sikap yang benar dan sopan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan sikap ramah dan mau berbagi dengan teman baru saat jam istirahat.',
    indikatorSoal:
      'Disajikan gambar tiga anak duduk di taman sekolah saling berbagi bekal, peserta didik dapat memilih dua sikap baik yang sesuai dengan ilustrasi gambar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis manfaat hidup rukun dan memiliki banyak teman baru di lingkungan sekolah.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang berteman di kelas 1, peserta didik dapat memilih dua manfaat positif hidup rukun dengan banyak teman.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan sikap yang benar dan salah saat pertama kali berkenalan dengan teman baru.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang cara berkenalan dengan teman baru, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi sikap menghargai perbedaan ciri fisik dan daerah asal teman baru.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai keberagaman ciri fisik dan asal daerah teman, peserta didik dapat menilai Benar atau Salah pada tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik mampu memahami dan mematuhi aturan bermain bersama teman baru di halaman sekolah.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang aturan bermain bersama teman baru, peserta didik dapat menentukan pernyataan yang Benar dan Salah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis sikap menghargai perbedaan kegemaran teman baru berdasarkan pengamatan visual.',
    indikatorSoal:
      'Disajikan gambar tiga teman dengan hobi berbeda (menggambar, membaca, bermain bola), peserta didik dapat menentukan kebenaran (Benar/Salah) dari tiga pernyataan terkait gambar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan penggunaan kata santun (tolong, maaf, terima kasih) dalam interaksi dengan teman baru.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kebiasaan berbicara santun di kelas, peserta didik dapat menilai Benar atau Salah setiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu menilai ketulusan dalam sikap tolong-menolong terhadap teman baru di sekolah.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai perilaku menolong teman di sekolah, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan sikap menghargai dan bekerja sama saat belajar bersama teman baru di kelas.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kegiatan belajar bersama di kelas, peserta didik dapat menilai Benar atau Salah pada setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis pentingnya sikap jujur dan sportif ketika bermain dengan teman baru.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kejujuran dan ketaatan aturan saat bermain, peserta didik dapat mengevaluasi kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Pancasila',
    tujuanPembelajaran:
      'Peserta didik mampu mengaitkan pengalaman berteman di sekolah dengan pengamalan nilai sila-sila Pancasila.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang pengamalan sila pertama, kedua, dan ketiga Pancasila dalam berteman, peserta didik dapat menganalisis Benar atau Salah pada tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam kehidupan berteman di sekolah.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan permasalahan kontekstual tentang ${q.topic}, peserta didik dapat menentukan sikap atau jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('perbedaan') || t.includes('fisik') || t.includes('kegemaran') || t.includes('mengenal')) {
    return 'Bhinneka Tunggal Ika';
  }
  if (t.includes('aturan') || t.includes('kata santun') || t.includes('jujur') || t.includes('etika')) {
    return 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945';
  }
  if (t.includes('kerukunan') || t.includes('daerah') || t.includes('manfaat')) {
    return 'Negara Kesatuan Republik Indonesia';
  }
  return 'Pancasila';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & mengevaluasi sikap',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
