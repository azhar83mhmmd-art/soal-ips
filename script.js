// script.js - LOGIKA KUIS IPS (VERSI FINAL + 40 SOAL BARU)

// --- KONFIGURASI ---
const QUIZ_LENGTH = 40; 
const PG_SCORE = 10;
const BS_SCORE = 10;
const ISIAN_SCORE = 10;
// --- FEEDBACK CONFIG (FITUR DIKEMBALIKAN) ---
const WHATSAPP_NUMBER = "6282357961890"; // Ganti dengan nomor WhatsApp Anda

// --- GLOBAL VARS & SETUP ---
let currentQuestionIndex = 0;
let score = 0;
let currentUsername = "";
let quizData = [];
let correctCount = 0;
let incorrectCount = 0;
let isDarkMode = false;
let finalTime = 0; 

// --- TIMER VARS ---
let timerInterval;
let startTime;


// --- DATA SOAL IPS (40 SOAL BARU DARI PENGGUNA) ---
const FIXED_QUIZ_DATA = [
    // =================================== PILIHAN GANDA (1-30) ===================================
    { type: "pg", question: "Indonesia berada di antara dua benua, yakni Benua Asia dan Benua Australia, serta di antara dua samudra, yaitu Samudra Hindia dan Samudra Pasifik. Ini menunjukkan contoh letak ....", options: ["Astronomis", "Geologis", "Geografis", "Sosiologis"], correct: "Geografis", info: "Letak Geografis adalah posisi suatu wilayah dilihat dari kenyataannya di permukaan bumi, berdekatan dengan benua atau samudra." },
    { type: "pg", question: "Indonesia dapat mengembangkan sektor ekonomi di bidang maritim, baik perikanan, pariwisata, transportasi, maupun lainnya. Selain itu, Indonesia menjadi jalur transportasi antarnegara. Ini menunjukkan keuntungan dari letak ....", options: ["Astronomis", "Geologis", "Geografis", "Kultural"], correct: "Geografis", info: "Posisi strategis Indonesia sebagai 'persimpangan jalan dunia' (Cross Position) memberikan keuntungan ekonomi besar di sektor maritim." },
    { type: "pg", question: "Perbedaan zona di Indonesia, yakni WIB, WITA, dan WIT merupakan salah satu pengaruh dari adanya garis ....", options: ["Lintang", "Khatulistiwa", "Bujur", "Trofis"], correct: "Bujur", info: "Garis bujur (longitude) menentukan perbedaan waktu. Setiap 15 derajat bujur, waktu berbeda 1 jam." },
    { type: "pg", question: "Bu Lia seorang pengusaha.Suatu hari ia mengunjungi saudaranya yang ada di Surabaya.Ia melakukan perjalanan dari Manokwari ke Surabaya yang membutuhkan waktu sekitar 10 jam dengan menggunakan pesawat terbang.Pesawat Bu Lia berangkat pukul 11.00 WIT. Dari ulasan tersebut maka Bu LIA akan sampai di Surabaya pukul ....", options: ["09.00 WIB", "21.00 WIT", "19.00 WIB", "23.00 WIB"], correct: "19.00 WIB", info: "Manokwari (WIT) lebih cepat 2 jam dari Surabaya (WIB). Berangkat 11.00 WIT = 09.00 WIB. Tiba: 09.00 WIB + 10 jam perjalanan = 19.00 WIB." },
    { type: "pg", question: "Efek rumah kaca menyebabkan berbagai dampak Negatif ,salah satunya, perubahan Iklim permasalahan tersebut dapat di selesaikan dengan cara…", options: ["Memperbanyak pabrik baru", "Menggunakan bahan bakar ramah lingkungan serta menanam banyak pohon terutama di perkotaan", "Melarang penggunaan semua kendaraan", "Mengganti semua hutan dengan ladang pangan"], correct: "Menggunakan bahan bakar ramah lingkungan serta menanam banyak pohon terutama di perkotaan", info: "Mengurangi emisi (bahan bakar ramah lingkungan) dan menyerap karbon (menanam pohon) adalah solusi utama mengatasi efek rumah kaca dan perubahan iklim." },
    { type: "pg", question: "Contoh pengaruh letak geografis terhadap keragaman budaya di wilayah pegunungan, ....", options: ["Mata pencaharian sebagai nelayan", "Rumah panggung untuk menghindari banjir", "Atap bangunan dibuat rendah untuk menyekap panas di dalam rumah", "Pakaian yang tipis dan terbuka"], correct: "Atap bangunan dibuat rendah untuk menyekap panas di dalam rumah", info: "Rumah adaptif di pegunungan biasanya dirancang untuk menjaga kehangatan di tengah suhu dingin." },
    { type: "pg", question: "Bahan galian yang termasuk golongan A adalah ...", options: ["Emas", "Pasir", "Minyak bumi", "Belerang"], correct: "Minyak bumi", info: "Golongan A (Strategis) adalah bahan tambang penting bagi pertahanan/keamanan negara dan perekonomian negara, seperti minyak bumi dan gas alam." },
    { type: "pg", question: "Usaha konservasi melalui kawasan suaka alam terbagi.menjadi beberapa bagian di antaranya…….", options: ["Taman Nasional dan Taman Laut", "Hutan Produksi dan Hutan Lindung", "Cagar biosfer, cagar alam, dan suaka margasatwa", "Taman Kota dan Kebun Raya"], correct: "Cagar biosfer, cagar alam, dan suaka margasatwa", info: "Suaka alam adalah kawasan perlindungan di mana ekosistem asli dipertahankan. Cagar Alam dan Suaka Margasatwa adalah bagiannya." },
    { type: "pg", question: "Energi yang dihasilkan dari pergerakan air laut karena perbedaan pasang surut disebut…….", options: ["Energi Panas Bumi", "Energi Biomassa", "Energi Pasang Surut", "Energi Angin"], correct: "Energi Pasang Surut", info: "Energi Pasang Surut memanfaatkan arus naik turun air laut akibat gravitasi bulan dan matahari." },
    { type: "pg", question: "Faktor yang menghambat pemanfaatan sumber daya alam di Indonesia adalah ....", options: ["Iklim tropis yang subur", "Jumlah penduduk yang banyak", "Penguasaan teknologi yang masih rendah", "Banyaknya jenis tambang"], correct: "Penguasaan teknologi yang masih rendah", info: "Tanpa teknologi yang memadai, pengolahan SDA sering tidak efisien atau merusak lingkungan." },
    { type: "pg", question: "Usaha konservasi melalui kawasan suaka alam terbagi. menjadi beberapa bagian diantaranya …..", options: ["Taman Wisata Alam, Taman Hutan Raya", "Kebun Binatang dan Akuarium", "Cagar biosfer, cagar alam, dan suaka margasatwa", "Hutan Rakyat dan Hutan Adat"], correct: "Cagar biosfer, cagar alam, dan suaka margasatwa", info: "Suaka alam adalah kawasan perlindungan di mana ekosistem asli dipertahankan. Cagar Alam dan Suaka Margasatwa adalah bagiannya." },
    { type: "pg", question: "Energi yang dihasilkan dari pergerakan air laut karena perbedaan pasang surut disebut Energi….", options: ["Air", "Gelombang", "Pasang surut", "Angin"], correct: "Pasang surut", info: "Energi Pasang Surut memanfaatkan arus naik turun air laut akibat gravitasi bulan dan matahari." },
    { type: "pg", question: "Tingginya jumlah kendaraan bermotor di jalan raya mengakibatkan pencemaran udara upaya yang paling tepat dilakukan untuk mengatasinya adalah…………", options: ["Meningkatkan harga bensin", "Memperbanyak jalan tol", "Mengurangi jumlah kendaraan bermotor", "Membatasi kecepatan kendaraan"], correct: "Mengurangi jumlah kendaraan bermotor", info: "Solusi paling efektif adalah mengurangi sumber polusi, misalnya dengan menggunakan transportasi umum dan membatasi kendaraan pribadi." },
    { type: "pg", question: "Pemerintah berupaya meningkatkan mutu tenaga kerja Indonesia.Berikut ini adalah kebijakankebijakan yang dilakukan untuk meningkatkan mutu tenaga kerja,yaitu…", options: ["Pemberian kredit usaha", "Penurunan UMR", "Peningkatan gizi", "Pelarangan TKI"], correct: "Peningkatan gizi", info: "Peningkatan gizi dan kesehatan berhubungan langsung dengan daya tahan dan fokus kerja, yang merupakan bagian dari peningkatan mutu tenaga kerja." },
    { type: "pg", question: "Sumber daya alam yang dimiliki oleh Indonesia sangat berlimpah,namun hingga saat ini Indonesia,masih menjadi negara berkembang.Hal yang menyebabkan fenomena tersebut adalah………", options: ["Ekspor hasil tambang mentah", "Banyaknya gunung berapi", "Kurangnya tenaga ahli karena tingkat pendidikan yang rendah", "Luasnya wilayah negara"], correct: "Kurangnya tenaga ahli karena tingkat pendidikan yang rendah", info: "Kualitas Sumber Daya Manusia (SDM) yang rendah dan keterbatasan teknologi membuat Indonesia sulit melakukan industrialisasi SDA secara mandiri." },
    { type: "pg", question: "Indonesia diprediksi akan mengalami bonus demografi pada tahun 2020-2030.Kriteria yang berhubungan positif terhadap kondisi tersebut adalah……", options: ["Jumlah anak kecil meningkat", "Penduduk usia non-produktif meningkat", "Penduduk usia produktif meningkat", "Angka kematian tinggi"], correct: "Penduduk usia produktif meningkat", info: "Bonus Demografi adalah masa di mana proporsi penduduk usia produktif (15-64 tahun) lebih besar daripada usia non-produktif." },
    { type: "pg", question: "Tujuan adanya norma-norma dalam kehidupan bermasyarakat adalah…………", options: ["Menciptakan kesenjangan sosial", "Meningkatkan konflik", "Mewujudkan ketertiban dan keteraturan", "Memperkaya individu"], correct: "Mewujudkan ketertiban dan keteraturan", info: "Norma berfungsi sebagai pedoman perilaku agar kehidupan sosial berjalan harmonis dan tertib." },
    { type: "pg", question: "Apabila norma-norma yang berlaku dalam masyarakat tidak dipatuhi oleh warga masyarakat, dampaknya ialah ....", options: ["Masyarakat semakin modern", "Terjadi kekacauan dan anarkisme", "Peningkatan toleransi", "Perubahan gaya hidup"], correct: "Terjadi kekacauan dan anarkisme", info: "Pelanggaran norma akan merusak tatanan sosial yang sudah disepakati, yang berujung pada kekacauan." },
    { type: "pg", question: "Keluarga merupakan salah satu media sosialisasi yang penting karena keluarga…..", options: ["Sumber pendapatan utama", "Perantara pertama pengenalan nilai dan norma terhadap anak", "Tempat berkumpulnya komunitas", "Pengawas kebijakan pemerintah"], correct: "Perantara pertama pengenalan nilai dan norma terhadap anak", info: "Keluarga adalah lembaga sosialisasi primer atau yang pertama dikenal oleh individu (agen sosialisasi primer)." },
    { type: "pg", question: "Selat Malaka terletak di antara Malaysia dan pulau Sumatra.Selat ini memiliki peran penting dalam perdagangan,yakni……", options: ["Menghubungkan Laut Cina Selatan dan Samudra Atlantik", "Jalur migrasi hewan laut", "Pelabuhan penghubung Indonesia India–Tiongkok", "Area penangkapan ikan terbesar"], correct: "Pelabuhan penghubung Indonesia India–Tiongkok", info: "Selat Malaka adalah jalur laut tersibuk di dunia, menghubungkan Eropa/Timur Tengah dengan Asia Timur (termasuk India dan Tiongkok)." },
    { type: "pg", question: "Menurut ahli sejarah, teori masuknya agama Hindu-Buddha di Indonesia lebih mendekati Pada teori Brahmana.Hal ini karena diperkuat dengan kenyataan bahwa…..", options: ["Banyak pedagang India yang berlayar", "Ditemukan banyak candi di pesisir", "Brahmana adalah golongan yang boleh membuka kitab Weda", "Raja-raja Indonesia pergi ke India"], correct: "Brahmana adalah golongan yang boleh membuka kitab Weda", info: "Teori Brahmana menyatakan bahwa kasta pendeta (Brahmana) diundang ke Indonesia untuk meresmikan raja-raja dan hanya mereka yang berhak membaca kitab suci." },
    { type: "pg", question: "Candi Hindu tidak hanya berfungsi sebagai tempat memuliakan raja yang sudah wafat, namun juga tempat……….", options: ["Menyimpan hasil panen", "Pusat pemerintahan", "Tempat untuk beribadah", "Pasar tradisional"], correct: "Tempat untuk beribadah", info: "Selain fungsi memorial, candi adalah pusat keagamaan Hindu-Buddha." },
    { type: "pg", question: "Letak Astronomis Indonesia berada pada 6°LU-11°LS Dan 96°BT 141°BT. Akibat letak tersebut Indonesia memiliki iklim…………", options: ["Subtropis", "Sedang", "Trofis", "Dingin"], correct: "Trofis", info: "Wilayah yang berada di sekitar garis khatulistiwa (0°) cenderung memiliki iklim Tropis." },
    { type: "pg", question: "Indonesia secara geologis memberikan pengaruh bagi kehidupan masyarakat.Salah satu pengaruhnya adalah…………", options: ["Terbentuknya gurun pasir", "Musim dingin yang panjang", "Terbentuknya rangkaian pegunungan vulkanik", "Penduduk hanya tinggal di pantai"], correct: "Terbentuknya rangkaian pegunungan vulkanik", info: "Indonesia terletak pada pertemuan tiga lempeng dunia (Eurasia, Indo-Australia, Pasifik) yang menyebabkan banyak gunung api dan tanah subur." },
    { type: "pg", question: "Cuaca dan Iklim terbentuk karena beberapa factor,seperti………..", options: ["Aktivitas politik", "Jumlah penduduk", "Kelembapan udara", "Teknologi maju"], correct: "Kelembapan udara", info: "Faktor pembentuk cuaca dan iklim meliputi suhu, tekanan, angin, kelembapan, dan curah hujan." },
    { type: "pg", question: "Budaya khas yang berada dikepulauan Indonesia terbentuk karena…", options: ["Globalisasi", "Isolasi geografis wilayah", "Kesamaan bahasa", "Intervensi asing"], correct: "Isolasi geografis wilayah", info: "Banyaknya pulau dan terpisahnya wilayah (isolasi) membuat setiap pulau mengembangkan budayanya sendiri tanpa banyak campur tangan dari luar." },
    { type: "pg", question: "Sumber daya alam yang berasal dari mahluk hidup di sebut sumber daya alam……", options: ["Abiotik", "Nonhayati", "Hayati", "Mineral"], correct: "Hayati", info: "Sumber daya alam Hayati (Biotik) berasal dari makhluk hidup, seperti hewan dan tumbuhan." },
    { type: "pg", question: "Iklim musim menyebabkan pengaruh,yakni………..", options: ["Naiknya permukaan air laut", "Waktu musim tanam pertanian", "Suhu yang selalu dingin", "Gempa bumi"], correct: "Waktu musim tanam pertanian", info: "Iklim musim (Muson) menentukan adanya musim hujan dan kemarau, yang sangat vital bagi penentuan masa tanam." },
    { type: "pg", question: "Dampak perubahan cuaca dan iklim akibat pemanasan global adalah ……", options: ["Peningkatan produksi makanan", "Suhu udara yang stabil", "Es kutub yang mencair", "Penurunan permukaan laut"], correct: "Es kutub yang mencair", info: "Pencairan es kutub menyebabkan naiknya permukaan air laut dan mengancam wilayah pesisir." },
    { type: "pg", question: "LA NINA mempengaruhi iklim di Indonesia yakni……", options: ["Menurunkan intensitas curah hujan", "Meningkatkan suhu rata-rata", "Meningkatkan intensitas curah hujan dan banjir", "Menyebabkan kekeringan parah"], correct: "Meningkatkan intensitas curah hujan dan banjir", info: "Fenomena La Niña membawa massa air hangat ke Pasifik Barat, meningkatkan penguapan dan curah hujan di wilayah Indonesia." },
    
    // =================================== BENAR ATAU SALAH (31-34) ===================================
    { type: "bs", question: "Letak wilayah Indonesia berdampak, pada kondisi iklim di Indonesia. Idonesia memiliki Iklim trofis di sebabkan oleh integritas penyinaran matahari yang stabil selama rata-rata 12 jam perhari sepanjang tahun.", options: ["Benar", "Salah"], correct: "Benar", score_correct: BS_SCORE, info: "Iklim tropis dicirikan oleh suhu tinggi, curah hujan tinggi, dan durasi siang malam yang relatif stabil 12 jam, karena berada di sekitar khatulistiwa." },
    { type: "bs", question: "Hutan mangrove (hutan bakau) adalah tipe yang berada didaerah pasang surut air laut sedangkan pada air surut,hutan mangrove bebas dari genangan air laut.", options: ["Benar", "Salah"], correct: "Benar", score_correct: BS_SCORE, info: "Hutan mangrove hidup di antara batas pasang naik dan pasang surut. Saat pasang, tergenang, saat surut, akarnya terlihat." },
    { type: "bs", question: "Manusia sebagai mahluk sosial tentu membutuhkan orang lain didalam kehidupannya kondisi ini lantas membuat terjadinya sebuah komunikasi dan membentuk interaksi sosial terhadap sesama.", options: ["Benar", "Salah"], correct: "Benar", score_correct: BS_SCORE, info: "Kebutuhan interaksi adalah ciri utama makhluk sosial dan fondasi terbentuknya masyarakat yang memerlukan komunikasi." },
    { type: "bs", question: "Mahluk sosial tentu membutuhkan orang lain didalam kehidupannya kondisi ini lantas membuat tidak sejalan dengan minat maysarakat.", options: ["Benar", "Salah"], correct: "Salah", score_correct: BS_SCORE, info: "Justru sebaliknya, kebutuhan interaksi membuat masyarakat hidup berdampingan dan menyesuaikan minat secara sosial, bukan tidak sejalan." },

    // =================================== ISIAN SINGKAT (35-40) ===================================
    { type: "isian", question: "Indonesia memiliki perairan dan laut yang luas maka Indonesia di sebut Negara……", correct: "MARITIM", score_correct: ISIAN_SCORE, info: "Negara Maritim adalah negara yang sebagian besar wilayahnya berupa perairan dan memanfaatkan laut sebagai jalur penting." },
    { type: "isian", question: "Jenis kegiatan atau wisata yang merupakan aktivitas yang dilakukan dikawasan laut baik itu dipantai maupun dibawah laut aktivitas ini disebut kegiatan wisata……", correct: "BAHARI", score_correct: ISIAN_SCORE, info: "Wisata Bahari mencakup semua kegiatan rekreasi dan pariwisata yang berbasis pada lingkungan laut." },
    { type: "isian", question: "Minyak bumi,batu bara,gas alam,aspal,nikel,timah adalah contoh bahan galian sumber daya alam golongan……", correct: "A", score_correct: ISIAN_SCORE, info: "Golongan A adalah Bahan Galian Strategis (penting untuk negara)." },
    { type: "isian", question: "Kawasan hutan yang dimanfaatkan untuk menghasilkan produk,disebut hutan…", correct: "PRODUKSI", score_correct: ISIAN_SCORE, info: "Hutan Produksi diizinkan untuk dieksploitasi hasilnya, berbeda dengan Hutan Lindung (konservasi air dan tanah)." },
    // CATATAN: Jawaban dikoreksi menjadi NONHAYATI (Abiotik) sesuai deskripsi "benda mati"
    { type: "isian", question: "Sumber daya alam yang terdiri atas benda mati,seperti: tanah ,air,dan barang tambang adalah sumber daya alam………", correct: "NONHAYATI", score_correct: ISIAN_SCORE, info: "Sumber daya alam Nonhayati (Abiotik) berasal dari benda tidak hidup, kebalikan dari Hayati (Biotik)." }, 
    { type: "isian", question: "Kondisi atau keadaan rata-rata cuaca pada suatu daerah yang luas disebut ………", correct: "IKLIM", score_correct: ISIAN_SCORE, info: "Iklim adalah kondisi rata-rata jangka panjang, sedangkan Cuaca adalah kondisi atmosfer dalam waktu singkat dan wilayah sempit." }
];


