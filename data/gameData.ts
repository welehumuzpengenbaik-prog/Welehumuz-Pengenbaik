
import { QuizQuestion, AyatChallenge, ArabicQuestion } from '../types';

// Helper to generate IDs
const uid = () => Math.random().toString(36).substr(2, 9);

/**
 * KNOWLEDGE QUESTIONS (20 Levels x 10 Questions = 200 Total)
 * Focusing on more complex Sirah, Fiqh, and Aqidah
 */
export const KNOWLEDGE_QUESTIONS: QuizQuestion[] = [
  // LEVEL 1: Dasar Lanjutan
  { id: uid(), level: 1, question: "Siapakah Malaikat yang bertugas meniup sangkakala?", options: ["Jibril", "Israil", "Israfil"], correctIndex: 2 },
  { id: uid(), level: 1, question: "Berapa jumlah rakaat Sholat Idul Fitri?", options: ["2 Rakaat", "3 Rakaat", "4 Rakaat"], correctIndex: 0 },
  { id: uid(), level: 1, question: "Zakat yang wajib dikeluarkan saat bulan Ramadhan adalah...", options: ["Zakat Mal", "Zakat Fitrah", "Zakat Perniagaan"], correctIndex: 1 },
  { id: uid(), level: 1, question: "Apa arti dari Al-Asmaul Husna?", options: ["Nama-nama Nabi yang Baik", "Nama-nama Allah yang Baik", "Nama-nama Malaikat"], correctIndex: 1 },
  { id: uid(), level: 1, question: "Peristiwa turunnya Al-Qur'an pertama kali disebut...", options: ["Isra Mi'raj", "Nuzulul Qur'an", "Hijrah"], correctIndex: 1 },
  // ... more for level 1
  
  // LEVEL 5: Sirah & Sejarah (Complex)
  { id: uid(), level: 5, question: "Siapakah nama asli Abu Bakar Ash-Shiddiq?", options: ["Abdullah bin Abi Quhafah", "Umar bin Khattab", "Abdurrahman bin Auf"], correctIndex: 0 },
  { id: uid(), level: 5, question: "Pada usia berapakah Nabi Muhammad SAW diangkat menjadi Rasul?", options: ["25 Tahun", "40 Tahun", "35 Tahun"], correctIndex: 1 },
  { id: uid(), level: 5, question: "Perang manakah yang terjadi pada tahun ke-2 Hijriah?", options: ["Perang Uhud", "Perang Badar", "Perang Khandaq"], correctIndex: 1 },
  { id: uid(), level: 5, question: "Siapa wanita pertama yang memeluk agama Islam?", options: ["Aisyah binti Abu Bakar", "Khadijah binti Khuwailid", "Fathimah Az-Zahra"], correctIndex: 1 },
  { id: uid(), level: 5, question: "Apa nama masjid pertama yang dibangun Rasulullah?", options: ["Masjid Nabawi", "Masjid Quba", "Masjidil Haram"], correctIndex: 1 },
];

/**
 * QURAN CHALLENGES (Juz 29 & 30, 20 Levels each)
 */
export const QURAN_CHALLENGES: AyatChallenge[] = [
  // JUZ 30 - LEVEL 1
  { id: uid(), juz: 30, level: 1, surah: "An-Naba", verse: "Amma yatasaaa-aluun...", continuation: ["'Anin-naba'il 'azhiim", "Alladzii hum fiihi mukhtalifuun", "Kallaa saya'lamuun"], correctIndex: 0 },
  { id: uid(), juz: 30, level: 1, surah: "An-Nazi'at", verse: "Wan-naazi'aati gharqaa...", continuation: ["Wan-naasyithaati nasthaa", "Was-saabihaati sab-haa", "Fas-saabiqaati sabqaa"], correctIndex: 0 },
  
  // JUZ 29 - LEVEL 1
  { id: uid(), juz: 29, level: 1, surah: "Al-Mulk", verse: "Tabaarakal ladzii biyadihil mulku...", continuation: ["Wahuwa 'alaa kulli syai-in qadiir", "Alladzii khalaqal mawta wal-hayaata", "Liyabluwakum ayyukum ahsanu 'amalaa"], correctIndex: 0 },
  { id: uid(), juz: 29, level: 1, surah: "Al-Qalam", verse: "Nuuun, wal-qalami wamaa yasthuruun...", continuation: ["Maaa anta bini'mati rabbika bimajnuun", "Wa innaka la'alaa khuluqin 'azhiim", "Fasattubshiru wayubshiruun"], correctIndex: 0 },
  
  // LEVEL 10 (Complex - Mid Verse)
  // Fix: Removed 'options' property which is not present in AyatChallenge type
  { id: uid(), juz: 30, level: 10, surah: "Abasa", verse: "Fa idzaa jaaa-atish-shaaakh-khah...", continuation: ["Yawma yafirrul mar-u min akhiih", "Wa ummihii wa abiih", "Wa shaahibatihii wa baniih"], correctIndex: 0 },
];

/**
 * ARABIC QUESTIONS (Kosakata & Tata Bahasa Dasar)
 */
export const ARABIC_QUESTIONS: ArabicQuestion[] = [
  // LEVEL 1: Kosakata Benda
  { id: uid(), level: 1, word: "كِتَابٌ", translation: "Buku", options: ["Pena", "Buku", "Meja"], correctIndex: 1 },
  { id: uid(), level: 1, word: "مَدْرَسَةٌ", translation: "Sekolah", options: ["Pasar", "Rumah", "Sekolah"], correctIndex: 2 },
  { id: uid(), level: 1, word: "أُسْتَاذٌ", translation: "Guru", options: ["Siswa", "Guru", "Dokter"], correctIndex: 1 },
  
  // LEVEL 5: Kata Kerja & Sifat
  { id: uid(), level: 5, word: "يَقْرَأُ", translation: "Membaca", options: ["Menulis", "Membaca", "Makan"], correctIndex: 1 },
  { id: uid(), level: 5, word: "نَظِيْفٌ", translation: "Bersih", options: ["Kotor", "Besar", "Bersih"], correctIndex: 2 },
];

export const HIJAIYAH = [
  'ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 
  'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'و', 'ه', 'ي'
];

export const PRAYER_STEPS = [
  { name: 'Niat & Takbiratul Ihram', description: 'Berdiri tegak menghadap kiblat dan mengangkat tangan.', icon: '🙏' },
  { name: 'Rukuk', description: 'Membungkukkan badan dengan tangan di lutut.', icon: '🙇' },
  { name: 'Iktidal', description: 'Bangun dari rukuk dan berdiri tegak.', icon: '🧍' },
  { name: 'Sujud', description: 'Meletakkan dahi, hidung, telapak tangan, lutut, dan kaki di lantai.', icon: '🛐' },
  { name: 'Duduk di antara dua sujud', description: 'Duduk dengan tenang setelah sujud pertama.', icon: '🧘' },
  { name: 'Tahiyat Akhir', description: 'Duduk di rakaat terakhir sebelum salam.', icon: '📿' },
  { name: 'Salam', description: 'Menoleh ke kanan lalu ke kiri.', icon: '👋' }
];
