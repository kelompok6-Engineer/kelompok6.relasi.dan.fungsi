const modul = [
 ['Relasi','Kenali hubungan antara anggota dua himpunan.','#e0ebf3'],
 ['Representasi Relasi','Baca satu relasi dalam tiga bentuk penyajian.','#f2e4d7'],
 ['Fungsi','Telusuri domain, kodomain, dan daerah hasil.','#ddece6'],
 ['Jenis-Jenis Fungsi','Bedakan pemetaan injektif, surjektif, dan bijektif.','#e9e4f3']
];
const contoh = [
 ['Relasi dengan aturan y = 2x','A = {1, 2, 3} dan B = {2, 4, 6}. Tentukan pasangan berurutan dari A ke B yang memenuhi y = 2x.',['Untuk x = 1, diperoleh y = 2(1) = 2. Pasangannya (1, 2).','Untuk x = 2, diperoleh y = 2(2) = 4. Pasangannya (2, 4).','Untuk x = 3, diperoleh y = 2(3) = 6. Pasangannya (3, 6).'],'R = {(1, 2), (2, 4), (3, 6)}.'],
 ['Relasi “kurang dari”','A = {1, 2, 3} dan B = {2, 3, 4}. Tentukan semua pasangan (x, y) yang memenuhi x < y.',['Angka 1 lebih kecil dari 2, 3, dan 4. Catat (1, 2), (1, 3), dan (1, 4).','Angka 2 lebih kecil dari 3 dan 4. Tambahkan (2, 3) dan (2, 4).','Untuk 3, hanya 4 yang lebih besar. Tambahkan (3, 4).'],'R = {(1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)}.'],
 ['Menghitung nilai fungsi','Diketahui f(x) = 2x + 3. Tentukan f(4).',['Ganti x dengan 4 sehingga f(4) = 2(4) + 3.','Kerjakan perkalian lebih dahulu. Hasilnya 8.','Tambahkan 3 pada 8.'],'f(4) = 11.'],
 ['Memeriksa suatu pemetaan','A = {1, 2, 3} dan B = {a, b, c}. Diberikan 1 → a, 2 → b, dan 3 → c. Apakah pemetaan ini merupakan fungsi?',['Periksa semua anggota A. Angka 1, 2, dan 3 masing-masing mempunyai pasangan.','Hitung panah yang keluar dari tiap anggota A. Semuanya memiliki tepat satu panah.'],'Ya, pemetaan ini merupakan fungsi dari A ke B.']
];
// Setiap soal memuat pertanyaan, pilihan, indeks kunci (mulai dari nol), dan alasan.
const kuis = [
 ['Apa yang dimaksud dengan relasi dari A ke B?',['Jumlah anggota A dan B','Himpunan bagian dari A × B','Irisan A dan B','Semua anggota B'],1,'Relasi memilih pasangan berurutan dari hasil kali Kartesius A × B.'],
 ['Jika A = {1, 2} dan B = {a, b, c}, berapa banyak anggota A × B?',['2','3','5','6'],3,'Setiap satu dari dua anggota A dapat dipasangkan dengan tiga anggota B, sehingga ada 2 × 3 = 6 pasangan.'],
 ['Jika (2, 4) ∈ R, apa arti angka 2 dalam pasangan itu?',['Anggota pertama, dari himpunan asal','Anggota kedua, dari himpunan kawan','Banyaknya pasangan','Nilai terbesar pada R'],0,'Urutan penting. Pada (x, y), komponen pertama berasal dari himpunan asal.'],
 ['Manakah pasangan yang memenuhi y = 2x?',['(1, 3)','(3, 5)','(3, 6)','(2, 5)'],2,'Untuk x = 3, nilai y adalah 2 × 3 = 6.'],
 ['Pada diagram Kartesius, di mana titik (2, 4) berada?',['x = 4, y = 2','x = 2, y = 4','x = 2, y = 2','x = 4, y = 4'],1,'Koordinat pertama dibaca pada sumbu mendatar dan koordinat kedua pada sumbu tegak.'],
 ['Untuk A = {1, 2, 3} dan B = {2, 3, 4}, berapa pasangan yang memenuhi x < y?',['3','4','9','6'],3,'Untuk x = 1 ada tiga pasangan, untuk x = 2 ada dua, dan untuk x = 3 ada satu. Totalnya enam.'],
 ['Apa syarat fungsi dari A ke B?',['Setiap anggota B mendapat dua panah','A harus sama dengan B','Setiap anggota A mempunyai tepat satu pasangan di B','Semua anggota B harus terpakai'],2,'Periksa setiap anggota domain. Masing-masing harus memiliki tepat satu hasil.'],
 ['Dalam notasi f : A → B, himpunan A disebut apa?',['Domain','Kodomain','Range','Pasangan berurutan'],0,'A adalah domain atau daerah asal fungsi.'],
 ['Jika B = {a, b, c} dan panah hanya berakhir di a dan c, apa range fungsi?',['{a, b, c}','{b}','{a, c}','{a, b}'],2,'Range berisi semua hasil yang benar-benar tercapai, yaitu a dan c.'],
 ['Berapa f(4) untuk f(x) = 2x + 3?',['8','11','14','20'],1,'Substitusi memberi f(4) = 2 × 4 + 3 = 11.'],
 ['Jika f(x) = 2x + 3, berapa f(−2)?',['−7','7','1','−1'],3,'f(−2) = 2 × (−2) + 3 = −4 + 3 = −1.'],
 ['Untuk A = {1, 2} dan B = {a, b}, relasi mana yang merupakan fungsi?',['{(1,a), (1,b)}','{(2,b)}','{(1,a), (2,a)}','{(1,a), (1,b), (2,b)}'],2,'Angka 1 dan 2 sama-sama mempunyai tepat satu hasil. Keduanya boleh menuju a.'],
 ['Apa ciri fungsi injektif?',['Masukan berbeda menghasilkan keluaran berbeda','Semua keluaran selalu sama','Setiap anggota kodomain harus tercapai','Domain harus berisi angka'],0,'Pada fungsi injektif, dua anggota domain yang berbeda tidak berbagi hasil.'],
 ['Pemetaan 1 → a, 2 → a, 3 → b memiliki kodomain {a, b}. Apa sifatnya?',['Injektif saja','Bijektif','Bukan fungsi','Surjektif tetapi tidak injektif'],3,'Kedua anggota kodomain tercapai, tetapi 1 dan 2 memiliki hasil yang sama.'],
 ['Kapan fungsi disebut bijektif?',['Saat semua hasil sama','Saat injektif sekaligus surjektif','Saat kodomain lebih besar dari domain','Saat ada masukan tanpa pasangan'],1,'Pada fungsi bijektif, setiap anggota kodomain mendapat tepat satu pasangan dari domain.']
];
