const dataToga = {
    "keji-beling": {
        nama: "Keji Beling",
        latin: "Strobilanthes crispa",
        gambar: "assets/img/kejibeling-ungu.jpg",
        deskripsi: [
            "Daun keji beling atau yang dikenal dengan nama ilmiah Strobilanthes Crispus merupakan daun yang mudah dijumpai di Indonesia. Daun ini umumnya dijadikan sebagai pembatas kebun atau pagar untuk rumah.",
            "Namun, tak hanya menarik untuk dijadikan sebagai hiasan, daun keji beling ini juga diduga kuat memiliki berbagai manfaat kesehatan untuk tubuh. Sebab, daun ini mengandung berbagai senyawa kimia aktif yang dapat dijadikan sebagai obat herbal, dan nutrisi penting. Misalnya seperti vitamin C, vitamin B1, vitamin B2 dan asam galat."
        ],
        manfaat: [
            "Membantu mengatasi kencing batu",
            "Mencegah radikal bebas",
            "Membantu mengatasi diabetes melitus",
            "Membantu mengobati wasir",
            "Sumber Antioksidan",
            "Melancarkan Sistem Pencernaan"
        ]
    },

    "kencur": {
        nama: "Kencur",
        latin: "Kaempferia galanga",
        gambar: "assets/img/kencur.jpeg",
        deskripsi: [
            "Kencur (Kaempferia galanga) adalah tanaman herbal yang termasuk dalam keluarga jahe (Zingiberaceae) dan sering digunakan sebagai bumbu masakan serta obat tradisional di Asia Tenggara, khususnya di Indonesia. Kencur memiliki rimpang (akar) yang aromatik, berwarna cokelat di luar dan putih di dalam, dengan rasa yang pedas namun sedikit manis.",
            "Aromanya khas dan lebih ringan dibandingkan jahe atau lengkuas. Kencur sering dijadikan bahan utama dalam pembuatan jamu tradisional seperti beras kencur."
        ],
        manfaat: [
            "Meredakan Batuk dan Pilek",
            "Meningkatkan Nafsu Makan",
            "Mengatasi Masalah Pencernaan",
            "Mengurangi Nyeri dan Peradangan",
            "Antimikroba Alami",
            "Meningkatkan Energi dan Stamina",
            "Menjaga Kesehatan Kulit"
        ]
    },
};


const params = new URLSearchParams(window.location.search);
const tanaman = params.get("tanaman");

if (dataToga[tanaman]) {
    document.getElementById("namaTanaman").innerText = dataToga[tanaman].nama;
    document.getElementById("latinTanaman").innerText = dataToga[tanaman].latin;
    document.getElementById("gambarTanaman").src = dataToga[tanaman].gambar;
    const deskripsiContainer = document.getElementById("deskripsiTanaman");
    deskripsiContainer.innerHTML = "";

    dataToga[tanaman].deskripsi.forEach(paragraf => {
        const p = document.createElement("p");
        p.textContent = paragraf;
        deskripsiContainer.appendChild(p);
    });

    const manfaatList = document.getElementById("manfaatTanaman");
    dataToga[tanaman].manfaat.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        manfaatList.appendChild(li);
    });
}

function goBack() {
    window.history.back();
}
