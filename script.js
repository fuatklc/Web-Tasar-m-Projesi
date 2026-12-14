var kumaslar = [
    {
        kod: "MRM-101",
        ad: "Penye Süprem",
        kategori: "Süprem",
        ozellik: "%100 pamuk · yumuşak yüzey",
        gramaj: 160,
        en: "180 cm",
        resim: "images/penye-suprem.jpg"
    },
    {
        kod: "MRM-108",
        ad: "Likralı Süprem",
        kategori: "Süprem",
        ozellik: "Pamuk / elastan karışımı",
        gramaj: 220,
        en: "185 cm",
        resim: "images/likrali-suprem.jpg"
    },
    {
        kod: "MRM-201",
        ad: "Şardonlu Üç İplik",
        kategori: "Üç iplik",
        ozellik: "Tok yapı · sıcak tutan yüzey",
        gramaj: 330,
        en: "190 cm",
        resim: "images/sardonlu-uc-iplik.jpg"
    },
    {
        kod: "MRM-204",
        ad: "Klasik Üç İplik",
        kategori: "Üç iplik",
        ozellik: "Günlük giyim için dengeli yapı",
        gramaj: 300,
        en: "185 cm",
        resim: "images/klasik-uc-iplik.jpg"
    },
    {
        kod: "MRM-302",
        ad: "Likralı Ribana",
        kategori: "Ribana",
        ozellik: "Esnek yapı · manşet ve yaka",
        gramaj: 250,
        en: "145 cm tüp",
        resim: "images/likrali-ribana.jpg"
    },
    {
        kod: "MRM-309",
        ad: "Fitilli Ribana",
        kategori: "Ribana",
        ozellik: "Belirgin fitil dokusu",
        gramaj: 190,
        en: "155 cm",
        resim: "images/fitilli-ribana.jpg"
    },
    {
        kod: "MRM-401",
        ad: "Çift Plaka İnterlok",
        kategori: "İnterlok",
        ozellik: "Düzgün yüzey · tok tutum",
        gramaj: 215,
        en: "175 cm",
        resim: "images/cift-plaka-interlok.jpg"
    },
    {
        kod: "MRM-501",
        ad: "Pike Örgü",
        kategori: "Süprem",
        ozellik: "Dokulu yüzey · nefes alan yapı",
        gramaj: 220,
        en: "185 cm",
        resim: "images/pike-orgu.jpg"
    }
];

var secilenKategori = "all";
var sepet = [];

function sepetiYukle() {
    var kayitli = localStorage.getItem("marmaraSepet");
    if (kayitli) {
        try {
            sepet = JSON.parse(kayitli);
        } catch (e) {
            sepet = [];
        }
    }
    sepetSayacGuncelle();
    secilenListesiniYaz();
}

function sepetiKaydet() {
    localStorage.setItem("marmaraSepet", JSON.stringify(sepet));
    sepetSayacGuncelle();
    secilenListesiniYaz();
}

function sepetSayacGuncelle() {
    var sayac = document.getElementById("sepetSayac");
    if (sayac) {
        sayac.innerText = sepet.length;
    }
}

function secilenListesiniYaz() {
    var kutu = document.getElementById("secilenKumaslarOzeti");
    if (!kutu) return;

    if (sepet.length === 0) {
        kutu.innerHTML = "Seçili kumaş bulunmuyor. Katalog sayfasından kumaş ekleyebilirsiniz.";
    } else {
        kutu.innerHTML = "<strong>Seçilen Kumaş Kodları:</strong> " + sepet.join(", ");
    }
}

function urunleriListele() {
    var liste = document.getElementById("urunListesi");
    if (!liste) return;

    liste.innerHTML = "";

    for (var i = 0; i < kumaslar.length; i++) {
        var item = kumaslar[i];

        if (secilenKategori !== "all" && item.kategori !== secilenKategori) {
            continue;
        }

        var sepetteMi = sepet.indexOf(item.kod) !== -1;
        var butonYazi = sepetteMi ? "✓ Seçildi" : "+ Projeme Ekle";
        var butonSinif = sepetteMi ? "sepete-ekle-btn secildi" : "sepete-ekle-btn";

        var kartHTML =
            '<div class="urun-kart">' +
                '<div class="urun-resim">' +
                    '<img src="' + item.resim + '" alt="' + item.ad + '">' +
                    '<span class="kategori-rozet">' + item.kategori + '</span>' +
                '</div>' +
                '<div class="urun-icerik">' +
                    '<span class="urun-kod">' + item.kod + '</span>' +
                    '<h3>' + item.ad + '</h3>' +
                    '<p class="urun-aciklama">' + item.ozellik + '</p>' +
                    '<div class="urun-ozellikler">' +
                        '<span><strong>' + item.gramaj + '</strong> g/m²</span>' +
                        '<span><strong>' + item.en + '</strong></span>' +
                    '</div>' +
                    '<button class="' + butonSinif + '" onclick="sepetGuncelle(\'' + item.kod + '\')">' + butonYazi + '</button>' +
                '</div>' +
            '</div>';

        liste.innerHTML += kartHTML;
    }
}

