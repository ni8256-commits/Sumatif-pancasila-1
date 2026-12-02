import { Question } from '../types';
import imgBerkenalanSopan from '../assets/images/berkenalan_sopan_1796190016674.jpg';
import imgBermainBersama from '../assets/images/bermain_bersama_1796190016944.jpg';
import imgMembantuTeman from '../assets/images/sikap_membantu_teman_1796190017713.jpg';
import imgPerkenalanKelas from '../assets/images/aturan_perkenalan_kelas_1796190017619.jpg';
import imgBerbagiBekal from '../assets/images/berbagi_bekal_teman_1796190018459.jpg';
import imgPerbedaanHobi from '../assets/images/perbedaan_hobi_rukun_1796190018359.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // ==========================================
  // PILIHAN GANDA (18 SOAL) - ID 1 s.d. 18
  // ==========================================
  {
    id: 1,
    type: 'pg',
    topic: 'Mengenal Diri & Teman Baru',
    difficulty: 'Mudah',
    text: 'Saat hari pertama masuk sekolah di kelas 1, kamu bertemu dengan banyak teman yang belum dikenal. Agar saling mengenal, hal pertama yang sebaiknya kamu lakukan adalah...',
    options: [
      { id: 'A', text: 'Berdiam diri saja di bangku' },
      { id: 'B', text: 'Menyapa dengan ramah dan memperkenalkan diri' },
      { id: 'C', text: 'Bersembunyi di belakang tas sekolah' },
      { id: 'D', text: 'Menangis dan pulang ke rumah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Saat bertemu teman baru di sekolah, kita sebaiknya menyapa dengan ramah, tersenyum, dan memperkenalkan diri agar bisa berteman dengan baik.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Cara Berkenalan yang Sopan',
    difficulty: 'Mudah',
    imageUrl: imgBerkenalanSopan,
    imageAlt: 'Ilustrasi dua siswa SD kelas 1 berjabat tangan dan tersenyum ramah saat berkenalan',
    text: 'Perhatikan gambar di atas! Dua siswa tersebut sedang berkenalan dengan teman baru di kelas. Sikap tubuh yang baik saat berkenalan sesuai gambar adalah...',
    options: [
      { id: 'A', text: 'Tersenyum ramah dan berjabat tangan dengan sopan' },
      { id: 'B', text: 'Memalingkan wajah dan cemberut' },
      { id: 'C', text: 'Berteriak keras di depan wajah teman' },
      { id: 'D', text: 'Mendorong bahu teman baru' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada gambar tampak dua siswa kelas 1 tersenyum ramah, saling menatap, dan berjabat tangan dengan sopan saat berkenalan.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Identitas Diri Saat Berkenalan',
    difficulty: 'Mudah',
    text: 'Ketika memperkenalkan diri kepada teman baru di depan kelas, informasi utama yang kita sebutkan adalah...',
    options: [
      { id: 'A', text: 'Nama lengkap atau nama panggilan serta tempat tinggal' },
      { id: 'B', text: 'Harga sepatu dan baju seragam yang dipakai' },
      { id: 'C', text: 'Jumlah mainan yang ada di kamar' },
      { id: 'D', text: 'Nilai ulangan kakak di rumah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Saat memperkenalkan diri kepada teman baru, kita menyebutkan nama lengkap, nama panggilan, dan alamat rumah atau asal kita agar teman mudah mengingat kita.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Ucapan Salam Saat Bertemu Teman',
    difficulty: 'Mudah',
    text: 'Pagi hari saat tiba di gerbang sekolah, Edo bertemu dengan Dayu yang merupakan teman barunya. Kalimat sapaan yang paling sopan diucapkan Edo adalah...',
    options: [
      { id: 'A', text: 'Minggir, aku mau lewat!' },
      { id: 'B', text: 'Selamat pagi Dayu, apa kabarmu?' },
      { id: 'C', text: 'Kenapa kamu datang ke sini?' },
      { id: 'D', text: 'Jangan dekati aku ya!' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menyapa teman baru dengan ucapan "Selamat pagi" dan menanyakan kabar menunjukkan sikap ramah serta sopan santun.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Mengenal Perbedaan Ciri Fisik Teman',
    difficulty: 'Sedang',
    text: 'Teman baru Beni bernama Udin. Rambut Beni lurus, sedangkan rambut Udin keriting. Meskipun ciri fisik mereka berbeda, sikap Beni kepada Udin sebaiknya...',
    options: [
      { id: 'A', text: 'Mengejek rambut Udin yang keriting' },
      { id: 'B', text: 'Tidak mau duduk di dekat Udin' },
      { id: 'C', text: 'Tetap menghormati dan mau berteman dengan Udin' },
      { id: 'D', text: 'Memilih teman yang rambutnya sama saja' },
    ],
    correctAnswer: 'C',
    explanation:
      'Setiap anak memiliki ciri fisik yang berbeda sebagai anugerah Tuhan. Kita harus saling menghormati dan berteman tanpa memandang perbedaan fisik.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Bermain Rukun Bersama Teman Baru',
    difficulty: 'Mudah',
    imageUrl: imgBermainBersama,
    imageAlt: 'Ilustrasi anak-anak SD kelas 1 beragam latar belakang bermain balok dan bola dengan rukun di halaman sekolah',
    text: 'Amati gambar di atas! Anak-anak kelas 1 terlihat sedang bermain bersama di halaman sekolah. Sikap yang ditunjukkan pada gambar tersebut adalah...',
    options: [
      { id: 'A', text: 'Berebut mainan sampai menangis' },
      { id: 'B', text: 'Bermain rukun tanpa membeda-bedakan teman' },
      { id: 'C', text: 'Memilih-milih teman yang sama saja' },
      { id: 'D', text: 'Melarang teman lain ikut bermain' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar menunjukkan anak-anak yang berbeda latar belakang tetap bermain bersama dengan gembira, saling berbagi, dan menjaga kerukunan.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Mengenal Kegemaran Teman Baru',
    difficulty: 'Sedang',
    text: 'Siti gemar menggambar bunga, sedangkan teman barunya Lani gemar membaca buku cerita. Sikap Siti terhadap kegemaran Lani yang berbeda adalah...',
    options: [
      { id: 'A', text: 'Menghargai kegemaran Lani dan tetap berteman baik' },
      { id: 'B', text: 'Memaksa Lani agar suka menggambar saja' },
      { id: 'C', text: 'Menyembunyikan buku cerita milik Lani' },
      { id: 'D', text: 'Menjauhi Lani karena tidak sama kegemarannya' },
    ],
    correctAnswer: 'A',
    explanation:
      'Perbedaan hobi atau kegemaran adalah hal yang biasa. Kita harus saling menghargai kegemaran teman agar pertemanan tetap harmonis.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Menyebut Nama Teman dengan Baik',
    difficulty: 'Mudah',
    text: 'Teman barumu bernama Putu. Saat memanggil Putu di kelas, kamu harus memanggilnya dengan...',
    options: [
      { id: 'A', text: 'Nama julukan yang jelek' },
      { id: 'B', text: 'Nama panggilan aslinya dengan suara yang lembut' },
      { id: 'C', text: 'Suara teriakan sambil tertawa' },
      { id: 'D', text: 'Kata-kata yang tidak sopan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Memanggil teman menggunakan nama aslinya dengan suara lembut adalah wujud rasa hormat dan kasih sayang kepada teman.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Kata Ajaib: Terima Kasih',
    difficulty: 'Mudah',
    text: 'Pensilmu jatuh di bawah meja, lalu teman barumu mengambilkannya untukmu. Kata yang harus kamu ucapkan kepadanya adalah...',
    options: [
      { id: 'A', text: 'Tolong' },
      { id: 'B', text: 'Permisi' },
      { id: 'C', text: 'Terima kasih' },
      { id: 'D', text: 'Selamat tinggal' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ketika kita menerima bantuan atau kebaikan dari teman, kita wajib mengucapkan "Terima kasih" dengan tulus.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Kata Ajaib: Maaf',
    difficulty: 'Sedang',
    text: 'Saat berlari di halaman sekolah, Made tidak sengaja menabrak bahu teman barunya hingga terjatuh. Sikap Made yang benar adalah...',
    options: [
      { id: 'A', text: 'Langsung lari menjauh agar tidak dimarahi' },
      { id: 'B', text: 'Segera meminta maaf dan membantu teman berdiri' },
      { id: 'C', text: 'Menyalahkan teman karena berdiri di jalan' },
      { id: 'D', text: 'Menertawakan teman yang terjatuh' },
    ],
    correctAnswer: 'B',
    explanation:
      'Jika melakukan kesalahan atau tidak sengaja menyakiti teman, kita harus berani meminta maaf dengan tulus dan menolongnya.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Sikap Tolong-Menolong Terhadap Teman Baru',
    difficulty: 'Mudah',
    imageUrl: imgMembantuTeman,
    imageAlt: 'Ilustrasi siswa SD membantu teman barunya memungut buku dan pensil warna yang terjatuh di lorong sekolah',
    text: 'Perhatikan gambar di atas! Buku dan pensil teman barumu terjatuh di lantai sekolah. Sikap terpuji yang dilakukan oleh siswa pada gambar adalah...',
    options: [
      { id: 'A', text: 'Membiarkannya saja dan langsung pergi ke kelas' },
      { id: 'B', text: 'Membantu memungut buku dan pensil yang jatuh' },
      { id: 'C', text: 'Menginjak buku teman agar kotor' },
      { id: 'D', text: 'Menertawakan teman yang sedang kesusahan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar memperlihatkan sikap tolong-menolong (sesuai sila kedua Pancasila), yaitu segera membantu teman yang kesulitan memungut buku dan pensilnya.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Menyambut Siswa Pindahan / Teman Baru',
    difficulty: 'Sedang',
    text: 'Di kelas 1 ada siswa baru pindahan dari luar kota bernama Komang. Ia tampak masih malu-malu dan belum punya teman. Sikapmu sebagai teman sekelas adalah...',
    options: [
      { id: 'A', text: 'Mengajaknya berkenalan dan bermain bersama saat istirahat' },
      { id: 'B', text: 'Membiarkannya duduk sendirian sepanjang hari' },
      { id: 'C', text: 'Mengolok-olok logat bicaranya yang berbeda' },
      { id: 'D', text: 'Melarangnya duduk di kursi dekatmu' },
    ],
    correctAnswer: 'A',
    explanation:
      'Menyambut teman baru dengan hangat dan mengajaknya bermain bersama membuatnya merasa senang, nyaman, dan cepat akrab.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Menghargai Perbedaan Agama Teman',
    difficulty: 'Sedang',
    text: 'Sebelum makan bekal bersama di sekolah, teman barumu berdoa sesuai ajaran agamanya. Sikap yang tepat kamu lakukan adalah...',
    options: [
      { id: 'A', text: 'Mengganggunya agar cepat selesai berdoa' },
      { id: 'B', text: 'Menghormati dan tidak berisik saat teman berdoa' },
      { id: 'C', text: 'Menertawakan cara berdoanya' },
      { id: 'D', text: 'Melarangnya berdoa di dalam kelas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menghormati teman yang sedang berdoa sesuai agamanya merupakan pengamalan sila pertama Pancasila (Ketuhanan Yang Maha Esa).',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Kata Ajaib: Tolong',
    difficulty: 'Mudah',
    text: 'Kamu ingin meminjam penghapus milik teman sebangkumu karena penghapusmu tertinggal di rumah. Kalimat yang santun kamu ucapkan adalah...',
    options: [
      { id: 'A', text: 'Sini pinjam penghapusmu sekarang!' },
      { id: 'B', text: 'Boleh tolong pinjamkan penghapusmu sebentar?' },
      { id: 'C', text: 'Aku ambil saja ya tanpa bilang!' },
      { id: 'D', text: 'Cepat beri aku penghapus!' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menggunakan kata "tolong" saat meminta bantuan atau meminjam barang menunjukkan kesopanan dan menghargai milik teman.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Kerja Sama Membersihkan Kelas',
    difficulty: 'Sedang',
    text: 'Saat jadwal piket kelas tiba, kamu satu kelompok dengan teman baru. Agar pekerjaan cepat selesai dan tetap rukun, kalian harus...',
    options: [
      { id: 'A', text: 'Menyuruh teman baru menyapu sendirian' },
      { id: 'B', text: 'Bekerja sama membagi tugas dengan adil' },
      { id: 'C', text: 'Bermain kejar-kejaran di dalam kelas' },
      { id: 'D', text: 'Pulang lebih dulu sebelum kelas bersih' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bekerja sama atau bergotong royong dengan teman piket membuat pekerjaan terasa ringan, cepat selesai, dan mempererat persahabatan.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Etika Mendengarkan Teman Berbicara',
    difficulty: 'Sedang',
    imageUrl: imgPerkenalanKelas,
    imageAlt: 'Ilustrasi siswa berdiri sopan memperkenalkan diri di depan kelas dan teman-teman duduk mendengarkan dengan tertib',
    text: 'Lihatlah gambar suasana kelas di atas! Seorang teman baru sedang berdiri memperkenalkan diri di depan kelas. Sikap teman-teman yang duduk di bangku seharusnya...',
    options: [
      { id: 'A', text: 'Mengobrol sendiri dengan teman sebangku' },
      { id: 'B', text: 'Mendengarkan dengan tenang dan penuh perhatian' },
      { id: 'C', text: 'Tidur di atas meja belajar' },
      { id: 'D', text: 'Membuat keributan agar suaranya tidak terdengar' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sesuai gambar, saat teman sedang berbicara atau memperkenalkan diri di depan kelas, kita harus duduk rapi dan mendengarkan dengan tenang sebagai tanda menghargai.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Menjaga Kerukunan di Sekolah',
    difficulty: 'Mudah',
    text: 'Jika kita rukun dan saling menyayangi dengan semua teman baru di kelas, suasana belajar di sekolah akan terasa...',
    options: [
      { id: 'A', text: 'Menyenangkan, aman, dan penuh semangat' },
      { id: 'B', text: 'Sepi dan membosankan' },
      { id: 'C', text: 'Menakutkan karena sering bertengkar' },
      { id: 'D', text: 'Kacau dan tidak nyaman' },
    ],
    correctAnswer: 'A',
    explanation:
      'Hidup rukun bersama teman sesuai nilai sila ketiga Pancasila (Persatuan Indonesia) membuat suasana kelas menjadi nyaman dan menyenangkan.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Menghargai Asal Daerah Teman',
    difficulty: 'Sukar',
    text: 'Kadek berasal dari Bali, sedangkan teman barunya Andi berasal dari Jawa. Meskipun berbeda daerah asal dan bahasa daerah, mereka tetap bisa bermain dan belajar bersama dengan rukun menggunakan bahasa...',
    options: [
      { id: 'A', text: 'Bahasa isyarat saja sepanjang waktu' },
      { id: 'B', text: 'Bahasa Indonesia sebagai bahasa persatuan' },
      { id: 'C', text: 'Bahasa asing agar sulit dimengerti' },
      { id: 'D', text: 'Berteriak agar teman mengerti' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bahasa Indonesia merupakan bahasa persatuan yang memudahkan kita berkomunikasi dan berteman akrab dengan teman dari berbagai daerah di Indonesia.',
  },

  // ==========================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL, MASING-MASING 3 OPSI) - ID 19-21
  // ==========================================================
  {
    id: 19,
    type: 'pgk',
    topic: 'Adab Berkenalan dengan Teman Baru',
    difficulty: 'Sedang',
    text: 'Pilihlah DUA sikap yang benar dan sopan saat kamu berkenalan dengan teman baru di sekolah! (Pilih lebih dari satu jawaban benar)',
    options: [
      { id: 'A', text: 'Tersenyum ramah dan menyebutkan nama dengan jelas' },
      { id: 'B', text: 'Mengucapkan salam sambil menatap teman dengan sopan' },
      { id: 'C', text: 'Memalingkan badan dan menolak menyebutkan nama' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Saat berkenalan yang sopan, kita tersenyum ramah, menyebutkan nama dengan jelas (A), serta mengucapkan salam sambil menatap teman dengan sopan (B). Memalingkan badan (C) tidak sopan.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Berbagi & Ramah Saat Istirahat',
    difficulty: 'Sedang',
    imageUrl: imgBerbagiBekal,
    imageAlt: 'Ilustrasi tiga siswa SD duduk di bangku taman sekolah berbagi bekal makanan dengan gembira',
    text: 'Perhatikan gambar anak-anak yang sedang beristirahat di taman sekolah! Pilihlah DUA sikap baik yang sesuai dengan gambar tersebut!',
    options: [
      { id: 'A', text: 'Duduk bersama teman baru dengan rukun saat jam istirahat' },
      { id: 'B', text: 'Mau berbagi bekal makanan dengan teman dengan senang hati' },
      { id: 'C', text: 'Menghabiskan makanan teman tanpa meminta izin terlebih dahulu' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Gambar menunjukkan tiga sahabat duduk bersama dengan rukun (A) dan saling berbagi buah/bekal makanan dengan gembira (B). Mengambil makanan tanpa izin (C) adalah sikap tidak terpuji.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Manfaat Memiliki Banyak Teman Baru',
    difficulty: 'Sukar',
    text: 'Memiliki banyak teman baru di kelas 1 sangat menyenangkan. Pilihlah DUA manfaat yang kita rasakan jika rukun dengan banyak teman!',
    options: [
      { id: 'A', text: 'Hati merasa gembira dan semangat pergi ke sekolah' },
      { id: 'B', text: 'Memiliki teman untuk bermain dan belajar bersama' },
      { id: 'C', text: 'Menjadi sering bertengkar dan berebut alat tulis' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Hidup rukun dengan banyak teman membuat hati senang dan bersemangat ke sekolah (A), serta memiliki teman bermain dan belajar bersama (B).',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL, MASING-MASING 3 PERNYATAAN B/S) - ID 22-30
  // =========================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Sikap Saat Pertama Kali Berkenalan',
    difficulty: 'Mudah',
    text: 'Tentukan apakah setiap pernyataan berikut BENAR atau SALAH tentang cara berkenalan dengan teman baru!',
    statements: [
      {
        id: 's1',
        text: 'Saat berkenalan, kita boleh menyebutkan nama panggilan agar mudah diingat.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kita harus memasang wajah marah ketika teman baru mengajak berkenalan.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Berjabat tangan atau melambaikan tangan dengan ramah adalah sikap yang baik.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, menyebutkan nama panggilan membantu teman mengingat kita.\n2. Salah, wajah harus ramah dan tersenyum.\n3. Benar, salam ramah menunjukkan persahabatan.',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Menghargai Perbedaan Fisik & Asal Teman',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH untuk setiap pernyataan tentang perbedaan di antara teman baru berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Warna kulit dan bentuk rambut setiap teman bisa berbeda-beda.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kita hanya boleh berteman dengan anak yang sama warna kulitnya saja.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Meskipun berbeda asal daerah, semua teman di kelas adalah saudara kita.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, Tuhan menciptakan manusia beragam.\n2. Salah, kita berteman dengan siapa saja tanpa membeda-bedakan.\n3. Benar, persatuan di kelas dijaga dengan saling menyayangi.',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Aturan Bermain Bersama Teman Baru',
    difficulty: 'Mudah',
    text: 'Tentukan BENAR atau SALAH mengenai aturan saat bermain bersama teman baru di halaman sekolah!',
    statements: [
      {
        id: 's1',
        text: 'Saat bermain bersama, kita harus bergantian dan tidak berebut mainan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika kalah dalam permainan, kita boleh memukul teman.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Setelah selesai bermain, mainan dirapikan kembali bersama-sama.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, bergantian menjaga permainan tetap adil.\n2. Salah, memukul teman melanggar aturan dan menyakiti orang lain.\n3. Benar, merapikan mainan melatih tanggung jawab dan kerja sama.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Menghargai Kegemaran Teman Baru',
    difficulty: 'Sedang',
    imageUrl: imgPerbedaanHobi,
    imageAlt: 'Ilustrasi tiga siswa SD duduk bersama dengan hobi berbeda: menggambar, membaca buku, dan memegang bola',
    text: 'Amati gambar tiga teman baru yang sedang berkumpul di meja kelas! Tentukan BENAR atau SALAH setiap pernyataan berikut sesuai gambar!',
    statements: [
      {
        id: 's1',
        text: 'Ketiga siswa pada gambar memiliki kegemaran yang sama persis yaitu bermain bola.',
        correctAnswer: false,
      },
      {
        id: 's2',
        text: 'Ada siswa yang gemar menggambar, membaca buku cerita, dan bermain bola.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Walaupun kegemaran mereka berbeda, mereka tetap duduk bersama dengan rukun dan ceria.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Salah, kegemaran mereka berbeda-beda.\n2. Benar, tampak satu anak menggambar, satu membaca buku, dan satu memegang bola.\n3. Benar, mereka tetap tersenyum rukun menghargai hobi masing-masing.',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Menggunakan Kata Santun kepada Teman',
    difficulty: 'Mudah',
    text: 'Tentukan BENAR atau SALAH tentang kebiasaan berbicara sopan dengan teman baru di kelas!',
    statements: [
      {
        id: 's1',
        text: 'Mengucapkan "terima kasih" dilakukan setelah diberi bantuan oleh teman.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika tidak sengaja menjatuhkan buku teman, kita tidak perlu meminta maaf.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kata "tolong" diucapkan ketika kita memerlukan bantuan dari teman.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, ucapkan terima kasih saat ditolong.\n2. Salah, kita wajib meminta maaf jika berbuat salah.\n3. Benar, ucapkan tolong dengan ramah saat meminta bantuan.',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Sikap Tolong-Menolong di Sekolah',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH untuk setiap pernyataan tentang sikap tolong-menolong dengan teman baru!',
    statements: [
      {
        id: 's1',
        text: 'Meminjamkan pensil kepada teman yang pensilnya patah adalah perbuatan baik.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menolong teman baru hanya boleh dilakukan jika diberi imbalan uang.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Membantu teman yang kesulitan mencari ruang kelas baru menunjukkan rasa peduli.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, meminjamkan alat tulis membantu teman belajar.\n2. Salah, menolong harus dilakukan dengan ikhlas tanpa mengharap imbalan.\n3. Benar, membantu teman baru mengenali lingkungan sekolah sangat terpuji.',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Kerja Sama dan Belajar Bersama',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH pernyataan berikut tentang belajar bersama teman baru di kelas!',
    statements: [
      {
        id: 's1',
        text: 'Saat teman baru berbicara menjawab pertanyaan guru, kita sebaiknya mendengarkan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika ada teman baru belum bisa membaca lancar, kita boleh menertawakannya.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Belajar kelompok dengan teman baru dapat melatih kerja sama dan kekompakan.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, mendengarkan teman menunjukkan rasa hormat.\n2. Salah, kita seharusnya menyemangati dan membantu teman yang masih belajar.\n3. Benar, kerja kelompok memupuk kekompakan.',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Jujur dan Sportif Saat Bermain',
    difficulty: 'Sukar',
    text: 'Tentukan BENAR atau SALAH sikap jujur dan adil saat bermain dengan teman baru berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Bermain sesuai aturan tanpa berbuat curang akan disukai banyak teman.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Berbohong kepada teman baru agar dianggap paling hebat adalah sikap terpuji.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Mengakui kesalahan dengan jujur saat bermain menunjukkan anak yang pemberani.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, kejujuran dan ketaatan pada aturan membuat teman percaya.\n2. Salah, berbohong adalah sikap tidak jujur yang merusak pertemanan.\n3. Benar, anak Pancasila berani berkata jujur.',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Nilai Pancasila dalam Berteman',
    difficulty: 'Sukar',
    text: 'Tentukan BENAR atau SALAH penerapan nilai-nilai Pancasila dalam berteman di kelas 1 berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Menghormati teman baru yang berbeda agama adalah contoh sila pertama Pancasila.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menyayangi dan menolong teman yang kesusahan sesuai dengan sila kedua Pancasila.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Memilih-milih teman hanya yang kaya saja sesuai dengan sila ketiga Pancasila.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, toleransi beragama sesuai Sila ke-1.\n2. Benar, kemanusiaan dan saling menolong sesuai Sila ke-2.\n3. Salah, Sila ke-3 mengajarkan persatuan dengan berteman tanpa membeda-bedakan.',
  },
];
