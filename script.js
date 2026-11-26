
/* =========================================
   ARUS! VISUAL LEARNING JOURNAL
   IPS KELAS IX
   SAS GANJIL 2026/2027
========================================= */

const magazine = document.getElementById("magazine-content");


/* =========================================
   1. KOMPONEN DASAR
========================================= */

function pageHeader(section, category = "ARUS! / IPS IX") {
    return `
        <div class="page-topline">
            <span>${category}</span>
            <strong>${section}</strong>
        </div>
    `;
}

function pageNumber(number, section = "MEMBACA ZAMAN") {
    return `
        <div class="page-number">
            <span>ARUS! • ${section}</span>
            <strong>${String(number).padStart(2, "0")}</strong>
        </div>
    `;
}

function sectionLabel(text) {
    return `<div class="section-label">${text}</div>`;
}

function materialCard(title, content, type = "") {
    return `
        <article class="material-card ${type}">
            <h3>${title}</h3>
            <p>${content}</p>
        </article>
    `;
}

function factBox(title, content) {
    return `
        <aside class="fact-box">
            <h3>${title}</h3>
            <p>${content}</p>
        </aside>
    `;
}

function analysisBox(title, content) {
    return `
        <aside class="analysis-box">
            <h3>${title}</h3>
            <p>${content}</p>
        </aside>
    `;
}

function visualPanel(title, content) {
    return `
        <div class="visual-panel">
            <h3>${title}</h3>
            <p>${content}</p>
        </div>
    `;
}

function editorialQuote(content, source = "") {
    return `
        <blockquote class="editorial-quote">
            “${content}”
            <small>${source}</small>
        </blockquote>
    `;
}