// --- DOM & UTILITY ---
const getEl = (id) => document.getElementById(id);
const screens = document.querySelectorAll('.screen');

function showScreen(id) {
    screens.forEach(s => s.classList.remove('active'));
    const targetScreen = getEl(id);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function normalizeAnswer(str) {
    if (!str) return "";
    // Menghilangkan spasi dan karakter non-alfanumerik kecuali huruf dan angka
    return str.toString().toUpperCase().replace(/[^A-Z0-9]/g, ''); 
}

// --- TIMER LOGIC ---
function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    startTime = Date.now();
    if (timerInterval) clearInterval(timerInterval); 
    
    timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const timerDisplay = getEl('quiz-timer');
        if (timerDisplay) {
            timerDisplay.innerText = formatTime(elapsed);
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    finalTime = Math.floor((Date.now() - startTime) / 1000); // Simpan waktu ke variabel global
    localStorage.setItem('KUIS_LAST_TIME', finalTime);
    return finalTime;
}


// --- 1. INISIASI & DARK MODE ---
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    const savedUser = localStorage.getItem('KUIS_USER_NAME'); 
    const savedMode = localStorage.getItem('KUIS_DARK_MODE');
    
    // Atur Dark Mode
    if (savedMode === 'true') {
        isDarkMode = true;
        document.body.classList.add('dark-mode');
        const toggle = getEl('dark-mode-toggle');
        if (toggle) toggle.checked = true;
    }
    
    // Check user session
    if (savedUser) {
        currentUsername = savedUser;
        if (getEl('display-username')) getEl('display-username').innerText = currentUsername;
        if (getEl('welcome-name')) getEl('welcome-name').innerText = currentUsername;
        showScreen('start-menu');
    } else {
        showScreen('name-screen');
        // script.js (Lanjutan Kode)

    // Check user session (Lanjutan dari bagian 1. INISIASI & DARK MODE)
    // ... code dipotong disini:
    // } else {
    //     showScreen('name-screen' 

    // Lanjutan dari initApp()
    }
    
    setupEventListeners();
}