function kategoriSec(kategori, buton) {
    secilenKategori = kategori;

    var butonlar = document.querySelectorAll(".filtre-btn");
    for (var i = 0; i < butonlar.length; i++) {
        butonlar[i].classList.remove("aktif");
    }
    buton.classList.add("aktif");

    urunleriListele();
}

function sepetGuncelle(kod) {
    var sira = sepet.indexOf(kod);
    if (sira === -1) {
        sepet.push(kod);
    } else {
        sepet.splice(sira, 1);
    }

    sepetiKaydet();
    urunleriListele();
}

function metrajHesapla() {
    var gramajInput = document.getElementById("gramaj");
    var sonucAlani = document.getElementById("sonucMetre");
    if (!gramajInput || !sonucAlani) return;

    var gramaj = parseFloat(gramajInput.value);
    var en = parseFloat(document.getElementById("en").value);
    var kilo = parseFloat(document.getElementById("kilo").value);

    if (gramaj > 0 && en > 0 && kilo > 0) {
        var metre = (kilo * 1000) / (gramaj * (en / 100));
        sonucAlani.innerText = metre.toFixed(2).replace(".", ",") + " m";
    } else {
        sonucAlani.innerText = "-";
    }
}

function menuyuAcKapa() {
    var menu = document.getElementById("menuLinkleri");
    menu.classList.toggle("acik");
}

function iletisimKontrolVeGonder(event) {
    event.preventDefault();

    var ad = document.getElementById("adSoyad").value.trim();
    var telefon = document.getElementById("telefon").value.trim();
    var eposta = document.getElementById("eposta").value.trim();
    var kurum = document.getElementById("kurum").value.trim();
    var konu = document.getElementById("konu").value;
    var mesaj = document.getElementById("mesaj").value.trim();
    var onay = document.getElementById("onayKutusu").checked;

    var uyariKutusu = document.getElementById("uyariKutusu");
    var basariKutusu = document.getElementById("basariKutusu");
    var hatalar = [];

    var kelimeler = ad.split(/\s+/).filter(function(parca) {
        return parca.length >= 2;
    });
    if (ad.length < 4 || kelimeler.length < 2) {
        hatalar.push("Lütfen adınızı ve soyadınızı birlikte giriniz (en az 2 kelime).");
    }

    var sadeceRakam = telefon.replace(/[^0-9]/g, "");
    if (sadeceRakam.length < 10) {
        hatalar.push("Lütfen en az 10 haneli geçerli bir telefon numarası giriniz.");
    }

    var epostaKurali = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!epostaKurali.test(eposta)) {
        hatalar.push("Lütfen geçerli bir e-posta adresi giriniz (örn: ad@firma.com).");
    }

    if (!onay) {
        hatalar.push("Lütfen iletişim bilgilerinizin işlenmesine onay veriniz.");
    }

    basariKutusu.style.display = "none";

    if (hatalar.length > 0) {
        var listeHTML = "<strong>Lütfen aşağıdaki eksikleri düzeltin:</strong><ul>";
        for (var i = 0; i < hatalar.length; i++) {
            listeHTML += "<li>" + hatalar[i] + "</li>";
        }
        listeHTML += "</ul>";

        uyariKutusu.innerHTML = listeHTML;
        uyariKutusu.style.display = "block";
        return;
    }

    uyariKutusu.style.display = "none";
    var secilenler = sepet.length > 0 ? sepet.join(", ") : "Seçili kumaş yok";

    basariKutusu.innerHTML = "Bilgileriniz kontrol edildi. Seçilen kumaşlar (" + secilenler + ") ile e-posta taslağı hazırlanıyor...";
    basariKutusu.style.display = "block";

    var icerik = "Ad Soyad: " + ad + "\n" +
                 "Telefon: " + telefon + "\n" +
                 "E-posta: " + eposta + "\n" +
                 "Firma / Kurum: " + (kurum || "-") + "\n" +
                 "Konu: " + konu + "\n" +
                 "Seçilen Kumaşlar: " + secilenler + "\n\n" +
                 (mesaj || "Mesaj yazılmadı.");

    window.location.href = "mailto:info@marmaraorme.com?subject=" + encodeURIComponent("Teklif / İletişim: " + konu) + "&body=" + encodeURIComponent(icerik);
}

var yilAlani = document.getElementById("yil");
if (yilAlani) {
    yilAlani.innerText = new Date().getFullYear();
}

sepetiYukle();
urunleriListele();
metrajHesapla();