function materialList(items) {
    return `
        <ul class="material-list">
            ${items.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;
}

function materialTable(headers, rows) {
    return `
        <table class="material-table">
            <thead>
                <tr>
                    ${headers.map(item => `<th>${item}</th>`).join("")}
                </tr>
            </thead>
            <tbody>
                ${rows.map(row => `
                    <tr>
                        ${row.map(cell => `<td>${cell}</td>`).join("")}
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

function editorialImage(src, caption, alt = "") {
    return `
        <figure class="editorial-image">
            <img src="${src}" alt="${alt}" loading="lazy">
            <figcaption>${caption}</figcaption>
        </figure>
    `;
}


/* =========================================
   2. HALAMAN 1: SAMPUL
========================================= */

function renderCover() {
    return `
        <section class="magazine-page cover-page">

            <div class="cover-inner">

                <div class="cover-top">
                    <span>VISUAL LEARNING JOURNAL</span>
                    <span>EDITION 09 / 2026</span>
                </div>

                <div class="cover-art">
                    <div class="cover-art-shape"></div>
                    <div class="cover-art-circle"></div>
                    <div class="cover-art-label">
                        SOCIAL • TECHNOLOGY • ECONOMY
                    </div>
                </div>

                <div class="cover-main">

                    <div class="cover-title">
                        ARUS<span>!</span>
                    </div>

                    <h1 class="cover-subtitle">
                        Membaca Zaman,<br>
                        Memahami Perubahan.
                    </h1>

                    <p class="cover-description">
                        Menjelajahi perubahan sosial, modernisasi,
                        globalisasi, perkembangan teknologi,
                        serta kehidupan ekonomi masyarakat.
                    </p>

                </div>

                <div class="cover-bottom">
                    <span>
                        MAJALAH PEMBELAJARAN IPS<br>
                        KELAS IX
                    </span>

                    <span>
                        SAS GANJIL<br>
                        2026 / 2027
                    </span>
                </div>

            </div>

        </section>
    `;
}


/* =========================================
   3. HALAMAN 2: DAFTAR ISI
========================================= */

function renderContents() {

    const contents = [
        ["01", "Masyarakat yang Terus Berubah", "Perubahan sosial dan pengertiannya"],
        ["02", "Mengenali Bentuk Perubahan", "Waktu, cakupan, arah, pengaruh, perencanaan"],
        ["03", "Mengapa Masyarakat Berubah?", "Faktor pendorong dan dampaknya"],
        ["04", "Modernisasi", "Ciri-ciri masyarakat modern"],
        ["05", "Syarat dan Dampak Modernisasi", "Perubahan dalam kehidupan masyarakat"],
        ["06", "Globalisasi", "Dunia yang semakin terhubung"],
        ["07", "Kearifan Lokal", "Menjaga pengetahuan dan tradisi"],
        ["08", "Uang dan Perkembangannya", "Jenis, fungsi, dan penggunaan uang"],
        ["09", "Lembaga Keuangan", "Bank, OJK, dan lembaga bukan bank"],
        ["10", "Masyarakat Jaringan", "Hubungan sosial di era internet"],
        ["11", "Uang Elektronik", "Transaksi dalam kehidupan digital"],
        ["12", "Literasi Finansial", "Mengelola uang secara bijak"]
    ];

    return `
        <section class="magazine-page">

            ${pageHeader("CONTENTS / 02")}

            ${sectionLabel("PETA PERJALANAN")}

            <h1 class="contents-heading">
                Dunia Terus<br>
                Bergerak.
            </h1>

            <p class="page-subtitle">
                Perubahan sosial, teknologi, budaya, dan ekonomi
                saling berkaitan. Mari membaca bagaimana
                kehidupan masyarakat berkembang.
            </p>

            <div class="contents-list">

                ${contents.map(item => `
                    <div class="contents-item">
                        <span class="number">${item[0]}</span>
                        <div>
                            <h3>${item[1]}</h3>
                            <p>${item[2]}</p>
                        </div>
                    </div>
                `).join("")}

            </div>

            ${factBox(
                "CARA MEMBACA ARUS!",
                "Perhatikan konsep utama, amati contoh atau ilustrasinya, lalu pikirkan hubungan materi tersebut dengan kehidupan sehari-hari."
            )}

            ${pageNumber(2, "PETA BELAJAR")}

        </section>
    `;
}


/* =========================================
   4. HALAMAN 3: PERUBAHAN SOSIAL
========================================= */

function renderSocialChange() {

    return `
        <section class="magazine-page">

            ${pageHeader("01 / SOCIAL CHANGE")}

            ${sectionLabel("BAGIAN 01 • PERUBAHAN SOSIAL")}

            <h1 class="page-title">
                Masyarakat<br>
                Selalu <span>Berubah.</span>
            </h1>

            <p class="page-subtitle">
                Cara manusia berkomunikasi, bekerja, belajar,
                dan berinteraksi tidak selalu sama dari masa ke masa.
            </p>

            ${visualPanel(
                "Dari surat ke pesan instan",
                "Dahulu, kabar antarkota dapat membutuhkan waktu berhari-hari. Kini, pesan dapat diterima dalam hitungan detik. Perubahan teknologi turut mengubah kebiasaan dan hubungan sosial masyarakat."
            )}

            <div class="content-grid wide-left">

                <div class="body-copy">

                    <h3>APA ITU PERUBAHAN SOSIAL?</h3>

                    <p>
                        Perubahan sosial adalah perubahan yang terjadi
                        dalam kehidupan masyarakat, meliputi nilai,
                        norma, pola perilaku, hubungan sosial,
                        lembaga sosial, dan susunan kehidupan bersama.
                    </p>

                    <p>
                        Perubahan dapat berlangsung perlahan maupun
                        cepat. Ada perubahan yang direncanakan,
                        tetapi ada pula yang muncul tanpa direncanakan.
                        Dampaknya bisa dirasakan oleh sebagian kecil
                        masyarakat atau bahkan seluruh kehidupan sosial.
                    </p>

                </div>

                <div>
                    <div class="big-number">01</div>
                    <div class="number-caption">
                        MASYARAKAT TIDAK PERNAH SEPENUHNYA STATIS
                    </div>

                    ${materialCard(
                        "Perubahan bukan hanya soal teknologi",
                        "Perubahan cara berpikir, kebiasaan, aturan, dan hubungan antarmanusia juga termasuk perubahan sosial.",
                        "orange"
                    )}
                </div>

            </div>

            <h3>PERUBAHAN SOSIAL MENURUT PARA AHLI</h3>

            ${materialTable(
                ["TOKOH", "GAGASAN UTAMA"],
                [
                    ["Selo Soemardjan", "Perubahan pada lembaga kemasyarakatan yang memengaruhi sistem sosial, termasuk nilai, sikap, dan pola perilaku."],
                    ["Kingsley Davis", "Perubahan yang terjadi pada struktur dan fungsi masyarakat."],
                    ["William F. Ogburn", "Perubahan sosial berkaitan dengan perubahan unsur kebudayaan, baik material maupun nonmaterial."]
                ]
            )}

            ${analysisBox(
                "COBA AMATI",
                "Apakah penggunaan telepon pintar hanya mengubah alat komunikasi, atau juga mengubah cara seseorang membangun hubungan dengan orang lain? Jelaskan."
            )}

            ${pageNumber(3, "SOCIAL CHANGE")}

        </section>
    `;
}


/* =========================================
   5. HALAMAN 4: BENTUK PERUBAHAN SOSIAL
========================================= */

function renderChangeForms() {

    return `
        <section class="magazine-page">

            ${pageHeader("01 / FORMS OF CHANGE")}

            ${sectionLabel("MENGENALI POLA PERUBAHAN")}

            <h1 class="page-title">
                Tidak Semua<br>
                Perubahan <span>Sama.</span>
            </h1>

            <p class="page-subtitle">
                Perubahan sosial dapat dibedakan berdasarkan
                kecepatan, cakupan, arah, pengaruh, dan perencanaannya.
            </p>

            <div class="content-grid">

                ${materialCard(
                    "01. Berdasarkan waktu",
                    "<b>Evolusi</b> berlangsung secara perlahan melalui proses panjang. Contohnya perubahan mata pencaharian masyarakat dari pertanian tradisional menuju pertanian dengan mesin.<br><br><b>Revolusi</b> berlangsung cepat dan membawa perubahan mendasar. Contohnya perubahan besar dalam sistem politik suatu negara.",
                    "orange"
                )}

                ${materialCard(
                    "02. Berdasarkan cakupan",
                    "<b>Perubahan kecil</b> tidak membawa pengaruh besar pada struktur masyarakat. Contohnya perubahan model pakaian.<br><br><b>Perubahan besar</b> memengaruhi kehidupan masyarakat secara luas. Contohnya industrialisasi yang mengubah pola pekerjaan dan permukiman.",
                    "teal"
                )}

            </div>

            <div class="visual-panel">
                <h3>Perubahan punya arah</h3>
                <p>
                    Sebuah perubahan tidak selalu membawa keadaan
                    menjadi lebih baik. Hasilnya bergantung pada
                    proses dan dampak yang muncul dalam masyarakat.
                </p>
            </div>

            <div class="content-grid">

                ${materialCard(
                    "03. Berdasarkan arah perkembangan",
                    "<b>Progres</b> adalah perubahan yang membawa kemajuan atau meningkatkan kualitas kehidupan. <b>Regres</b> adalah perubahan yang menimbulkan kemunduran atau memperburuk keadaan.",
                    ""
                )}

                ${materialCard(
                    "04. Berdasarkan pengaruh",
                    "<b>Berpengaruh kecil</b> hanya berdampak terbatas pada kehidupan masyarakat. <b>Berpengaruh besar</b> dapat mengubah struktur kehidupan sosial, misalnya perkembangan industri yang mengubah pola pekerjaan.",
                    ""
                )}

            </div>

            <h3>BERDASARKAN PERENCANAANNYA</h3>

            ${materialTable(
                ["JENIS", "PENJELASAN", "CONTOH"],
                [
                    ["Direncanakan", "Perubahan yang sengaja diusahakan melalui perencanaan.", "Program wajib belajar dan pembangunan jalan."],
                    ["Tidak direncanakan", "Perubahan yang terjadi di luar rencana masyarakat.", "Perubahan pola permukiman akibat bencana alam."]
                ]
            )}

            ${analysisBox(
                "UJI PEMAHAMAN",
                "Pembangunan jalur kereta api membuat perjalanan lebih cepat, tetapi juga mengubah pusat kegiatan ekonomi di suatu daerah. Apakah perubahan tersebut termasuk perubahan kecil atau besar? Mengapa?"
            )}

            ${pageNumber(4, "FORMS OF CHANGE")}

        </section>
    `;
}


/* =========================================
   6. HALAMAN 5: FAKTOR PENDORONG PERUBAHAN SOSIAL
========================================= */

function renderChangeFactors() {

    return `
        <section class="magazine-page">

            ${pageHeader("01 / DRIVERS OF CHANGE")}

            ${sectionLabel("MENGAPA MASYARAKAT BERUBAH?")}

            <h1 class="page-title">
                Perubahan<br>
                Punya <span>Penyebab.</span>
            </h1>

            <p class="page-subtitle">
                Perubahan sosial tidak muncul begitu saja.
                Ada berbagai peristiwa dari dalam maupun luar
                masyarakat yang mendorong kehidupan sosial bergerak.
            </p>

            <div class="visual-panel">
                <h3>Dua sumber perubahan</h3>
                <p>
                    Faktor internal berasal dari kehidupan masyarakat
                    itu sendiri. Faktor eksternal datang dari luar
                    masyarakat dan memengaruhi kehidupan di dalamnya.
                </p>
            </div>

            <div class="content-grid">

                ${materialCard(
                    "FAKTOR INTERNAL",
                    "Penyebab perubahan yang berasal dari dalam masyarakat.",
                    "orange"
                )}

                ${materialCard(
                    "FAKTOR EKSTERNAL",
                    "Penyebab perubahan yang berasal dari luar masyarakat.",
                    "teal"
                )}

            </div>

            <h3>01. FAKTOR INTERNAL</h3>

            ${materialTable(
                ["FAKTOR", "PENJELASAN DAN CONTOH"],
                [
                    [
                        "Pertambahan atau pengurangan penduduk",
                        "Perubahan jumlah penduduk dapat mengubah kebutuhan tempat tinggal, pekerjaan, pendidikan, dan fasilitas umum."
                    ],
                    [
                        "Penemuan baru",
                        "Penemuan mesin pertanian membantu petani mengolah lahan dengan lebih cepat. Penemuan internet mengubah cara masyarakat memperoleh informasi."
                    ],
                    [
                        "Konflik dalam masyarakat",
                        "Perselisihan antarkelompok dapat mendorong perubahan aturan, hubungan sosial, atau kebijakan."
                    ],
                    [
                        "Pemberontakan atau revolusi",
                        "Perlawanan terhadap kekuasaan dapat mengubah sistem pemerintahan dan susunan masyarakat."
                    ]
                ]
            )}

            <h3>02. FAKTOR EKSTERNAL</h3>

            ${materialTable(
                ["FAKTOR", "PENJELASAN DAN CONTOH"],
                [
                    [
                        "Bencana alam",
                        "Gempa bumi atau banjir dapat memaksa masyarakat berpindah tempat dan mengubah pola kehidupan."
                    ],
                    [
                        "Peperangan",
                        "Perang dapat mengubah wilayah kekuasaan, keadaan ekonomi, dan hubungan antarkelompok."
                    ],
                    [
                        "Pengaruh kebudayaan lain",
                        "Masuknya budaya dari luar melalui perdagangan, pendidikan, migrasi, dan media dapat memengaruhi kebiasaan masyarakat."
                    ]
                ]
            )}

            ${factBox(
                "PENTING DIINGAT",
                "Satu peristiwa bisa berkaitan dengan beberapa faktor sekaligus. Perkembangan internet, misalnya, merupakan hasil penemuan teknologi yang kemudian menyebar melalui hubungan antarmasyarakat."
            )}

            ${analysisBox(
                "BACA FENOMENANYA",
                "Sebuah desa mulai menggunakan mesin panen. Pekerjaan menjadi lebih cepat, tetapi kebutuhan tenaga pemanen berkurang. Faktor perubahan apa yang terlihat dalam peristiwa tersebut?"
            )}

            ${pageNumber(5, "DRIVERS OF CHANGE")}

        </section>
    `;
}


/* =========================================
   7. HALAMAN 6: DAMPAK PERUBAHAN SOSIAL
========================================= */

function renderChangeImpacts() {

    return `
        <section class="magazine-page">

            ${pageHeader("01 / SOCIAL IMPACT")}

            ${sectionLabel("DAMPAK PERUBAHAN SOSIAL")}

            <h1 class="page-title">
                Kemajuan<br>
                Membawa <span>Konsekuensi.</span>
            </h1>

            <p class="page-subtitle">
                Perubahan sosial dapat membuka peluang baru,
                tetapi juga dapat menimbulkan masalah.
                Dampaknya bergantung pada keadaan dan kesiapan masyarakat.
            </p>

            <div class="content-grid wide-left">

                <div class="body-copy">
                    <h3>DAMPAK POSITIF</h3>

                    <p>
                        Perubahan sosial dapat meningkatkan kualitas
                        kehidupan apabila dimanfaatkan dengan baik.
                        Masyarakat memperoleh kesempatan untuk
                        memperbaiki cara bekerja, belajar, dan memenuhi
                        kebutuhan hidup.
                    </p>

                    ${materialList([
                        "Meningkatnya ilmu pengetahuan dan teknologi.",
                        "Terbukanya kesempatan kerja dan usaha baru.",
                        "Meningkatnya kemudahan komunikasi dan transportasi.",
                        "Berkembangnya pola pikir yang lebih terbuka.",
                        "Meningkatnya pelayanan pendidikan dan kesehatan."
                    ])}
                </div>

                <div>
                    <div class="big-number">+</div>
                    <div class="number-caption">PELUANG DAN KEMAJUAN</div>

                    ${materialCard(
                        "Contoh dalam kehidupan",
                        "Petani menggunakan informasi cuaca dan teknologi pertanian untuk menentukan waktu tanam. Keputusan dapat dibuat berdasarkan informasi yang lebih baik.",
                        "teal"
                    )}
                </div>

            </div>

            <div class="visual-panel">
                <h3>Perubahan tidak selalu menguntungkan semua orang</h3>
                <p>
                    Teknologi baru dapat membantu sebagian pekerja,
                    tetapi juga membuat pekerjaan tertentu berkurang.
                    Karena itu, masyarakat perlu menyesuaikan keterampilan.
                </p>
            </div>

            <h3>MEMBANDINGKAN DAMPAK PERUBAHAN</h3>

            ${materialTable(
                ["PERUBAHAN", "DAMPAK POSITIF", "RISIKO YANG MUNCUL"],
                [
                    [
                        "Belanja daring",
                        "Pembeli mudah membandingkan harga dan penjual memiliki pasar lebih luas.",
                        "Belanja impulsif dan persaingan berat bagi toko kecil."
                    ],
                    [
                        "Mesin pertanian",
                        "Pekerjaan lebih cepat dan hasil produksi berpeluang meningkat.",
                        "Kebutuhan tenaga kerja tertentu dapat berkurang."
                    ],
                    [
                        "Media sosial",
                        "Informasi dan komunikasi menyebar lebih cepat.",
                        "Berita palsu, perundungan, dan penyebaran data pribadi."
                    ],
                    [
                        "Transportasi modern",
                        "Perjalanan dan distribusi barang lebih mudah.",
                        "Kemacetan dan pencemaran dapat meningkat."
                    ]
                ]
            )}

            <div class="content-grid">

                ${materialCard(
                    "Perubahan yang mendorong kemajuan",
                    "Perubahan dapat disebut membawa dampak positif apabila membantu memenuhi kebutuhan, memperluas kesempatan, atau meningkatkan kualitas hidup masyarakat.",
                    "orange"
                )}

                ${materialCard(
                    "Perubahan yang menimbulkan masalah",
                    "Perubahan dapat menimbulkan dampak negatif jika memicu kesenjangan, konflik, kerusakan lingkungan, atau melemahkan hubungan sosial.",
                    ""
                )}

            </div>

            ${analysisBox(
                "LATIHAN BERPIKIR",
                "Sebuah toko kelontong mulai kehilangan pelanggan setelah banyak warga berbelanja melalui aplikasi. Apakah perkembangan belanja daring hanya membawa dampak positif? Jelaskan dengan mempertimbangkan keadaan pemilik toko dan pembeli."
            )}

            ${pageNumber(6, "SOCIAL IMPACT")}

        </section>
    `;
}


/* =========================================
   8. HALAMAN 7: MENGENAL MODERNISASI
========================================= */

function renderModernization() {

    return `
        <section class="magazine-page">

            ${pageHeader("02 / MODERNIZATION")}

            ${sectionLabel("BAGIAN 02 • MODERNISASI")}

            <h1 class="page-title">
                Menjadi Modern<br>
                Bukan Sekadar <span>Baru.</span>
            </h1>

            <p class="page-subtitle">
                Modernisasi berkaitan dengan perubahan cara berpikir,
                cara bekerja, penggunaan teknologi, dan pengelolaan
                kehidupan masyarakat.
            </p>

            ${editorialQuote(
                "Kemajuan bukan hanya tentang alat yang lebih canggih, tetapi juga tentang cara manusia menggunakannya.",
                "CATATAN ARUS! / MODERNIZATION"
            )}

            <div class="body-copy">
                <h3>APA ITU MODERNISASI?</h3>

                <p>
                    Modernisasi adalah proses perubahan masyarakat
                    dari cara hidup yang dianggap tradisional menuju
                    kehidupan yang lebih maju dalam berbagai bidang,
                    dengan memanfaatkan ilmu pengetahuan,
                    teknologi, dan cara berpikir rasional.
                </p>

                <p>
                    Modernisasi tidak berarti meninggalkan seluruh
                    tradisi. Masyarakat dapat menggunakan teknologi
                    modern sambil tetap mempertahankan nilai budaya
                    yang bermanfaat.
                </p>
            </div>

            <div class="visual-panel">
                <h3>Modernisasi mengubah banyak bidang</h3>
                <p>
                    Pendidikan, pertanian, kesehatan, transportasi,
                    komunikasi, dan kegiatan ekonomi dapat mengalami
                    modernisasi melalui pengetahuan dan teknologi.
                </p>
            </div>

            <h3>CIRI-CIRI MASYARAKAT MODERN</h3>

            ${materialTable(
                ["CIRI", "PENJELASAN", "CONTOH"],
                [
                    [
                        "Berpikir rasional",
                        "Menggunakan alasan dan bukti sebelum mengambil keputusan.",
                        "Memeriksa informasi sebelum mempercayainya."
                    ],
                    [
                        "Berorientasi pada masa depan",
                        "Memiliki rencana dan tujuan untuk meningkatkan kehidupan.",
                        "Menabung untuk pendidikan."
                    ],
                    [
                        "Menghargai waktu",
                        "Memahami pentingnya ketepatan waktu dan pengaturan kegiatan.",
                        "Datang tepat waktu ke sekolah atau tempat kerja."
                    ],
                    [
                        "Terbuka terhadap perubahan",
                        "Bersedia mempelajari pengetahuan dan cara baru.",
                        "Mengikuti pelatihan keterampilan digital."
                    ],
                    [
                        "Mengutamakan prestasi",
                        "Menghargai kemampuan dan hasil usaha.",
                        "Memilih pekerja berdasarkan kompetensi."
                    ]
                ]
            )}

            <h3>MODERNISASI DALAM KEHIDUPAN</h3>

            <div class="content-grid">

                ${materialCard(
                    "PERTANIAN",
                    "Penggunaan traktor, mesin penggiling, teknologi irigasi, dan informasi cuaca membantu kegiatan pertanian.",
                    "teal"
                )}

                ${materialCard(
                    "PENDIDIKAN",
                    "Penggunaan perpustakaan digital, kelas daring, dan sumber belajar elektronik memperluas akses pengetahuan.",
                    "orange"
                )}

                ${materialCard(
                    "KESEHATAN",
                    "Peralatan pemeriksaan modern dan layanan konsultasi jarak jauh dapat membantu pelayanan kesehatan.",
                    ""
                )}

                ${materialCard(
                    "TRANSPORTASI",
                    "Perkembangan kendaraan, sistem navigasi, dan layanan pemesanan perjalanan mengubah mobilitas masyarakat.",
                    "dark"
                )}

            </div>

            ${factBox(
                "MODERNISASI DAN GAYA HIDUP",
                "Menggunakan telepon pintar terbaru belum tentu menunjukkan sikap modern. Sikap modern juga terlihat dari kemampuan berpikir kritis, disiplin, terbuka terhadap ilmu pengetahuan, dan bertanggung jawab."
            )}

            ${analysisBox(
                "MANA YANG LEBIH MENUNJUKKAN MODERNISASI?",
                "Dua orang memiliki telepon pintar. Orang pertama menggunakannya untuk belajar dan mencari informasi, sedangkan orang kedua hanya mengikuti tren tanpa mempertimbangkan manfaatnya. Apa yang membedakan sikap keduanya?"
            )}

            ${pageNumber(7, "MODERNIZATION")}

        </section>
    `;
}


/* =========================================
   9. HALAMAN 8: PENYEBAB, SYARAT, DAN DAMPAK MODERNISASI
========================================= */

function renderModernizationImpacts() {

    return `
        <section class="magazine-page">

            ${pageHeader("02 / MODERNIZATION IN PRACTICE")}

            ${sectionLabel("PROSES DAN KONSEKUENSI")}

            <h1 class="page-title">
                Modernisasi<br>
                Perlu <span>Kesiapan.</span>
            </h1>

            <p class="page-subtitle">
                Perubahan menuju kehidupan modern membutuhkan
                pengetahuan, keterampilan, sikap terbuka,
                dan dukungan berbagai pihak.
            </p>

            <h3>FAKTOR PENDORONG MODERNISASI</h3>

            ${materialList([
                "Perkembangan ilmu pengetahuan dan teknologi.",
                "Pendidikan yang semakin luas dan berkualitas.",
                "Sistem komunikasi dan transportasi yang berkembang.",
                "Kontak dengan kebudayaan dan pengetahuan masyarakat lain.",
                "Keinginan meningkatkan kesejahteraan dan kualitas hidup.",
                "Sikap terbuka terhadap pembaruan yang bermanfaat."
            ])}

            <div class="visual-panel">
                <h3>Teknologi saja tidak cukup</h3>
                <p>
                    Mesin modern membutuhkan orang yang mampu
                    mengoperasikan dan merawatnya. Layanan digital
                    membutuhkan jaringan, pengetahuan, serta
                    kemampuan menggunakannya dengan aman.
                </p>
            </div>

            <h3>SYARAT-SYARAT MODERNISASI</h3>

            <div class="content-grid">

                ${materialCard(
                    "Cara berpikir ilmiah",
                    "Masyarakat terbiasa menggunakan pengetahuan, bukti, dan penalaran untuk menyelesaikan masalah.",
                    "orange"
                )}

                ${materialCard(
                    "Sistem pendidikan maju",
                    "Pendidikan membantu masyarakat memperoleh ilmu dan keterampilan yang diperlukan.",
                    "teal"
                )}

                ${materialCard(
                    "Sikap terbuka",
                    "Masyarakat bersedia menerima pembaruan yang bermanfaat dan mengevaluasi kebiasaan yang kurang sesuai.",
                    ""
                )}

                ${materialCard(
                    "Perencanaan yang baik",
                    "Perubahan perlu memiliki tujuan, tahapan, dan pertimbangan terhadap kebutuhan masyarakat.",
                    "dark"
                )}

            </div>

            <h3>DAMPAK MODERNISASI</h3>

            ${materialTable(
                ["BIDANG", "DAMPAK POSITIF", "DAMPAK NEGATIF"],
                [
                    [
                        "Ekonomi",
                        "Produksi dan distribusi barang dapat berlangsung lebih cepat.",
                        "Persaingan dapat semakin berat dan kesenjangan dapat meningkat."
                    ],
                    [
                        "Sosial",
                        "Akses informasi dan pelayanan masyarakat semakin luas.",
                        "Hubungan langsung dapat berkurang jika teknologi digunakan berlebihan."
                    ],
                    [
                        "Budaya",
                        "Masyarakat dapat mengenal pengetahuan dan budaya baru.",
                        "Sebagian tradisi dapat ditinggalkan tanpa dipahami maknanya."
                    ],
                    [
                        "Lingkungan",
                        "Teknologi dapat membantu pengelolaan sumber daya.",
                        "Industrialisasi yang tidak terkendali dapat menimbulkan pencemaran."
                    ]
                ]
            )}

            ${factBox(
                "MODERNISASI BUKAN WESTERNISASI",
                "Modernisasi adalah proses menuju kehidupan yang lebih maju. Westernisasi adalah kecenderungan meniru gaya hidup atau budaya Barat. Keduanya tidak sama. Masyarakat dapat menjadi modern tanpa harus meniru seluruh kebiasaan masyarakat Barat."
            )}

            ${analysisBox(
                "SEBUAH KASUS",
                "Sebuah sekolah menyediakan perpustakaan digital, tetapi sebagian siswa belum memiliki perangkat dan akses internet yang memadai. Apa yang perlu dilakukan agar modernisasi pendidikan dapat dirasakan lebih merata?"
            )}

            ${pageNumber(8, "MODERNIZATION")}

        </section>
    `;
}

/* =========================================
   10. HALAMAN 9: GLOBALISASI
========================================= */

function renderGlobalization() {

    return `
        <section class="magazine-page">

            ${pageHeader("03 / GLOBALIZATION")}

            ${sectionLabel("BAGIAN 03 • GLOBALISASI")}

            <h1 class="page-title">
                Dunia dalam<br>
                Satu <span>Jaringan.</span>
            </h1>

            <p class="page-subtitle">
                Peristiwa di satu negara dapat memengaruhi
                kehidupan masyarakat di negara lain.
                Dunia semakin terhubung melalui teknologi,
                perdagangan, informasi, dan kebudayaan.
            </p>

            ${visualPanel(
                "Batas wilayah bukan batas informasi",
                "Sebuah lagu dari Korea dapat populer di Indonesia. Produk dari Tiongkok dapat dijual di pasar lokal. Berita dari berbagai negara dapat diketahui dalam hitungan detik. Inilah sebagian gambaran globalisasi."
            )}

            <h3>APA ITU GLOBALISASI?</h3>

            <div class="body-copy">
                <p>
                    Globalisasi adalah proses meningkatnya hubungan
                    dan saling ketergantungan antarmasyarakat serta
                    antarnegara di dunia. Hubungan tersebut berlangsung
                    melalui perdagangan, komunikasi, transportasi,
                    teknologi, pendidikan, dan pertukaran budaya.
                </p>

                <p>
                    Globalisasi membuat informasi, barang, jasa,
                    gagasan, dan budaya dapat melintasi batas negara
                    dengan lebih mudah. Perkembangan teknologi
                    komunikasi dan transportasi mempercepat proses ini.
                </p>
            </div>

            <h3>APA YANG MEMPERCEPAT GLOBALISASI?</h3>

            <div class="content-grid">

                ${materialCard(
                    "TEKNOLOGI INFORMASI",
                    "Internet dan media digital mempercepat pertukaran informasi serta komunikasi lintas negara.",
                    "orange"
                )}

                ${materialCard(
                    "TRANSPORTASI",
                    "Pesawat, kapal, dan jaringan logistik memudahkan perpindahan manusia serta barang.",
                    "teal"
                )}

                ${materialCard(
                    "PERDAGANGAN",
                    "Hubungan perdagangan membuat produk dari berbagai negara dapat ditemukan di pasar yang berbeda.",
                    ""
                )}

                ${materialCard(
                    "KERJA SAMA ANTARNEGARA",
                    "Kerja sama dalam pendidikan, ekonomi, ilmu pengetahuan, dan budaya memperluas hubungan masyarakat dunia.",
                    "dark"
                )}

            </div>

            <h3>DAMPAK GLOBALISASI</h3>

            ${materialTable(
                ["BIDANG", "DAMPAK POSITIF", "RISIKO"],
                [
                    [
                        "Ekonomi",
                        "Pasar semakin luas dan pilihan produk bertambah.",
                        "Persaingan produk lokal semakin ketat."
                    ],
                    [
                        "Pendidikan",
                        "Sumber pengetahuan dan pembelajaran semakin mudah diakses.",
                        "Informasi keliru dapat tersebar tanpa pemeriksaan."
                    ],
                    [
                        "Budaya",
                        "Masyarakat mengenal kesenian dan kebudayaan lain.",
                        "Budaya lokal dapat terpinggirkan jika tidak dilestarikan."
                    ],
                    [
                        "Komunikasi",
                        "Hubungan jarak jauh menjadi lebih mudah.",
                        "Ketergantungan pada teknologi dan berkurangnya interaksi langsung."
                    ]
                ]
            )}

            ${factBox(
                "GLOBALISASI BUKAN BERARTI SEMUA MENJADI SAMA",
                "Setiap masyarakat tetap memiliki sejarah, identitas, dan kebudayaan sendiri. Globalisasi memperluas hubungan, tetapi tidak mengharuskan semua masyarakat meninggalkan ciri khasnya."
            )}

            ${analysisBox(
                "PIKIRKAN KEMBALI",
                "Produk luar negeri semakin mudah ditemukan di Indonesia. Bagaimana masyarakat dapat memanfaatkan pilihan tersebut tanpa mengabaikan keberadaan produsen lokal?"
            )}

            ${pageNumber(9, "GLOBALIZATION")}

        </section>
    `;
}


/* =========================================
   11. HALAMAN 10: KEARIFAN LOKAL
========================================= */

function renderLocalWisdom() {

    return `
        <section class="magazine-page">

            ${pageHeader("03 / LOCAL WISDOM")}

            ${sectionLabel("WARISAN PENGETAHUAN MASYARAKAT")}

            <h1 class="page-title">
                Tradisi yang<br>
                Menyimpan <span>Pengetahuan.</span>
            </h1>

            <p class="page-subtitle">
                Di tengah perubahan zaman, masyarakat memiliki
                pengetahuan dan kebiasaan yang diwariskan
                untuk menghadapi berbagai persoalan kehidupan.
            </p>

            ${editorialQuote(
                "Tidak semua hal lama harus ditinggalkan. Sebagian di antaranya menyimpan pengetahuan yang masih berguna.",
                "CATATAN ARUS! / LOCAL WISDOM"
            )}

            <h3>APA ITU KEARIFAN LOKAL?</h3>

            <div class="body-copy">
                <p>
                    Kearifan lokal adalah pengetahuan, nilai,
                    kebiasaan, dan aturan yang berkembang dalam
                    masyarakat setempat serta diwariskan
                    antargenerasi. Kearifan tersebut terbentuk
                    dari pengalaman masyarakat dalam berinteraksi
                    dengan lingkungan dan menghadapi persoalan hidup.
                </p>

                <p>
                    Kearifan lokal dapat berbentuk tradisi,
                    aturan adat, cerita rakyat, keterampilan,
                    sistem pengelolaan alam, maupun kebiasaan
                    yang mengatur hubungan antaranggota masyarakat.
                </p>
            </div>

            <div class="visual-panel">
                <h3>Pengetahuan yang tumbuh dari lingkungan</h3>
                <p>
                    Masyarakat yang hidup di wilayah pesisir,
                    pegunungan, hutan, atau daerah pertanian
                    dapat mengembangkan pengetahuan berbeda
                    sesuai kondisi lingkungan mereka.
                </p>
            </div>

            <h3>CONTOH KEARIFAN LOKAL DI INDONESIA</h3>

            ${materialTable(
                ["CONTOH", "DAERAH", "NILAI ATAU MANFAAT"],
                [
                    [
                        "Subak",
                        "Bali",
                        "Mengatur pembagian air irigasi sawah melalui kerja sama masyarakat petani."
                    ],
                    [
                        "Sasi",
                        "Maluku dan Papua",
                        "Mengatur waktu pemanfaatan sumber daya alam agar tidak diambil secara berlebihan."
                    ],
                    [
                        "Pranata Mangsa",
                        "Jawa",
                        "Pengetahuan tradisional mengenai musim untuk membantu kegiatan pertanian."
                    ],
                    [
                        "Hutan Larangan",
                        "Berbagai masyarakat adat",
                        "Membatasi pemanfaatan kawasan tertentu untuk menjaga kelestarian lingkungan."
                    ],
                    [
                        "Rumah Gadang",
                        "Minangkabau, Sumatra Barat",
                        "Mencerminkan pengetahuan arsitektur, kehidupan bersama, dan nilai budaya masyarakat."
                    ]
                ]
            )}

            <h3>KEARIFAN LOKAL DI ERA MODERN</h3>

            <p class="body-copy">
                Modernisasi dan globalisasi tidak harus membuat
                kearifan lokal hilang. Pengetahuan tradisional
                dapat diperkenalkan melalui pendidikan, dokumentasi,
                kegiatan budaya, media digital, dan praktik
                pelestarian lingkungan.
            </p>

            <div class="content-grid">

                ${materialCard(
                    "MENDOKUMENTASIKAN",
                    "Merekam cerita, pengetahuan, dan praktik tradisional melalui tulisan, foto, atau video.",
                    "orange"
                )}

                ${materialCard(
                    "MELIBATKAN GENERASI MUDA",
                    "Mengajak anak muda mempelajari makna tradisi, bukan sekadar mengikuti acaranya.",
                    "teal"
                )}

            </div>

            ${factBox(
                "PELESTARIAN BUKAN BERARTI MEMBEKUKAN TRADISI",
                "Tradisi dapat dikembangkan sesuai kebutuhan zaman, selama nilai penting dan pengetahuan yang bermanfaat tetap dipahami serta dihargai."
            )}

            ${analysisBox(
                "SEBUAH PERSOALAN",
                "Sebuah desa memiliki aturan adat untuk membatasi penebangan pohon di kawasan mata air. Sebagian warga menganggap aturan itu menghambat pembangunan. Bagaimana masyarakat dapat membicarakan persoalan tersebut tanpa mengabaikan kebutuhan ekonomi dan kelestarian lingkungan?"
            )}

            ${pageNumber(10, "LOCAL WISDOM")}

        </section>
    `;
}


/* =========================================
   12. HALAMAN 11: UANG DAN JENIS-JENISNYA
========================================= */

function renderMoney() {

    return `
        <section class="magazine-page">

            ${pageHeader("04 / MONEY & ECONOMY")}

            ${sectionLabel("BAGIAN 04 • UANG DAN LEMBAGA KEUANGAN")}

            <h1 class="page-title">
                Uang: Alat<br>
                dalam <span>Kehidupan.</span>
            </h1>

            <p class="page-subtitle">
                Uang digunakan dalam kegiatan ekonomi,
                tetapi bentuk dan cara penggunaannya
                mengalami perkembangan dari masa ke masa.
            </p>

            ${visualPanel(
                "Dari pertukaran barang hingga pembayaran digital",
                "Sebelum uang digunakan secara luas, manusia melakukan barter. Kini, transaksi dapat dilakukan dengan uang kertas, kartu, maupun uang elektronik."
            )}

            <h3>APA ITU UANG?</h3>

            <div class="body-copy">
                <p>
                    Uang adalah benda yang diterima secara umum
                    oleh masyarakat sebagai alat pembayaran
                    dalam kegiatan ekonomi. Uang memudahkan
                    pertukaran barang dan jasa sehingga masyarakat
                    tidak harus mencari orang yang memiliki barang
                    yang ingin ditukar.
                </p>
            </div>

            <h3>FUNGSI UANG</h3>

            <div class="content-grid">

                ${materialCard(
                    "Alat tukar",
                    "Digunakan untuk membeli barang dan memperoleh jasa.",
                    "orange"
                )}

                ${materialCard(
                    "Satuan hitung",
                    "Digunakan untuk menyatakan dan membandingkan harga barang atau jasa.",
                    "teal"
                )}

                ${materialCard(
                    "Penyimpan nilai",
                    "Dapat disimpan dan digunakan untuk memenuhi kebutuhan pada waktu mendatang.",
                    ""
                )}

                ${materialCard(
                    "Alat pembayaran",
                    "Digunakan untuk membayar kewajiban, seperti tagihan dan utang.",
                    "dark"
                )}

            </div>

            <h3>JENIS UANG BERDASARKAN BENTUKNYA</h3>

            ${materialTable(
                ["JENIS", "PENJELASAN", "CONTOH"],
                [
                    [
                        "Uang kartal",
                        "Uang yang digunakan secara langsung dalam transaksi dan dikeluarkan oleh bank sentral.",
                        "Uang kertas dan uang logam rupiah."
                    ],
                    [
                        "Uang giral",
                        "Simpanan dalam rekening bank yang dapat digunakan untuk pembayaran melalui mekanisme tertentu.",
                        "Cek dan bilyet giro."
                    ]
                ]
            )}

            <h3>JENIS UANG BERDASARKAN BAHANNYA</h3>

            <div class="content-grid">

                ${materialCard(
                    "UANG KERTAS",
                    "Dibuat dari bahan khusus dan memiliki nilai nominal tertentu. Contohnya uang kertas rupiah.",
                    "orange"
                )}

                ${materialCard(
                    "UANG LOGAM",
                    "Dibuat dari logam dengan nilai nominal tertentu. Contohnya uang logam rupiah.",
                    "teal"
                )}

            </div>

            <h3>CONTOH PENGGUNAAN UANG</h3>

            ${materialList([
                "Membeli makanan dan minuman.",
                "Membayar ongkos transportasi.",
                "Membeli perlengkapan sekolah.",
                "Membayar tagihan listrik atau air.",
                "Menyimpan sebagian pendapatan untuk kebutuhan mendatang."
            ])}

            ${factBox(
                "UANG GIRAL BUKAN UANG ELEKTRONIK",
                "Uang giral merupakan simpanan dalam rekening bank. Uang elektronik merupakan nilai uang yang disimpan secara elektronik dan digunakan untuk pembayaran. Keduanya dapat digunakan secara digital, tetapi memiliki karakteristik berbeda."
            )}

            ${analysisBox(
                "COBA BEDAKAN",
                "Seseorang membayar belanja menggunakan uang kertas. Orang lain membayar menggunakan cek. Keduanya merupakan bentuk uang, tetapi termasuk jenis yang berbeda. Apa perbedaannya?"
            )}

            ${pageNumber(11, "MONEY & ECONOMY")}

        </section>
    `;
}


/* =========================================
   13. HALAMAN 12: LEMBAGA KEUANGAN
========================================= */

function renderFinancialInstitutions() {

    return `
        <section class="magazine-page">

            ${pageHeader("04 / FINANCIAL INSTITUTIONS")}

            ${sectionLabel("LEMBAGA KEUANGAN")}

            <h1 class="page-title">
                Mengelola Uang<br>
                dalam <span>Sistem.</span>
            </h1>

            <p class="page-subtitle">
                Kegiatan ekonomi masyarakat tidak hanya melibatkan
                pembeli dan penjual. Ada lembaga yang membantu
                menyimpan, menyalurkan, dan mengelola dana.
            </p>

            <h3>APA ITU LEMBAGA KEUANGAN?</h3>

            <div class="body-copy">
                <p>
                    Lembaga keuangan adalah badan atau organisasi
                    yang menjalankan kegiatan di bidang keuangan,
                    seperti menghimpun dana, menyalurkan dana,
                    memberikan pembiayaan, atau menyediakan
                    layanan keuangan lainnya.
                </p>

                <p>
                    Keberadaan lembaga keuangan membantu masyarakat
                    mengelola uang, memenuhi kebutuhan pembiayaan,
                    melindungi diri dari risiko tertentu,
                    dan mendukung kegiatan ekonomi.
                </p>
            </div>

            <div class="visual-panel">
                <h3>Dana bergerak melalui lembaga keuangan</h3>
                <p>
                    Sebagian masyarakat menyimpan dana.
                    Lembaga keuangan mengelolanya sesuai aturan
                    dan dapat menyalurkan dana kepada pihak
                    yang membutuhkan melalui layanan tertentu.
                </p>
            </div>

            <h3>MENGENAL BANK</h3>

            <p class="body-copy">
                Bank adalah lembaga keuangan yang menghimpun dana
                dari masyarakat dalam bentuk simpanan dan
                menyalurkannya kembali kepada masyarakat
                dalam bentuk kredit atau bentuk lainnya.
            </p>

            ${materialTable(
                ["LAYANAN BANK", "KEGUNAAN", "CONTOH"],
                [
                    [
                        "Tabungan",
                        "Menyimpan uang dan memudahkan pengelolaan dana.",
                        "Menyimpan uang saku atau pendapatan."
                    ],
                    [
                        "Kredit",
                        "Menyediakan pinjaman sesuai ketentuan dan penilaian bank.",
                        "Pembiayaan usaha atau rumah."
                    ],
                    [
                        "Transfer",
                        "Memindahkan dana dari satu rekening ke rekening lain.",
                        "Mengirim uang kepada keluarga."
                    ],
                    [
                        "Pembayaran",
                        "Memudahkan pembayaran berbagai kewajiban.",
                        "Membayar tagihan listrik."
                    ]
                ]
            )}

            <h3>JENIS BANK DI INDONESIA</h3>

            <div class="content-grid">

                ${materialCard(
                    "BANK UMUM",
                    "Memberikan layanan perbankan yang lebih luas, seperti menghimpun simpanan, menyalurkan kredit, dan menyediakan layanan pembayaran.",
                    "orange"
                )}

                ${materialCard(
                    "BPR",
                    "Bank Perekonomian Rakyat melayani kegiatan perbankan tertentu sesuai ketentuan, terutama penghimpunan simpanan dan penyaluran kredit. BPR tidak memberikan jasa dalam lalu lintas pembayaran seperti bank umum.",
                    "teal"
                )}

            </div>

            <h3>MANFAAT LEMBAGA KEUANGAN</h3>

            ${materialList([
                "Membantu masyarakat menyimpan uang dengan lebih teratur.",
                "Mendukung kebutuhan pembiayaan rumah tangga dan usaha.",
                "Memudahkan pembayaran dan pemindahan dana.",
                "Mendorong kegiatan produksi dan perdagangan.",
                "Membantu masyarakat mengelola risiko keuangan melalui layanan tertentu."
            ])}

            ${factBox(
                "TIDAK SEMUA LEMBAGA KEUANGAN ADALAH BANK",
                "Ada pula lembaga keuangan bukan bank yang menyediakan layanan seperti asuransi, pegadaian, pembiayaan, dan dana pensiun."
            )}

            ${analysisBox(
                "KASUS SEDERHANA",
                "Seorang pedagang membutuhkan tambahan modal untuk mengembangkan usahanya. Mengapa lembaga keuangan dapat membantu kegiatan ekonomi seperti ini? Jelaskan."
            )}

            ${pageNumber(12, "FINANCIAL INSTITUTIONS")}

        </section>
    `;
}

/* =========================================
   14. HALAMAN 13: OJK DAN LKBB
========================================= */

function renderOJKandLKBB() {

    return `
        <section class="magazine-page">

            ${pageHeader("04 / FINANCIAL SYSTEM")}

            ${sectionLabel("PENGAWASAN DAN LAYANAN KEUANGAN")}

            <h1 class="page-title">
                Siapa yang<br>
                Mengawasi <span>Keuangan?</span>
            </h1>

            <p class="page-subtitle">
                Dalam kegiatan keuangan, masyarakat membutuhkan
                lembaga yang menyediakan layanan sekaligus
                sistem pengawasan agar kegiatan berjalan
                sesuai aturan.
            </p>

            <h3>MENGENAL OJK</h3>

            <div class="body-copy">
                <p>
                    Otoritas Jasa Keuangan (OJK) adalah lembaga
                    independen yang memiliki tugas mengatur
                    dan mengawasi kegiatan di sektor jasa keuangan
                    di Indonesia.
                </p>
            </div>

            <div class="visual-panel">
                <h3>TUGAS UTAMA OJK</h3>
                <p>
                    Mengatur dan mengawasi kegiatan jasa keuangan,
                    menjaga agar sektor jasa keuangan berjalan
                    secara teratur, adil, transparan, dan akuntabel,
                    serta melindungi kepentingan konsumen
                    dan masyarakat.
                </p>
            </div>

            ${materialList([
                "Mengatur dan mengawasi sektor perbankan.",
                "Mengatur dan mengawasi pasar modal.",
                "Mengatur dan mengawasi sektor perasuransian, dana pensiun, lembaga pembiayaan, dan jasa keuangan lainnya.",
                "Melakukan edukasi dan perlindungan konsumen jasa keuangan."
            ])}

            <h3>OJK BUKAN BANK INDONESIA</h3>

            ${materialTable(
                ["LEMBAGA", "PERAN UTAMA"],
                [
                    [
                        "OJK",
                        "Mengatur dan mengawasi sektor jasa keuangan serta melindungi konsumen."
                    ],
                    [
                        "Bank Indonesia",
                        "Menjaga kestabilan nilai rupiah, mengatur kebijakan moneter, dan menjaga kelancaran sistem pembayaran."
                    ]
                ]
            )}

            <h3>LEMBAGA KEUANGAN BUKAN BANK</h3>

            <p class="body-copy">
                Lembaga Keuangan Bukan Bank (LKBB) menyediakan
                layanan keuangan tertentu tanpa menjalankan
                seluruh kegiatan perbankan seperti bank.
            </p>

            ${materialTable(
                ["LEMBAGA", "FUNGSI", "CONTOH KEGUNAAN"],
                [
                    [
                        "Asuransi",
                        "Memberikan perlindungan terhadap risiko sesuai polis.",
                        "Perlindungan kesehatan atau kendaraan."
                    ],
                    [
                        "Pegadaian",
                        "Memberikan pinjaman dengan jaminan barang sesuai ketentuan.",
                        "Memperoleh dana dengan menggadaikan barang."
                    ],
                    [
                        "Dana pensiun",
                        "Mengelola dana untuk memenuhi kebutuhan setelah seseorang memasuki masa pensiun.",
                        "Persiapan penghasilan masa tua."
                    ],
                    [
                        "Perusahaan pembiayaan",
                        "Menyediakan pembiayaan untuk kebutuhan tertentu.",
                        "Pembiayaan kendaraan atau barang."
                    ]
                ]
            )}

            ${analysisBox(
                "PILIH LAYANAN YANG TEPAT",
                "Seseorang ingin melindungi keluarganya dari risiko biaya pengobatan yang besar. Jenis lembaga keuangan apa yang dapat dipertimbangkan? Mengapa?"
            )}

            ${pageNumber(13, "FINANCIAL SYSTEM")}

        </section>
    `;
}


/* =========================================
   15. HALAMAN 14: MASYARAKAT JARINGAN
========================================= */

function renderNetworkSociety() {

    return `
        <section class="magazine-page">

            ${pageHeader("05 / NETWORK SOCIETY")}

            ${sectionLabel("MASYARAKAT DAN TEKNOLOGI DIGITAL")}

            <h1 class="page-title">
                Hidup dalam<br>
                <span>Jaringan.</span>
            </h1>

            <p class="page-subtitle">
                Internet tidak hanya mengubah cara manusia
                mencari informasi. Teknologi juga mengubah
                cara manusia bekerja, belajar, berkomunikasi,
                dan membangun hubungan sosial.
            </p>

            ${visualPanel(
                "Ketika hubungan sosial terhubung secara digital",
                "Siswa dapat berdiskusi melalui grup kelas. Pedagang memasarkan produk melalui media sosial. Informasi bencana dapat menyebar dalam waktu singkat. Hubungan masyarakat semakin banyak berlangsung melalui jaringan digital."
            )}

            <h3>APA ITU MASYARAKAT JARINGAN?</h3>

            <div class="body-copy">
                <p>
                    Masyarakat jaringan adalah masyarakat yang
                    berbagai aktivitas dan hubungannya semakin
                    terorganisasi melalui jaringan informasi
                    dan komunikasi digital.
                </p>

                <p>
                    Dalam masyarakat jaringan, informasi menjadi
                    sumber penting. Teknologi digital menghubungkan
                    individu, kelompok, lembaga, dan masyarakat
                    yang berada di tempat berbeda.
                </p>
            </div>

            <h3>MEDIA SOSIAL DAN KEHIDUPAN</h3>

            ${materialTable(
                ["MANFAAT", "RISIKO"],
                [
                    [
                        "Memudahkan komunikasi dengan orang yang berjauhan.",
                        "Mengurangi waktu interaksi langsung jika digunakan berlebihan."
                    ],
                    [
                        "Memperluas akses informasi dan pengetahuan.",
                        "Mempercepat penyebaran berita palsu."
                    ],
                    [
                        "Membantu promosi usaha dan karya.",
                        "Membuka peluang penipuan dan penyalahgunaan data."
                    ],
                    [
                        "Menjadi sarana berbagi pengalaman dan gagasan.",
                        "Dapat memicu perundungan dan konflik."
                    ]
                ]
            )}

            <h3>PRINSIP BIJAK MENGGUNAKAN MEDIA SOSIAL</h3>

            <div class="content-grid">

                ${materialCard(
                    "PERIKSA INFORMASI",
                    "Jangan langsung membagikan berita. Periksa sumber, isi, tanggal, dan bukti pendukungnya.",
                    "orange"
                )}

                ${materialCard(
                    "JAGA PRIVASI",
                    "Hindari membagikan alamat rumah, kata sandi, kode OTP, dan data pribadi kepada orang lain.",
                    "teal"
                )}

                ${materialCard(
                    "HARGAI ORANG LAIN",
                    "Gunakan bahasa yang sopan. Hindari penghinaan, ancaman, dan perundungan digital.",
                    ""
                )}

                ${materialCard(
                    "PANTASKAN UNGGAHAN",
                    "Pikirkan akibat sebelum mengunggah foto, komentar, atau informasi yang dapat merugikan orang lain.",
                    "dark"
                )}

            </div>

            ${factBox(
                "JEJAK DIGITAL DAPAT BERTAHAN LAMA",
                "Unggahan yang sudah dihapus belum tentu benar-benar hilang. Orang lain mungkin telah menyimpan atau menyebarkannya."
            )}

            ${analysisBox(
                "SEBELUM MENEKAN TOMBOL BAGIKAN",
                "Kamu menerima pesan yang menyebut seorang siswa melakukan tindakan buruk. Pesan itu belum disertai bukti. Apa yang sebaiknya kamu lakukan sebelum mempercayai atau menyebarkannya?"
            )}

            ${pageNumber(14, "NETWORK SOCIETY")}

        </section>
    `;
}


/* =========================================
   16. HALAMAN 15: UANG ELEKTRONIK
========================================= */

function renderElectronicMoney() {

    return `
        <section class="magazine-page">

            ${pageHeader("06 / ELECTRONIC MONEY")}

            ${sectionLabel("PERKEMBANGAN ALAT PEMBAYARAN")}

            <h1 class="page-title">
                Membayar<br>
                Tanpa <span>Uang Tunai.</span>
            </h1>

            <p class="page-subtitle">
                Perkembangan teknologi membuat pembayaran
                dapat dilakukan melalui kartu, perangkat,
                dan aplikasi digital.
            </p>

            ${visualPanel(
                "Transaksi semakin praktis",
                "Saat menaiki transportasi umum, seseorang dapat menempelkan kartu uang elektronik pada mesin pembaca. Pembayaran berlangsung tanpa menyerahkan uang kertas atau uang logam."
            )}

            <h3>APA ITU UANG ELEKTRONIK?</h3>

            <div class="body-copy">
                <p>
                    Uang elektronik adalah alat pembayaran
                    yang nilai uangnya disimpan secara elektronik.
                    Pengguna terlebih dahulu menyetorkan sejumlah
                    dana kepada penerbit, kemudian menggunakan
                    nilai tersebut untuk melakukan pembayaran.
                </p>

                <p>
                    Uang elektronik dapat berbentuk kartu
                    atau media lain yang menyimpan nilai uang
                    secara elektronik.
                </p>
            </div>

            <h3>CONTOH PRODUK UANG ELEKTRONIK</h3>

            ${materialTable(
                ["PRODUK", "PENERBIT", "PENGGUNAAN"],
                [
                    [
                        "Mandiri e-money",
                        "Bank Mandiri",
                        "Pembayaran transportasi, tol, dan transaksi tertentu."
                    ],
                    [
                        "Flazz",
                        "BCA",
                        "Pembayaran pada berbagai merchant dan layanan tertentu."
                    ],
                    [
                        "TapCash",
                        "BNI",
                        "Pembayaran transportasi dan transaksi tertentu."
                    ],
                    [
                        "BRIZZI",
                        "BRI",
                        "Pembayaran transportasi, tol, dan merchant tertentu."
                    ]
                ]
            )}

            <h3>BAGAIMANA UANG ELEKTRONIK DIGUNAKAN?</h3>

            <div class="content-grid">

                ${materialCard(
                    "01 / TOP UP",
                    "Pengguna mengisi saldo melalui layanan yang disediakan penerbit atau mitranya.",
                    "orange"
                )}

                ${materialCard(
                    "02 / TRANSAKSI",
                    "Pengguna membayar dengan kartu atau media elektronik sesuai fasilitas yang tersedia.",
                    "teal"
                )}

                ${materialCard(
                    "03 / SALDO BERKURANG",
                    "Nilai uang elektronik berkurang sesuai jumlah transaksi yang dilakukan.",
                    ""
                )}

                ${materialCard(
                    "04 / PERIKSA SALDO",
                    "Pengguna memeriksa sisa saldo agar dapat merencanakan transaksi berikutnya.",
                    "dark"
                )}

            </div>

            <h3>UANG ELEKTRONIK DAN DOMPET DIGITAL</h3>

            <p class="body-copy">
                Istilah uang elektronik dan dompet digital
                sering digunakan dalam kehidupan sehari-hari.
                Namun, keduanya tidak selalu sama. Uang elektronik
                merupakan instrumen pembayaran dengan nilai
                uang yang disimpan secara elektronik.
                Dompet digital merupakan layanan atau aplikasi
                yang dapat digunakan untuk menyimpan informasi
                pembayaran dan mengakses berbagai layanan transaksi.
            </p>

            ${factBox(
                "JANGAN SEMBARANGAN MEMBAGIKAN KODE",
                "Jangan pernah memberikan PIN, kata sandi, atau kode OTP kepada orang lain. Periksa nama penerima dan jumlah pembayaran sebelum menyelesaikan transaksi."
            )}

            ${analysisBox(
                "HITUNG DENGAN CERMAT",
                "Saldo uang elektronik seseorang adalah Rp100.000. Ia menggunakannya untuk membayar transportasi sebesar Rp18.000 dan membeli makanan sebesar Rp27.000. Berapa saldo yang tersisa?"
            )}

            ${pageNumber(15, "ELECTRONIC MONEY")}

        </section>
    `;
}


/* =========================================
   17. HALAMAN 16: LITERASI KEUANGAN
========================================= */

function renderFinancialLiteracy() {

    return `
        <section class="magazine-page">

            ${pageHeader("07 / FINANCIAL LITERACY")}

            ${sectionLabel("KETERAMPILAN MENGELOLA KEUANGAN")}

            <h1 class="page-title">
                Bukan Sekadar<br>
                Punya <span>Uang.</span>
            </h1>

            <p class="page-subtitle">
                Memiliki uang belum tentu berarti mampu
                mengelolanya. Literasi keuangan membantu
                seseorang mengambil keputusan keuangan
                secara lebih bijak.
            </p>

            <h3>APA ITU LITERASI KEUANGAN?</h3>

            <div class="body-copy">
                <p>
                    Literasi keuangan adalah pengetahuan,
                    keterampilan, dan keyakinan yang memengaruhi
                    sikap serta perilaku seseorang dalam
                    meningkatkan kualitas pengambilan keputusan
                    dan pengelolaan keuangan untuk mencapai
                    kesejahteraan.
                </p>
            </div>

            <div class="visual-panel">
                <h3>Empat unsur penting</h3>
                <p>
                    Pengetahuan keuangan • Keterampilan keuangan
                    • Sikap keuangan • Perilaku keuangan
                </p>
            </div>

            <h3>CAKUPAN LITERASI KEUANGAN</h3>

            ${materialTable(
                ["ASPEK", "PENJELASAN", "CONTOH"],
                [
                    [
                        "Pengetahuan",
                        "Memahami konsep dan produk keuangan.",
                        "Mengetahui perbedaan tabungan dan pinjaman."
                    ],
                    [
                        "Keterampilan",
                        "Mampu menggunakan pengetahuan untuk mengelola uang.",
                        "Membuat anggaran pengeluaran."
                    ],
                    [
                        "Sikap",
                        "Memiliki pertimbangan dan keyakinan dalam mengambil keputusan.",
                        "Tidak mudah tergoda membeli barang yang tidak diperlukan."
                    ],
                    [
                        "Perilaku",
                        "Melakukan tindakan keuangan yang bertanggung jawab.",
                        "Menabung secara teratur dan membayar kewajiban tepat waktu."
                    ]
                ]
            )}

            <h3>BAGAIMANA KONDISI LITERASI KEUANGAN INDONESIA?</h3>

            <div class="body-copy">
                <p>
                    Tingkat literasi keuangan masyarakat Indonesia
                    diukur melalui Survei Nasional Literasi dan
                    Inklusi Keuangan (SNLIK) yang dilakukan
                    oleh OJK bersama lembaga terkait.
                </p>

                <p>
                    Hasil survei digunakan untuk melihat
                    pemahaman dan kemampuan masyarakat dalam
                    memanfaatkan layanan keuangan. Tingkat
                    literasi dan inklusi keuangan merupakan
                    dua ukuran berbeda: memahami layanan
                    keuangan tidak selalu berarti sudah
                    menggunakannya.
                </p>
            </div>

            <h3>KEBIASAAN KEUANGAN YANG SEHAT</h3>

            ${materialList([
                "Membedakan kebutuhan dan keinginan.",
                "Membuat rencana penggunaan uang.",
                "Menyisihkan sebagian uang untuk ditabung.",
                "Memahami risiko sebelum meminjam atau berinvestasi.",
                "Memeriksa keamanan layanan keuangan digital.",
                "Berhati-hati terhadap penawaran yang menjanjikan keuntungan tidak masuk akal."
            ])}

            ${factBox(
                "LITERASI KEUANGAN BUKAN TENTANG MENJADI KAYA",
                "Intinya adalah mampu membuat keputusan yang masuk akal, memahami risiko, dan menggunakan sumber daya keuangan sesuai kebutuhan."
            )}

            ${analysisBox(
                "PILIHAN KECIL, DAMPAK BESAR",
                "Kamu menerima uang saku mingguan. Sebagian ingin digunakan untuk jajan, sebagian untuk membeli perlengkapan sekolah, dan sebagian lagi ingin ditabung. Bagaimana cara membagi uang tersebut agar kebutuhan tetap terpenuhi?"
            )}

            ${pageNumber(16, "FINANCIAL LITERACY")}

        </section>
    `;
}


/* =========================================
   18. HALAMAN 17: PETA KONSEP
========================================= */

function renderConceptMap() {

    return `
        <section class="magazine-page">

            ${pageHeader("08 / REVIEW")}

            ${sectionLabel("MERANGKUM PERJALANAN BELAJAR")}

            <h1 class="page-title">
                Hubungkan<br>
                Semua <span>Gagasan.</span>
            </h1>

            <p class="page-subtitle">
                Materi IPS tidak berdiri sendiri. Perubahan
                masyarakat, teknologi, ekonomi, dan kehidupan
                sosial saling berhubungan.
            </p>

            <div class="visual-panel">
                <h2 style="font-family:'Playfair Display',serif;font-size:30px;">
                    PERUBAHAN MASYARAKAT
                </h2>
                <p>
                    Perkembangan ilmu pengetahuan, teknologi,
                    dan hubungan antarruang mendorong perubahan
                    dalam kehidupan manusia.
                </p>
            </div>

            <div class="content-grid">

                ${materialCard(
                    "PERUBAHAN SOSIAL",
                    "Perubahan dalam pola kehidupan, hubungan, nilai, dan lembaga sosial masyarakat.",
                    "orange"
                )}

                ${materialCard(
                    "MODERNISASI",
                    "Perubahan menuju cara berpikir dan cara kerja yang lebih rasional, terencana, dan didukung perkembangan teknologi.",
                    "teal"
                )}

                ${materialCard(
                    "GLOBALISASI",
                    "Meningkatnya hubungan dan ketergantungan antarmasyarakat serta antarnegara.",
                    ""
                )}

                ${materialCard(
                    "KEARIFAN LOKAL",
                    "Pengetahuan dan nilai masyarakat setempat yang diwariskan antargenerasi.",
                    "dark"
                )}

                ${materialCard(
                    "LEMBAGA KEUANGAN",
                    "Lembaga yang menyediakan layanan penghimpunan, penyaluran, dan pengelolaan dana.",
                    "orange"
                )}

                ${materialCard(
                    "LITERASI KEUANGAN",
                    "Kemampuan memahami dan mengelola keuangan untuk mengambil keputusan yang bertanggung jawab.",
                    "teal"
                )}

            </div>

            <h3>ISTILAH PENTING</h3>

            ${materialTable(
                ["ISTILAH", "MAKNA SINGKAT"],
                [
                    ["Evolusi", "Perubahan yang berlangsung relatif lambat."],
                    ["Revolusi", "Perubahan yang berlangsung relatif cepat dan mendasar."],
                    ["Modernisasi", "Proses perubahan menuju kehidupan yang lebih modern."],
                    ["Globalisasi", "Meningkatnya hubungan dan ketergantungan antarnegara."],
                    ["Kearifan lokal", "Pengetahuan dan nilai yang berkembang dalam masyarakat setempat."],
                    ["Uang kartal", "Uang kertas dan logam yang digunakan dalam transaksi."],
                    ["Uang giral", "Simpanan dalam rekening bank yang dapat digunakan untuk pembayaran."],
                    ["OJK", "Lembaga yang mengatur dan mengawasi sektor jasa keuangan."],
                    ["Uang elektronik", "Instrumen pembayaran dengan nilai uang yang disimpan secara elektronik."],
                    ["Literasi keuangan", "Pengetahuan, keterampilan, sikap, dan perilaku dalam mengelola keuangan."]
                ]
            )}

            ${factBox(
                "INGAT HUBUNGANNYA",
                "Teknologi dapat mempercepat globalisasi. Globalisasi dapat mendorong perubahan sosial. Di tengah perubahan tersebut, masyarakat tetap perlu menjaga kearifan lokal dan meningkatkan kemampuan mengelola keuangan."
            )}

            ${pageNumber(17, "REVIEW")}

        </section>
    `;
}


/* =========================================
   19. HALAMAN 18: LATIHAN PEMAHAMAN
========================================= */

function renderPractice() {

    const questions = [
        {
            q: "Perubahan masyarakat dari penggunaan surat menjadi pesan instan merupakan contoh perubahan sosial dalam bidang ...",
            options: [
                "Komunikasi",
                "Pertanian",
                "Kependudukan",
                "Pertambangan"
            ],
            answer: 0
        },
        {
            q: "Perubahan yang berlangsung cepat dan membawa perubahan mendasar disebut ...",
            options: [
                "Evolusi",
                "Revolusi",
                "Adaptasi",
                "Tradisi"
            ],
            answer: 1
        },
        {
            q: "Salah satu faktor internal penyebab perubahan sosial adalah ...",
            options: [
                "Bencana alam",
                "Peperangan antarnegara",
                "Penemuan baru",
                "Masuknya budaya asing"
            ],
            answer: 2
        },
        {
            q: "Sikap masyarakat modern yang tepat ketika menerima informasi baru adalah ...",
            options: [
                "Langsung mempercayainya",
                "Menolaknya tanpa membaca",
                "Menyebarkannya secepat mungkin",
                "Memeriksa kebenaran informasi"
            ],
            answer: 3
        },
        {
            q: "Sasi di beberapa wilayah Indonesia merupakan kearifan lokal yang berkaitan dengan ...",
            options: [
                "Pengaturan pemanfaatan sumber daya alam",
                "Perdagangan mata uang asing",
                "Pembangunan pusat perbelanjaan",
                "Penggunaan teknologi komunikasi"
            ],
            answer: 0
        },
        {
            q: "Uang yang berupa simpanan dalam rekening bank dan dapat digunakan untuk pembayaran disebut ...",
            options: [
                "Uang kartal",
                "Uang giral",
                "Uang logam",
                "Uang komoditas"
            ],
            answer: 1
        },
        {
            q: "Lembaga yang memiliki tugas mengatur dan mengawasi sektor jasa keuangan di Indonesia adalah ...",
            options: [
                "BPS",
                "Kementerian Pendidikan",
                "OJK",
                "BMKG"
            ],
            answer: 2
        },
        {
            q: "Salah satu tindakan bijak menggunakan media sosial adalah ...",
            options: [
                "Membagikan semua informasi yang diterima",
                "Menyebarkan data pribadi teman",
                "Menghina orang yang berbeda pendapat",
                "Memeriksa informasi sebelum membagikannya"
            ],
            answer: 3
        },
        {
            q: "Uang elektronik merupakan alat pembayaran yang nilai uangnya ...",
            options: [
                "Disimpan secara elektronik",
                "Selalu berbentuk uang kertas",
                "Hanya dapat digunakan di luar negeri",
                "Tidak memerlukan dana sebelumnya"
            ],
            answer: 0
        },
        {
            q: "Seseorang membuat anggaran, membedakan kebutuhan dan keinginan, serta menabung secara teratur. Tindakan tersebut menunjukkan ...",
            options: [
                "Konsumsi berlebihan",
                "Literasi keuangan",
                "Globalisasi budaya",
                "Perubahan revolusioner"
            ],
            answer: 1
        }
    ];

    return `
        <section class="magazine-page">

            ${pageHeader("09 / FINAL CHECK")}

            ${sectionLabel("UJI PEMAHAMAN")}

            <h1 class="page-title">
                Seberapa Jauh<br>
                Kamu <span>Memahami?</span>
            </h1>

            <p class="page-subtitle">
                Sepuluh pertanyaan untuk memeriksa kembali
                pemahamanmu terhadap materi ARUS!.
                Bacalah setiap soal dengan cermat.
            </p>

            <div class="visual-panel">
                <h3>PETUNJUK PENGERJAAN</h3>
                <p>
                    Pilih satu jawaban yang paling tepat.
                    Perhatikan kata kunci dalam setiap soal.
                    Jangan terburu-buru memilih jawaban.
                </p>
            </div>

            <div class="practice-list">

                ${questions.map((item, index) => `
                    <div class="question-card">

                        <div class="question-number">
                            SOAL ${String(index + 1).padStart(2, "0")}
                        </div>

                        <p class="question-text">
                            ${item.q}
                        </p>

                        <div class="question-options">
                            ${item.options.map((option, optionIndex) => `
                                <div class="question-option">
                                    <b>${String.fromCharCode(65 + optionIndex)}.</b>
                                    ${option}
                                </div>
                            `).join("")}
                        </div>

                    </div>
                `).join("")}

            </div>

            ${factBox(
                "SELESAI MEMBACA BUKAN BERARTI SELESAI BELAJAR",
                "Cobalah menjelaskan kembali materi dengan bahasamu sendiri. Jika masih ada bagian yang membingungkan, buka kembali halaman yang membahas topik tersebut."
            )}

            <div class="editorial-quote">
                "Memahami perubahan berarti mampu membaca keadaan, menilai pilihan, dan menentukan sikap."
            </div>

            ${pageNumber(18, "FINAL CHECK")}

        </section>
    `;
}



/* =========================================
   20. MENAMPILKAN SELURUH HALAMAN ARUS!
========================================= */

function renderMagazine() {

    magazine.innerHTML = [

        renderCover(),
        renderContents(),

        // PERUBAHAN SOSIAL
        renderSocialChange(),
        renderChangeForms(),
        renderChangeFactors(),
        renderChangeImpacts(),

        // MODERNISASI
        renderModernization(),
        renderModernizationImpacts(),

        // GLOBALISASI DAN KEARIFAN LOKAL
        renderGlobalization(),
        renderLocalWisdom(),

        // UANG DAN LEMBAGA KEUANGAN
        renderMoney(),
        renderFinancialInstitutions(),
        renderOJKandLKBB(),

        // MASYARAKAT DIGITAL
        renderNetworkSociety(),
        renderElectronicMoney(),

        // LITERASI KEUANGAN
        renderFinancialLiteracy(),

        // PENUTUP DAN LATIHAN
        renderConceptMap(),
        renderPractice()

    ].join("");

}

// TAMPILKAN MAJALAH
renderMagazine();

// TOMBOL SIMPAN PDF
document.getElementById("print-button")
    ?.addEventListener("click", () => {
        window.print();
    });