function setupEventListeners() {
    // Tombol 'Lanjut' (Input Nama)
    const nameInput = getEl('name-input');
    const submitBtn = getEl('submit-name');

    if (nameInput) {
        nameInput.addEventListener('input', (e) => {
            if (submitBtn) {
                submitBtn.disabled = e.target.value.trim() === "";
            }
        });
    }

    if (submitBtn) {
        submitBtn.onclick = handleSubmitName;
    }

    // Menu Utama
    const btnLatihan = getEl('btn-latihan');
    if (btnLatihan) btnLatihan.onclick = () => getEl('disclaimer-modal').classList.remove('hidden');
    
    const btnCloseDisclaimer = getEl('btn-close-disclaimer');
    if (btnCloseDisclaimer) btnCloseDisclaimer.onclick = closeDisclaimer;

    const btnLogout = getEl('btn-logout');
    if (btnLogout) btnLogout.onclick = userLogout;
    
    const settingsIcon = getEl('settings-icon');
    if (settingsIcon) settingsIcon.onclick = () => getEl('settings-modal').classList.remove('hidden');

    // Dark Mode Toggle
    const darkModeToggle = getEl('dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', (e) => {
            isDarkMode = e.target.checked;
            document.body.classList.toggle('dark-mode', isDarkMode);
            localStorage.setItem('KUIS_DARK_MODE', isDarkMode);
        });
    }
    
    // Tombol Tutup Modal Settings
    const btnCloseSettings = getEl('btn-close-settings');
    if (btnCloseSettings) btnCloseSettings.onclick = () => getEl('settings-modal').classList.add('hidden');
    
    // Tombol Kembali ke Menu Utama dari Game Over Screen
    const btnBackToMenu = getEl('btn-back-to-menu');
    if (btnBackToMenu) btnBackToMenu.onclick = () => showScreen('start-menu');


    // Feedback & Copy Buttons
    const btnFeedback = getEl('btn-feedback');
    if (btnFeedback) btnFeedback.onclick = () => openWhatsapp("Saya ingin memberikan masukan/saran mengenai Kuis IPS.");

    const btnBugReport = getEl('btn-bug-report');
    if (btnBugReport) btnBugReport.onclick = () => openWhatsapp("Saya menemukan bug/kesalahan pada soal atau fitur di Kuis IPS.");

    const btnCopyResult = getEl('btn-copy-result');
    if (btnCopyResult) btnCopyResult.onclick = copyResults;

    const btnFeedbackFinal = getEl('btn-feedback-final');
    if (btnFeedbackFinal) btnFeedbackFinal.onclick = () => openWhatsapp(`Halo, saya ${currentUsername} baru saja menyelesaikan kuis dengan skor ${score} dalam waktu ${formatTime(finalTime)}. Saya ingin memberikan feedback.`);
    
    // Close Info Modal
    const btnCloseInfo = getEl('btn-close-info');
    if (btnCloseInfo) btnCloseInfo.onclick = () => getEl('info-modal').classList.add('hidden');
}

