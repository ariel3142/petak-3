const dataToga = {
    terong: {
        nama: "Keji Beling",
        latin: "Strobilanthes crispa",
        gambar: "assets/img/keji-beling.jpg",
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
