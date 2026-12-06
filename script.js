
function mulaBelajar() {
    document.getElementById("paparan").innerHTML = `
        <h2>Selamat Datang ke FALAKKU!</h2>
        <p>Jom kenali ilmu falak dan astronomi. Pilih topik di bawah untuk mula belajar.</p>
    `;

    document.getElementById("paparan").scrollIntoView({
        behavior: "smooth"
    });
}

function bukaTopik(topik) {
    const kandungan = {
               "Pengenalan Ilmu Falak": `
            <h2>🌌 Pengenalan Ilmu Falak</h2>

            <div class="fasa-card">
                <h3>1. Maksud Ilmu Falak</h3>
                <p>Ilmu falak ialah ilmu yang mengkaji kedudukan, pergerakan dan fenomena benda-benda langit seperti Matahari, Bulan dan bintang.</p>
            </div>

            <div class="fasa-card">
                <h3>2. Ilmu Falak dalam al-Quran</h3>
                <p>Allah SWT berfirman dalam Surah Yasin, ayat 40:</p>
                <p dir="rtl" style="font-size:22px; line-height:2;">
                لَا الشَّمْسُ يَنْبَغِي لَهَا أَنْ تُدْرِكَ الْقَمَرَ وَلَا اللَّيْلُ سَابِقُ النَّهَارِ ۚ وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ
                </p>
                <p>Maksudnya: Matahari tidak mudah baginya mengejar Bulan dan malam pula tidak dapat mendahului siang. Masing-masing beredar pada orbitnya.</p>
            </div>

            <div class="fasa-card">
                <h3>3. Kepentingan Ilmu Falak</h3>
                <ul>
                    <li>Menentukan waktu solat.</li>
                    <li>Menentukan arah kiblat.</li>
                    <li>Menentukan awal bulan Hijri.</li>
                    <li>Membantu memahami fenomena gerhana.</li>
                </ul>
            </div>
        `,


        
"Fasa Bulan": `
    <h2>🌙 Fasa-fasa Bulan</h2>
    <p>Bulan mempunyai lapan fasa utama sepanjang kitaran kira-kira 29.5 hari.</p>

    <div class="fasa-grid">
        <div class="fasa-card">
            <div class="bulan">🌑</div>
            <h3>1. Anak Bulan</h3>
            <p>Bulan hampir tidak kelihatan dari bumi.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">🌒</div>
            <h3>2. Hilal Awal</h3>
            <p>Bulan kelihatan sebagai sabit nipis.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">🌓</div>
            <h3>3. Suku Pertama</h3>
            <p>Separuh bulan kelihatan bercahaya.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">🌔</div>
            <h3>4. Hampir Purnama</h3>
            <p>Bahagian bercahaya semakin bertambah.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">🌕</div>
            <h3>5. Purnama</h3>
            <p>Bulan kelihatan bulat sepenuhnya.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">🌖</div>
            <h3>6. Hampir Akhir</h3>
            <p>Bahagian bercahaya mula berkurangan.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">🌗</div>
            <h3>7. Suku Akhir</h3>
            <p>Separuh bulan kelihatan bercahaya.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">🌘</div>
            <h3>8. Sabit Akhir</h3>
            <p>Bulan kelihatan sebagai sabit nipis sebelum anak bulan.</p>
        </div>
    </div>
`,

       
"Gerhana": `
    <h2>🌘 Fenomena Gerhana</h2>
    <p>Gerhana berlaku apabila Matahari, Bumi dan Bulan berada pada kedudukan tertentu sehingga cahaya Matahari terlindung.</p>

    <div class="fasa-grid">
        <div class="fasa-card">
            <div class="bulan">☀️ 🌑 🌍</div>
            <h3>Gerhana Matahari</h3>
            <p>Bulan berada di antara Matahari dengan Bumi dan menghalang cahaya Matahari.</p>
        </div>

        <div class="fasa-card">
            <div class="bulan">☀️ 🌍 🌕</div>
            <h3>Gerhana Bulan</h3>
            <p>Bumi berada di antara Matahari dengan Bulan sehingga bayang-bayang Bumi jatuh pada Bulan.</p>
        </div>
    </div>

    <h3 style="color:#e9c46a;">Fakta Menarik</h3>
    <p>Gerhana Matahari berlaku ketika anak bulan, manakala gerhana Bulan berlaku ketika bulan purnama.</p>
`,



        
"Arah Kiblat": `
    <h2>🕋 Arah Kiblat</h2>

    <div class="fasa-card">
        <h3>1. Maksud Arah Kiblat</h3>
        <p>Arah kiblat ialah arah menuju Kaabah di Masjidil Haram, Makkah yang wajib dihadapi oleh umat Islam ketika menunaikan solat.</p>
    </div>

    <div class="fasa-card">
        <h3>2. Kepentingan Menghadap Kiblat</h3>
        <p>Menghadap kiblat merupakan salah satu syarat sah solat. Penentuan arah kiblat yang tepat penting bagi memastikan umat Islam menunaikan solat mengikut ketetapan syarak.</p>
    </div>

    <div class="fasa-card">
        <h3>3. Kaedah Menentukan Arah Kiblat</h3>
        <ul>
            <li>Menggunakan kompas kiblat.</li>
            <li>Menggunakan aplikasi penentu arah kiblat.</li>
            <li>Menggunakan kaedah cerapan matahari ketika peristiwa istiwa' matahari di atas Kaabah.</li>
        </ul>
    </div>

    <div class="fasa-card">
        <h3>4. Hubungan dengan Ilmu Falak</h3>
        <p>Ilmu falak membantu menentukan arah kiblat melalui pengiraan kedudukan geografi sesuatu tempat dan kedudukan Kaabah di Makkah.</p>
    </div>
`,


        
"Pergerakan Matahari": `
    <h2>☀️ Pergerakan Matahari</h2>

    <div class="fasa-card">
        <h3>1. Pengenalan</h3>
        <p>Matahari merupakan bintang yang menjadi pusat Sistem Suria. Pergerakan ketara Matahari dari timur ke barat berlaku disebabkan putaran Bumi pada paksinya.</p>
    </div>

    <div class="fasa-card">
        <h3>2. Pergerakan Ketara Matahari</h3>
        <p>Matahari kelihatan terbit di sebelah timur dan terbenam di sebelah barat. Kedudukan Matahari berubah sepanjang hari sehingga menghasilkan waktu pagi, tengah hari dan petang.</p>
    </div>

    <div class="fasa-card">
        <h3>3. Kepentingan dalam Ilmu Falak</h3>
        <ul>
            <li>Menentukan waktu terbit dan terbenam Matahari.</li>
            <li>Membantu menentukan waktu solat.</li>
            <li>Menentukan waktu syuruk dan zawal.</li>
            <li>Membantu memahami perubahan panjang siang dan malam.</li>
        </ul>
    </div>

    <div class="fasa-card">
        <h3>4. Hubungan dengan Kehidupan</h3>
        <p>Pengetahuan tentang kedudukan Matahari membantu umat Islam mengetahui perubahan waktu harian dan melaksanakan ibadah mengikut waktunya.</p>
    </div>
`,


       
"Kalendar Hijri": `
    <h2>🌙 Kalendar Hijri</h2>

    <div class="fasa-card">
        <h3>1. Maksud Kalendar Hijri</h3>
        <p>Kalendar Hijri ialah sistem kalendar Islam yang berasaskan peredaran Bulan mengelilingi Bumi. Kalendar ini mempunyai 12 bulan dalam satu tahun.</p>
    </div>

    <div class="fasa-card">
        <h3>2. Dua Belas Bulan Hijri</h3>
        <ol>
            <li>Muharam</li>
            <li>Safar</li>
            <li>Rabiulawal</li>
            <li>Rabiulakhir</li>
            <li>Jamadilawal</li>
            <li>Jamadilakhir</li>
            <li>Rejab</li>
            <li>Syaaban</li>
            <li>Ramadan</li>
            <li>Syawal</li>
            <li>Zulkaedah</li>
            <li>Zulhijjah</li>
        </ol>
    </div>

    <div class="fasa-card">
        <h3>3. Penentuan Awal Bulan Hijri</h3>
        <p>Penentuan awal bulan Hijri dilakukan melalui kaedah rukyah (melihat anak bulan) dan hisab (pengiraan falak). Kedua-dua kaedah ini membantu menentukan permulaan bulan dalam kalendar Islam.</p>
    </div>

    <div class="fasa-card">
        <h3>4. Kepentingan Kalendar Hijri</h3>
        <ul>
            <li>Menentukan permulaan Ramadan.</li>
            <li>Menentukan Hari Raya Aidilfitri dan Aidiladha.</li>
            <li>Menentukan tarikh ibadah haji.</li>
            <li>Mengenal pasti bulan-bulan penting dalam Islam.</li>
        </ul>
    </div>
`,

        
"Kuiz Falak": `
    <h2>📝 Kuiz Ilmu Falak</h2>
    <p>Uji pengetahuan anda melalui 5 soalan berikut!</p>

    <div class="fasa-card">
        <h3>Soalan 1</h3>
        <p>Apakah yang dikaji dalam ilmu falak?</p>
        <label><input type="radio" name="q1" value="a"> Tumbuh-tumbuhan</label><br>
        <label><input type="radio" name="q1" value="b"> Benda-benda langit</label><br>
        <label><input type="radio" name="q1" value="c"> Haiwan</label>
    </div>

    <div class="fasa-card">
        <h3>Soalan 2</h3>
        <p>Berapakah jumlah fasa utama Bulan?</p>
        <label><input type="radio" name="q2" value="a"> 5 fasa</label><br>
        <label><input type="radio" name="q2" value="b"> 6 fasa</label><br>
        <label><input type="radio" name="q2" value="c"> 8 fasa</label>
    </div>

    <div class="fasa-card">
        <h3>Soalan 3</h3>
        <p>Apakah yang menyebabkan berlakunya gerhana Bulan?</p>
        <label><input type="radio" name="q3" value="a"> Bumi berada di antara Matahari dan Bulan</label><br>
        <label><input type="radio" name="q3" value="b"> Bulan berada di antara Matahari dan Bumi</label><br>
        <label><input type="radio" name="q3" value="c"> Matahari berada di antara Bumi dan Bulan</label>
    </div>

    <div class="fasa-card">
        <h3>Soalan 4</h3>
        <p>Ke arah manakah umat Islam menghadap ketika solat?</p>
        <label><input type="radio" name="q4" value="a"> Timur</label><br>
        <label><input type="radio" name="q4" value="b"> Barat</label><br>
        <label><input type="radio" name="q4" value="c"> Kaabah</label>
    </div>

    <div class="fasa-card">
        <h3>Soalan 5</h3>
        <p>Apakah asas kepada Kalendar Hijri?</p>
        <label><input type="radio" name="q5" value="a"> Peredaran Bulan</label><br>
        <label><input type="radio" name="q5" value="b"> Peredaran Matahari</label><br>
        <label><input type="radio" name="q5" value="c"> Peredaran bintang</label>
    </div>

    <button onclick="semakKuiz()">Hantar Jawapan</button>
        <h3 id="keputusanKuiz"></h3>
`
    };

    document.getElementById("paparan").innerHTML =
        kandungan[topik] || "<p>Topik tidak dijumpai.</p>";

    document.getElementById("paparan").scrollIntoView({
        behavior: "smooth"
    });
}

function semakJawapan(jawapan) {
    const ruang = document.getElementById("jawapan");

    if (jawapan === "bulan") {
        ruang.innerHTML = "Tahniah! Jawapan awak betul. 🌙";
    } else {
        ruang.innerHTML = "Belum tepat. Cuba lagi!";
    }
}

function semakKuiz() {
    const jawapanBetul = {
        q1: "b",
        q2: "c",
        q3: "a",
        q4: "c",
        q5: "a"
    };

    let markah = 0;

    for (let soalan in jawapanBetul) {
        const pilihan = document.querySelector(
            'input[name="' + soalan + '"]:checked'
        );

        if (pilihan && pilihan.value === jawapanBetul[soalan]) {
            markah++;
        }
    }

    document.getElementById("keputusanKuiz").innerHTML =
        "Markah anda: " + markah + " / 5 🌟";
}