function handleSubmitName() {
    const name = getEl('name-input').value.trim();
    if (name) {
        currentUsername = name;
        localStorage.setItem('KUIS_USER_NAME', name);
        if (getEl('display-username')) getEl('display-username').innerText = currentUsername;
        if (getEl('welcome-name')) getEl('welcome-name').innerText = currentUsername;
        showScreen('start-menu'); // Pindah ke menu utama
    }
}

function closeDisclaimer() {
    const disclaimer = getEl('disclaimer-modal');
    if (disclaimer) disclaimer.classList.add('hidden');
    startQuiz(); 
}

// --- 2. LOGIKA KUIS ---
function startQuiz() {
    // Mengambil data soal, mengacak, dan membatasi sesuai QUIZ_LENGTH
    quizData = shuffleArray([...FIXED_QUIZ_DATA]).slice(0, QUIZ_LENGTH);
    quizData.forEach(q => {
        // Mengacak opsi hanya untuk PG dan BS
        if (q.type === 'pg' || q.type === 'bs') {
            q.options = shuffleArray(q.options);
        }
    });

    // Reset stats
    currentQuestionIndex = 0;
    score = 0;
    correctCount = 0;
    incorrectCount = 0;
    finalTime = 0;
    
    if (getEl('current-score')) getEl('current-score').innerText = score;
    
    startTimer(); 
    
    showScreen('quiz-area');
    renderQuestion();
}

function renderQuestion() {
    const q = quizData[currentQuestionIndex];
    if (getEl('q-number')) getEl('q-number').innerText = `Soal ${currentQuestionIndex + 1}/${quizData.length} (${q.type.toUpperCase()})`;
    
    let questionText = q.question;
    
    // Tambahkan ikon Tooltip (Fitur Penjelasan)
    if (q.info) {
        // Menambahkan ikon info yang memanggil fungsi showInfo dengan index soal saat ini
        questionText += `<i class="fas fa-info-circle tooltip-icon" onclick="window.showInfo('${currentQuestionIndex}')"></i>`;
    }
    
    if (getEl('q-text')) getEl('q-text').innerHTML = questionText;
    
    const area = getEl('answer-area');
    if (!area) return;
    
    area.innerHTML = '';
    
    if (q.type === 'pg' || q.type === 'bs') {
        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'opt-btn';
            btn.innerHTML = opt;
            // Menambahkan event listener untuk memeriksa jawaban
            btn.onclick = () => checkAnswer(opt, q.correct, q.type);
            area.appendChild(btn);
        });
    } else if (q.type === 'isian') {
        const input = document.createElement('input');
        input.type = 'text';
        input.id = 'fill-in-input';
        input.placeholder = 'Tuliskan jawaban Anda di sini...';
        area.appendChild(input);

        const submitBtn = document.createElement('button');
        submitBtn.className = 'main-btn';
        submitBtn.innerHTML = 'Jawab';
        submitBtn.onclick = () => {
            const answer = getEl('fill-in-input') ? getEl('fill-in-input').value.trim() : "";
            checkAnswer(answer, q.correct, q.type);
        };
        area.appendChild(submitBtn);
    }
}

function checkAnswer(selected, correct, type) {
    let isCorrect = false;
    let scoreValue = 0;
    
    // Nonaktifkan semua tombol setelah menjawab
    const btns = document.querySelectorAll('.opt-btn, .main-btn');
    btns.forEach(b => b.disabled = true);

    if (type === 'pg' || type === 'bs') {
        isCorrect = selected === correct;
        scoreValue = isCorrect ? (type === 'pg' ? PG_SCORE : BS_SCORE) : 0;
        
        // Visual feedback untuk tombol PG/BS
        document.querySelectorAll('.opt-btn').forEach(b => {
            if (b.innerHTML === correct) {
                b.style.backgroundColor = 'var(--success-color)';
                b.style.color = 'white';
            } else if (b.innerHTML === selected) {
                b.style.backgroundColor = 'var(--error-color)';
                b.style.color = 'white';
            }
        });
        
    } else if (type === 'isian') {
        // Menggunakan normalisasi untuk membandingkan isian
        isCorrect = normalizeAnswer(selected) === normalizeAnswer(correct);
        scoreValue = isCorrect ? ISIAN_SCORE : 0;
    }

    // Update skor & stats
    if (isCorrect) {
        score += scoreValue; 
        correctCount++;
    } else {
        incorrectCount++;
    }
    if (getEl('current-score')) getEl('current-score').innerText = score;
    
    // Tampilkan Visual Feedback Cek/Silang
    const visualFeedback = getEl('visual-feedback');
    const feedbackIcon = getEl('feedback-icon');
    
    if (visualFeedback && feedbackIcon) {
        visualFeedback.className = `visual-feedback show ${isCorrect ? 'correct' : 'incorrect'}`;
        feedbackIcon.className = isCorrect ? 'fas fa-check' : 'fas fa-times';
    }

    // Lanjut ke soal berikutnya setelah jeda
    setTimeout(() => {
        if (visualFeedback) visualFeedback.className = 'visual-feedback hidden';
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            renderQuestion();
        } else {
            stopTimer();
            endGame();
        }
    }, 1500); 
}

function endGame() {
    showScreen('game-over');
    
    const formattedTime = formatTime(finalTime);
    
    // Tampilkan Skor, Waktu, dan Statistik
    if (getEl('final-score')) getEl('final-score').innerText = score;
    if (getEl('stat-correct')) getEl('stat-correct').innerText = correctCount;
    if (getEl('stat-incorrect')) getEl('stat-incorrect').innerText = incorrectCount;
    if (getEl('stat-total')) getEl('stat-total').innerText = QUIZ_LENGTH;
    if (getEl('time-taken-display')) getEl('time-taken-display').innerText = formattedTime;
    
    const maxScore = QUIZ_LENGTH * PG_SCORE;
    const percent = (score / maxScore) * 100;
    let msg = "";

    if (percent <= 50) msg = "Ayo tingkatkan belajarmu! Masih banyak materi yang perlu dipahami. 🤓";
    else if (percent <= 70) msg = "Hasil cukup baik, tingkatkan lagi fokus dan ketelitianmu. 👍";
    else if (percent <= 90) msg = "Hebat! Penguasaan materi sudah sangat bagus. ✨";
    else msg = "Sempurna! Kamu menguasai semua materi! 👑";

    if (getEl('result-message-final')) getEl('result-message-final').innerHTML = msg;
    
    renderPerformanceVisualization(correctCount, incorrectCount);
}


// --- PERFORMANCE VISUALIZATION ---
function renderPerformanceVisualization(correct, incorrect) {
    const total = correct + incorrect;
    const correctPercent = total > 0 ? (correct / total) * 100 : 0;
    const incorrectPercent = total > 0 ? (incorrect / total) * 100 : 0;
    
    const chartContainer = getEl('performance-chart');
    if (!chartContainer) return;
    
    // Menggunakan CSS untuk visualisasi bar chart sederhana
    chartContainer.innerHTML = `
        <div class="chart-label correct-label">Benar (${correct})</div>
        <div class="chart-label incorrect-label">Salah (${incorrect})</div>
        <div class="bar-chart-wrapper">
            <div class="bar correct-bar" style="width: ${correctPercent.toFixed(0)}%;" title="${correctPercent.toFixed(1)}% Benar"></div>
            <div class="bar incorrect-bar" style="width: ${incorrectPercent.toFixed(0)}%;" title="${incorrectPercent.toFixed(1)}% Salah"></div>
        </div>
        <div class="percentage-display">
            <span class="correct-percent-val">${correctPercent.toFixed(1)}%</span>
            <span class="incorrect-percent-val">${incorrectPercent.toFixed(1)}%</span>
        </div>
    `;
}

// --- FITUR TAMBAHAN (FEEDBACK & COPY RESULT) ---
function openWhatsapp(message) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function copyResults() {
    const timeDisplay = formatTime(finalTime);
    const correct = correctCount;
    const incorrect = incorrectCount;
    const totalScore = score;
    const maxScore = QUIZ_LENGTH * PG_SCORE;
    const percent = ((totalScore / maxScore) * 100).toFixed(1);
    
    const textToCopy = `
*✅ Hasil Kuis IPS ${currentUsername}*
============================
📝 Total Soal: ${QUIZ_LENGTH}
⏱️ Waktu Pengerjaan: ${timeDisplay}
============================
💯 Skor Akhir: ${totalScore} (Poin Maksimal: ${maxScore})
📊 Persentase: ${percent}%
✅ Jawaban Benar: ${correct}
❌ Jawaban Salah: ${incorrect}

*Ayo terus belajar dan tingkatkan terus prestasimu!*
    `.trim();

    // Menggunakan API Clipboard
    navigator.clipboard.writeText(textToCopy).then(() => {
        alert("Hasil kuis berhasil disalin ke clipboard!");
        const btn = getEl('btn-copy-result');
        if (btn) {
            btn.innerHTML = '✅ Berhasil Disalin!';
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-copy"></i> Salin Hasil';
            }, 2000);
        }
    }).catch(err => {
        console.error('Gagal menyalin: ', err);
        alert('Gagal menyalin hasil kuis.');
    });
}


// --- 3. FITUR PENAMBAH PENGETAHUAN (TOOLTIP) & LOGOUT ---
window.showInfo = function(index) {
    const q = quizData[index];
    if (getEl('info-modal-header')) getEl('info-modal-header').innerHTML = `💡 ${q.type.toUpperCase()} - Soal ${parseInt(index) + 1}`;
    if (getEl('info-modal-body')) {
        getEl('info-modal-body').innerHTML = `
            <h4>${q.question}</h4>
            <p><b>Jawaban Benar:</b> ${q.correct}</p>
            <p><b>Penjelasan:</b> ${q.info}</p>
        `;
    }
    const infoModal = getEl('info-modal');
    if (infoModal) infoModal.classList.remove('hidden');
}

window.userLogout = function() {
    if(confirm("Yakin ingin keluar dari sesi ini?")) {
        localStorage.removeItem('KUIS_USER_NAME');
        location.reload();
    }
}