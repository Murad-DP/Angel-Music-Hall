// ================================
// MENYU SƏHİFƏSİNİN ƏSAS LOJİKASI
// Bu fayl yalnız müştəri tərəfdə (front-end) işləyir.
// Menyu kartlarının generasiyası, filtr funksiyası,
// mobil menyu (hamburger) və modal pəncərə burada idarə olunur.
// Admin paneli hazırda deaktivdir, məlumatlar lokal massivdən gəlir.
// ================================

// Ekranda göstəriləcək menyu elementləri üçün əsas massiv
let menuData = [];

// ================================
// KATEQORİYAYA GÖRƏ QRUPLAŞDIRILMIŞ MENYU MƏLUMATLARI
// Məntiqli struktur: hər kateqoriya üçün ayrıca massiv.
// YENİ YEMƏK ƏLAVƏ ETMƏK ÜÇÜN:
// 1) Uyğun kateqoriyanın içinə yeni obyekt əlavə et
// 2) SADECE name, price, desc, img yaz – id və category
//    avtomatik hesablanacaq, heç nəyi saymağa ehtiyac yoxdur.
// Məs: rawMenuData.Şirniyyat bölümünə yeni obyekt push et.
// ================================
const rawMenuData = {
    "Əsas": [
        { name: "Lülə", price: "7.00 ₼", desc: "Lülə kababı.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
        { name: "Tikə", price: "7.00 ₼", desc: "Tikə kababı.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq", price: "5.00 ₼", desc: "Toyuq kababı.", img: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80" },
        { name: "İçalat", price: "6.00 ₼", desc: "İçalat kababı.", img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80" },
        { name: "Tərəvəz", price: "1.00 ₼", desc: "Manqal tərəvəzi.", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80" },
        { name: "Külləmə", price: "0.50 ₼", desc: "Külləmə.", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80" }, { name: "Kənd Çolpası", price: "22.00 ₼", desc: "Sacda bişirilən kənd çolpası.", img: "https://images.unsplash.com/photo-1604908554165-5c2e54f2a2c8?auto=format&fit=crop&w=800&q=80" },
        { name: "Can Əti", price: "28.00 ₼", desc: "Sacda xüsusi hazırlanmış can əti.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80" },
        { name: "Qarışıq", price: "25.00 ₼", desc: "Qarışıq sac yeməyi (ət və tərəvəz).", img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80" },
        { name: "Quzu", price: "22.00 ₼", desc: "Quzu əti ilə sac yeməyi.", img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq", price: "18.00 ₼", desc: "Toyuq əti ilə sac yeməyi.", img: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80" },
        { name: "Tabaka", price: "16.00 ₼", desc: "Tabaka toyuğu.", img: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq Çığırtması", price: "16.00 ₼", desc: "Ənənəvi toyuq çığırtması.", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq (Qaymaqlı)", price: "7.00 ₼", desc: "Qaymaqlı sousda toyuq yeməyi.", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80" },
        { name: "Can Əti (Qaymaqlı)", price: "10.00 ₼", desc: "Qaymaqlı sousda can əti.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80" },
        { name: "Can Əti (Vişnəli)", price: "10.00 ₼", desc: "Vişnə sousu ilə can əti.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80" },
        { name: "Yarpaq Dolması", price: "5.00 ₼", desc: "Yarpaq dolması.", img: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=800&q=80" },
        { name: "Kələm Dolması", price: "5.00 ₼", desc: "Kələm dolması.", img: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=800&q=80" },
        { name: "Kükü", price: "4.00 ₼", desc: "Yaşıl kükü.", img: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=800&q=80" },
        { name: "Pomidor Yumurta", price: "4.00 ₼", desc: "Pomidor-yumurta yeməyi.", img: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?auto=format&fit=crop&w=800&q=80" },
        { name: "Kefli Beçə", price: "23.00 ₼", desc: "Xüsusi reseptli kefli beçə.", img: "https://images.unsplash.com/photo-1604908554165-5c2e54f2a2c8?auto=format&fit=crop&w=800&q=80" },
        { name: "Langet", price: "8.00 ₼", desc: "Dana ətindən langet.", img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80" },
        { name: "Tşonka", price: "7.00 ₼", desc: "Ev üsulu tşonka.", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80" },
        { name: "Şirəli Dana", price: "7.00 ₼", desc: "Şirəli dana əti.", img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80" },
        { name: "Salyanka", price: "7.00 ₼", desc: "Salyanka isti yeməyi.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80" },
        { name: "Piti", price: "8.00 ₼", desc: "Ənənəvi piti.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80" },
        { name: "Nar (Qovurma)", price: "9.00 ₼", desc: "Nar dənələri ilə qovurma.", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80" }
    ],
    "Sac Yeməkləri": [
        { name: "Kənd Çolpası", price: "22.00 ₼", desc: "Sacda bişirilən kənd çolpası.", img: "https://images.unsplash.com/photo-1604908554165-5c2e54f2a2c8?auto=format&fit=crop&w=800&q=80" },
        { name: "Can Əti", price: "28.00 ₼", desc: "Sacda xüsusi hazırlanmış can əti.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80" },
        { name: "Qarışıq", price: "25.00 ₼", desc: "Qarışıq sac yeməyi (ət və tərəvəz).", img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80" },
        { name: "Quzu", price: "22.00 ₼", desc: "Quzu əti ilə sac yeməyi.", img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq", price: "18.00 ₼", desc: "Toyuq əti ilə sac yeməyi.", img: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80" }
    ],
    "Kabablar": [
        { name: "Farel", price: "20.00 ₼", desc: "Manqalda bişirilmiş farel.", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80" },
        { name: "Basdırma", price: "9.00 ₼", desc: "Basdırma kababı.", img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80" },
        { name: "Antrikot", price: "8.00 ₼", desc: "Antrikot kababı.", img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80" },
        { name: "Xan Kababı", price: "8.00 ₼", desc: "Xan kababı.", img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80" },
        { name: "Lülə", price: "7.00 ₼", desc: "Lülə kababı.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
        { name: "Tikə", price: "7.00 ₼", desc: "Tikə kababı.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq", price: "5.00 ₼", desc: "Toyuq kababı.", img: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80" },
        { name: "İçalat", price: "6.00 ₼", desc: "İçalat kababı.", img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80" },
        { name: "Tərəvəz", price: "1.00 ₼", desc: "Manqal tərəvəzi.", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80" },
        { name: "Külləmə", price: "0.50 ₼", desc: "Külləmə.", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80" }
    ],
    "İsti Yeməklər": [
        { name: "Tabaka", price: "16.00 ₼", desc: "Tabaka toyuğu.", img: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq Çığırtması", price: "16.00 ₼", desc: "Ənənəvi toyuq çığırtması.", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80" },
        { name: "Toyuq (Qaymaqlı)", price: "7.00 ₼", desc: "Qaymaqlı sousda toyuq yeməyi.", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80" },
        { name: "Can Əti (Qaymaqlı)", price: "10.00 ₼", desc: "Qaymaqlı sousda can əti.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80" },
        { name: "Can Əti (Vişnəli)", price: "10.00 ₼", desc: "Vişnə sousu ilə can əti.", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80" },
        { name: "Yarpaq Dolması", price: "5.00 ₼", desc: "Yarpaq dolması.", img: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=800&q=80" },
        { name: "Kələm Dolması", price: "5.00 ₼", desc: "Kələm dolması.", img: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=800&q=80" },
        { name: "Kükü", price: "4.00 ₼", desc: "Yaşıl kükü.", img: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=800&q=80" },
        { name: "Pomidor Yumurta", price: "4.00 ₼", desc: "Pomidor-yumurta yeməyi.", img: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?auto=format&fit=crop&w=800&q=80" },
        { name: "Kefli Beçə", price: "23.00 ₼", desc: "Xüsusi reseptli kefli beçə.", img: "https://images.unsplash.com/photo-1604908554165-5c2e54f2a2c8?auto=format&fit=crop&w=800&q=80" },
        { name: "Langet", price: "8.00 ₼", desc: "Dana ətindən langet.", img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80" },
        { name: "Tşonka", price: "7.00 ₼", desc: "Ev üsulu tşonka.", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80" },
        { name: "Şirəli Dana", price: "7.00 ₼", desc: "Şirəli dana əti.", img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80" },
        { name: "Salyanka", price: "7.00 ₼", desc: "Salyanka isti yeməyi.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80" },
        { name: "Piti", price: "8.00 ₼", desc: "Ənənəvi piti.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80" },
        { name: "Nar (Qovurma)", price: "9.00 ₼", desc: "Nar dənələri ilə qovurma.", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80" }
    ],
    "Setlər": [
        {
            name: "Set 1",
            price: "29.00 ₼",
            desc: "Toyuq kababı, lülə, tikə, sveji, pendir, acika, duşes, külləmə, çörək.",
            img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Set 2",
            price: "55.00 ₼",
            desc: "Toyuq kababı, lülə, tikə, ciyər quyruq, tərəvəz kababı, sveji, külləmə, acika, süzmə, pendir, assorti turşu, cola 1 litr, araq 0.5 litr.",
            img: "https://images.unsplash.com/photo-1544025162-d7669426597?auto=format&fit=crop&w=800&q=80"
        }
    ],
    "Pivə Seti": [
        {
            name: "Pivə Seti 1",
            price: "14.90 ₼",
            desc: "5 pivə, tum, suxari, noxud, pendir.",
            img: "https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Pivə Seti 2",
            price: "39.90 ₼",
            desc: "10 pivə, pətənə, boğaz, düşbərə, bildirçin, tum, çipsi, noxud, pendir, şamayka.",
            img: "https://images.unsplash.com/photo-1572980455537-4be2954d0fb0?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Pivə Seti 3",
            price: "24.90 ₼",
            desc: "8 pivə, pendir, pətənə, düşbərə, suxari, tum, fıstıq.",
            img: "https://images.unsplash.com/photo-1608742598121-15038a8db33c?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Pivə Seti 4",
            price: "69.90 ₼",
            desc: "10 pivə, krivetka, noxud qızarma, qrenki, bildirçin, göbələk çips, fıstıq, basdırma (ət), pendir qızarma, femi, suxari.",
            img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
        }
    ],
    /*"Şorba": [
        {
            name: "Düşbərə",
            price: "7.00 ₼",
            desc: "Xırda xəmirlərin içərisində ləziz quzu əti ilə hazırlanmış isti, nanəli milli şorba.",
            img: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Mərci Şorbası",
            price: "5.00 ₼",
            desc: "Qırmızı mərci, kök, soğan və xüsusi ədviyyatlarla hazırlanmış süzmə şorba. Limon ilə təqdim edilir.",
            img: ""
        }
    ],*/
    "Soyuq Qəlyanaltılar": [
        { name: "Pendir (Assorti)", price: "5.00 ₼", desc: "Assorti pendir boşqabı.", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80" },
        { name: "Sveji", price: "4.00 ₼", desc: "Təzə tərəvəz doğraması (sveji).", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80" },
        { name: "Çoban Salatı", price: "4.00 ₼", desc: "Pomidor, xiyar və göyərti ilə çoban salatı.", img: "https://images.unsplash.com/photo-1529059997568-3d847b1154f0?auto=format&fit=crop&w=800&q=80" },
        { name: "Manqal Salatı", price: "4.00 ₼", desc: "Közdə tərəvəzlərdən hazırlanmış manqal salatı.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
        { name: "Motal", price: "3.00 ₼", desc: "Motal pendiri.", img: "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=800&q=80" },
        { name: "Pendir", price: "3.00 ₼", desc: "Sadə pendir boşqabı.", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80" },
        { name: "Pomidor Əzməsi", price: "4.00 ₼", desc: "Pomidor əsaslı ev üsulu əzmə.", img: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=80" },
        { name: "Qatığ", price: "1.00 ₼", desc: "Təbii qatıq.", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80" },
        { name: "Zeytun", price: "4.00 ₼", desc: "Qara və yaşıl zeytun qarışığı.", img: "https://images.unsplash.com/photo-1593001874117-c99c800e3ebc?auto=format&fit=crop&w=800&q=80" },
        { name: "Göy", price: "2.00 ₼", desc: "Təzə göyərti dəsti.", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80" },
        { name: "Acika", price: "2.00 ₼", desc: "Acılı sous (acika).", img: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=80" },
        { name: "Süzmə", price: "3.00 ₼", desc: "Süzmə qatıq məzəsi.", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80" },
        { name: "Turşu Assorti", price: "5.00 ₼", desc: "Müxtəlif turşulardan assorti.", img: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80" }
    ],
    "Şirniyyat": [
        {
            name: "Şəki Paxlavası",
            price: "10.00 ₼",
            desc: "Düyü unu, qoz ləpəsi və bal şərbəti ilə hazırlanmış ənənəvi Şəki şirniyyatı.",
            img: "https://images.unsplash.com/photo-1587825027984-c4bf8bebedac?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Qoz Mürəbbəsi",
            price: "12.00 ₼",
            desc: "Ənənəvi üsulla hazırlanmış, qoz dənəli mürəbbə.",
            img: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Qarpız Mürəbbəsi",
            price: "9.00 ₼",
            desc: "Qarpız qabığından hazırlanmış xüsusi mürəbbə.",
            img: "https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Heyva Mürəbbəsi",
            price: "8.00 ₼",
            desc: "Aromatik heyva dilimləri ilə hazırlanmış mürəbbə.",
            img: "https://images.unsplash.com/photo-1579618219623-0c0d6875f3b4?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Çiyələk Mürəbbəsi",
            price: "9.00 ₼",
            desc: "Təzə çiyələkdən hazırlanmış, ətirli mürəbbə.",
            img: "https://images.unsplash.com/photo-1464306076886-debede6ed46e?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Plitka Şokolad",
            price: "7.00 ₼",
            desc: "Klassik plitka şokolad seçimi.",
            img: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Snickers Mürəbbəsi",
            price: "12.00 ₼",
            desc: "Snickers tərzində şirin dadlı xüsusi desert mürəbbəsi.",
            img: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Rulet",
            price: "5.00 ₼",
            desc: "Yumşaq biskvit və şirin içliklə hazırlanan rulet.",
            img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
        }
    ],
    "İçki": [
        {
            name: "Cola 1 Litr",
            price: "3.00 ₼",
            desc: "1 litrlik Cola içkisi.",
            img: "https://images.unsplash.com/photo-1716800586014-fea19e9453fb?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Cola Banka",
            price: "4.00 ₼",
            desc: "Banicni formatda Cola içkisi.",
            img: "https://images.unsplash.com/photo-1716800586014-fea19e9453fb?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Fanta 1 Litr",
            price: "3.00 ₼",
            desc: "1 litrlik Fanta içkisi.",
            img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Fanta Banka",
            price: "4.00 ₼",
            desc: "Banicni formatda Fanta içkisi.",
            img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Sprite 1 Litr",
            price: "3.00 ₼",
            desc: "1 litrlik Sprite içkisi.",
            img: "https://images.unsplash.com/photo-1680404005217-a441afdefe83?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Sprite banka",
            price: "4.00 ₼",
            desc: "Banicni formatda Sprite içkisi.",
            img: "https://images.unsplash.com/photo-1680404005217-a441afdefe83?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Redbull 250ml",
            price: "7.00 ₼",
            desc: "Enerji içkisi Redbull (250 ml).",
            img: "https://images.unsplash.com/photo-1613218055825-a3b17f6f4ea9?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Bizon 250ml",
            price: "3.00 ₼",
            desc: "Enerji içkisi Bizon (250 ml).",
            img: "https://images.unsplash.com/photo-1589443364194-7e95dc0f97f0?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Hell 250ml",
            price: "3.00 ₼",
            desc: "Enerji içkisi Hell (250 ml).",
            img: "https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Duşes",
            price: "3.00 ₼",
            desc: "Sərin və klassik Duşes içkisi.",
            img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Sirab Şüşə",
            price: "3.00 ₼",
            desc: "Sirab mineral su (şüşə).",
            img: "https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Kampot",
            price: "5.00 ₼",
            desc: "Ev üsulu hazırlanmış kampot.",
            img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Meyvə Şirəsi",
            price: "5.00 ₼",
            desc: "Müxtəlif meyvələrdən hazırlanmış şirə.",
            img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80"
        }
    ],

    "Spirtli İçki": [
        {
            name: "Araq Orcanic 700ml",
            price: "20.00 ₼",
            desc: "Orcanic araq, 700 ml şüşə.",
            img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        },
        {
            name: "Araq Orcanic 500ml",
            price: "15.00 ₼",
            desc: "Orcanic araq, 500 ml şüşə.",
            img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        },
        {
            name: "Banketnaya 1 Litr",
            price: "30.00 ₼",
            desc: "Banketnaya araq, 1 litrlik şüşə.",
            img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        },
        {
            name: "Banketnaya 700ml",
            price: "25.00 ₼",
            desc: "Banketnaya araq, 700 ml şüşə.",
            img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        },
        {
            name: "Banketnaya 500ml",
            price: "20.00 ₼",
            desc: "Banketnaya araq, 500 ml şüşə.",
            img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        },
        {
            name: "Viski 50qr",
            price: "8.00 ₼",
            desc: "Viski, 50 qr porsiya.",
            img: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        },
        {
            name: "Araq 100qr",
            price: "3.00 ₼",
            desc: "Araq, 100 qr porsiya.",
            img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        },
        {
            name: "Çaxır 1 Litr",
            price: "15.00 ₼",
            desc: "Qırmızı və ya ağ çaxır, 1 litrlik şüşə.",
            img: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=80",
            imgPosition: "50% 50%"
        }
    ],

    "Pivə": [
        {
            name: "NZS",
            price: "2.00 ₼",
            desc: "NZS pivəsi, sərin servis olunur.",
            img: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Xırdalan No Filter",
            price: "3.20 ₼",
            desc: "Xırdalan No Filter pivəsi.",
            img: "https://images.unsplash.com/photo-1644085159285-5fd924740cb3?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Xırdalan Sadə",
            price: "2.80 ₼",
            desc: "Klassik Xırdalan pivəsi.",
            img: "https://images.unsplash.com/photo-1600111765736-9c59f7afe9e8?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Salyan",
            price: "2.00 ₼",
            desc: "Salyan pivəsi.",
            img: "https://images.unsplash.com/photo-1559019736-dcf2caefe954?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Xırdalan Butulka",
            price: "5.00 ₼",
            desc: "Xırdalan pivəsi, butulka formatı.",
            img: "https://images.unsplash.com/photo-1597822738124-151fb72dcb79?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Efes Draft",
            price: "6.00 ₼",
            desc: "Efes draft pivəsi.",
            img: "https://images.unsplash.com/photo-1680197822648-350e8ffbc4b3?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Baltika 0",
            price: "5.00 ₼",
            desc: "Alkoqolsuz Baltika 0 pivəsi.",
            img: "https://images.unsplash.com/photo-1572980455537-4be2954d0fb0?auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Efes 0",
            price: "5.00 ₼",
            desc: "Alkoqolsuz Efes 0 pivəsi.",
            img: "https://images.unsplash.com/photo-1628534315533-5627d6b1dde8?auto=format&fit=crop&w=800&q=80"
        }
    ],
    "Pivə Məzələri": [
        { name: "Krivetka (Lanqustin)", price: "10.00 ₼", desc: "Pivə yanında təqdim olunan lanqustin krivetka.", img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80" },
        { name: "Krivetka (Tempura)", price: "12.00 ₼", desc: "Tempura üslubunda xırtıldayan krivetka.", img: "https://images.unsplash.com/photo-1625943555419-56a2cb596640?auto=format&fit=crop&w=800&q=80" },
        { name: "Krivetka (Çay)", price: "8.00 ₼", desc: "Çay tipli sousla servis olunan krivetka.", img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=800&q=80" },
        { name: "Qrenki (Pendirli)", price: "7.00 ₼", desc: "Pendirli qrenki.", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80" },
        { name: "Qrenki (Sadə)", price: "5.00 ₼", desc: "Sadə qrenki.", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80" },
        { name: "Pendir Çubuğu", price: "6.00 ₼", desc: "Xırtıldayan pendir çubuqları.", img: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?auto=format&fit=crop&w=800&q=80" },
        { name: "Nuggest", price: "6.00 ₼", desc: "Toyuq nugget.", img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80" },
        { name: "Balıq (Darado)", price: "12.00 ₼", desc: "Darado balığı.", img: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?auto=format&fit=crop&w=800&q=80" },
        { name: "Farel", price: "8.00 ₼", desc: "Farel balığı.", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80" },
        { name: "Şamayka", price: "3.00 ₼", desc: "Quru balıq məzəsi.", img: "https://images.unsplash.com/photo-1579631542720-3a87824fff86?auto=format&fit=crop&w=800&q=80" },
        { name: "Pendir Qızarma", price: "4.00 ₼", desc: "Qızardılmış pendir məzəsi.", img: "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=800&q=80" },
        { name: "Pendir Sadə", price: "3.00 ₼", desc: "Sadə pendir boşqabı.", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80" },
        { name: "Pətənə", price: "4.00 ₼", desc: "Sadə pətənə məzəsi.", img: "https://images.unsplash.com/photo-1612257998646-5f8f14c3f49b?auto=format&fit=crop&w=800&q=80" },
        { name: "Pətənə Turşulu", price: "4.50 ₼", desc: "Turşulu pətənə məzəsi.", img: "https://images.unsplash.com/photo-1612257998646-5f8f14c3f49b?auto=format&fit=crop&w=800&q=80" },
        { name: "Düşbərə", price: "4.00 ₼", desc: "Mini düşbərə porsiyası.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80" },
        { name: "Boğaz", price: "4.00 ₼", desc: "Boğaz məzəsi.", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80" },
        { name: "Bildirçin", price: "4.00 ₼", desc: "Bildirçin məzəsi.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" },
        { name: "Göbələk Çipsi", price: "5.00 ₼", desc: "Xırtıldayan göbələk çipsi.", img: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=800&q=80" },
        { name: "Göbələk (Tavada)", price: "5.00 ₼", desc: "Tavada qızardılmış göbələk.", img: "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?auto=format&fit=crop&w=800&q=80" },
        { name: "Kartof (Free)", price: "3.00 ₼", desc: "Kartof free.", img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80" },
        { name: "Basdırma (Ət)", price: "5.00 ₼", desc: "Ət basdırma məzəsi.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" },
        { name: "Çipsi", price: "4.00 ₼", desc: "Çipsi.", img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80" },
        { name: "Fıstıq", price: "8.00 ₼", desc: "Qovrulmuş fıstıq.", img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80" },
        { name: "Femi", price: "6.00 ₼", desc: "Femi məzəsi.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
        { name: "Semiçka (Sadə)", price: "2.00 ₼", desc: "Sadə semiçka.", img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=800&q=80" },
        { name: "Semiçka (Qovrulmuş)", price: "3.00 ₼", desc: "Qovrulmuş semiçka.", img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=800&q=80" },
        { name: "Noxud (Sadə)", price: "2.00 ₼", desc: "Sadə noxud.", img: "https://images.unsplash.com/photo-1515543904379-3d757abe86f1?auto=format&fit=crop&w=800&q=80" },
        { name: "Noxud (Qızarma)", price: "3.00 ₼", desc: "Qızardılmış noxud.", img: "https://images.unsplash.com/photo-1515543904379-3d757abe86f1?auto=format&fit=crop&w=800&q=80" }
    ]
        
    


};

// Bu funksiya yuxarıdakı strukturdan (rawMenuData)
// avtomatik olaraq id və category əlavə edib
// front-end üçün birləşdirilmiş massiv (menuData) yaradır.
function buildMenuFromRaw(rawData) {
    const result = [];
    let currentId = 1;

    Object.entries(rawData).forEach(([category, items]) => {
        items.forEach((item) => {
            result.push({
                id: currentId++,
                category,
                name: item.name,
                price: item.price,
                desc: item.desc,
                img: item.img,
                imgPosition: item.imgPosition || "50% 50%"
            });
        });
    });

    return result;
}

// Menyu filtirləri üçün kateqoriya siyahısı
const categories = ["Bütün", "Əsas", "Sac Yeməkləri", "Kabablar", "İsti Yeməklər", "Setlər", "Pivə Seti", /*"Şorba",*/ "Soyuq Qəlyanaltılar", "Şirniyyat", "İçki", "Pivə", "Pivə Məzələri", "Spirtli İçki"];

// DOM elementlərinin yığılması (tez-tez istifadə olunacaq hissələr)
const filtersContainer = document.getElementById('filters');   // Filtr düymələrinin yerləşdiyi blok
const menuGrid = document.getElementById('menu-grid');         // Menyu kartlarının yerləşdiyi grid konteyner
const hamburger = document.querySelector('.hamburger');        // Mobil menyu üçün hamburger iconu
const navLinks = document.querySelector('.nav-links');         // Naviqasiya linklərinin siyahısı
const header = document.getElementById('header');              // Sabit (fixed) header hissəsi

// ================================
// FİLTR DÜYMƏLƏRİNİN YARADILMASI
// Hər kateqoriya üçün ekranda bir düymə yaradılır və
// həmin düyməyə klik ediləndə menyu uyğun olaraq süzülür.
// ================================
function displayFilters() {
    filtersContainer.innerHTML = categories.map((cat, index) => {
        return `<button class="filter-btn ${index === 0 ? 'active' : ''}" data-filter="${cat}">${cat}</button>`;
    }).join('');

    // Yaradılmış bütün filtr düymələrini seçirik
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Hər bir filtr düyməsinə klik eventi qoşuruq
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Bütün düymələrdən "active" klassını sil
            filterBtns.forEach(b => b.classList.remove('active'));

            // Klik olunan düyməyə "active" klassını əlavə et
            e.target.classList.add('active');
            
            const filterValue = e.target.getAttribute('data-filter');
            displayMenuItems(filterValue);
        });
    });
}

// ================================
// MENYU KARTLARININ EKRANA ÇIXARILMASI
// Verilən filtrə uyğun olaraq menyu massivini süzür
// və hər bir yemək üçün kart HTML-i yaradır.
// ================================
function displayMenuItems(filter = "Bütün") {
    let filteredMenu = menuData;
    
    // Əgər filtr "Bütün" deyilsə, yalnız seçilmiş kateqoriyaya uyğun
    // olan yeməklər ekranda göstərilir
    if (filter !== "Bütün") {
        filteredMenu = menuData.filter(item => item.category === filter);
    }

    // Hər bir yemək üçün kart HTML-i yaradılır
    menuGrid.innerHTML = filteredMenu.map(item => {
        return `
            <div class="menu-card" onclick="openModal(${item.id})" style="cursor: pointer;">
                <div class="price-tag">${item.price}</div>
                <div class="card-img">
                    <img src="${item.img}" alt="${item.name}" loading="lazy" style="object-position: ${item.imgPosition};">
                </div>
                <div class="card-content">
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <span class="category-tag">${item.category}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ================================
// MOBİL NAVBAR (HAMBURGER) İDARƏ OLUNMASI
// Ekran kiçik olanda (telefon, planşet) menyunun açılıb-bağlanması
// bu hissədə idarə olunur.
// ================================
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Menyudakı istənilən linkə klik ediləndə mobil menyunu bağlayırıq
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// ================================
// SCROLL ZAMANI HEADER EFFEKTI VƏ "YUXARI QALX" DÜYMƏSİ
// Səhifə yuxarıdan müəyyən qədər aşağı sürüşəndə
// 1) header-ə fon və çərçivə əlavə olunur
// 2) aşağı sağ küncdə "ox" düyməsi görünür və klikdə yuxarı aparır.
// ================================
const scrollTopBtn = document.getElementById('scroll-top-btn');

window.addEventListener('scroll', () => {
    // Header üçün effekt
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Yuxarı qalx düyməsinin göstərilməsi / gizlədilməsi
    if (window.scrollY > 300) {
        scrollTopBtn?.classList.add('show');
    } else {
        scrollTopBtn?.classList.remove('show');
    }
});

// Ox düyməsinə klik ediləndə səhifəni yumşaq şəkildə yuxarı aparırıq
scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ================================
// SƏHİFƏ YÜKLƏNƏN KİMİ BAŞLANĞIC QURAŞDIRMA
// Burada yalnız lokal `fallbackMenuData` istifadə olunur.
// Gələcəkdə admin panel aktiv olanda bu hissə buluddan
// gələn məlumatlara uyğun yenilənə bilər.
// ================================
document.addEventListener('DOMContentLoaded', () => {
    // Strukturlu rawMenuData-dan ekranda istifadə olunacaq menuData massivini qururuq
    menuData = buildMenuFromRaw(rawMenuData);
    displayFilters();
    displayMenuItems();
});

// ================================
// MODAL PƏNCƏRƏ LOJİKASI
// Menyu kartına klik ediləndə açılan geniş təsvir pəncərəsi.
// ================================
const modal = document.getElementById('food-modal');
const closeBtn = document.querySelector('.close-btn');

// Kartın üzərinə klik ediləndə bu funksiya çağırılır
// və uyğun yeməyin məlumatları modal pəncərədə göstərilir
window.openModal = function(id) {
    const item = menuData.find(m => m.id === id);
    if (!item) return;

    // Modal pəncərədə göstəriləcək məlumatların doldurulması
    document.getElementById('modal-img').src = item.img;
    document.getElementById('modal-title').innerText = item.name;
    document.getElementById('modal-category').innerText = item.category;
    document.getElementById('modal-price').innerText = item.price;
    document.getElementById('modal-desc').innerText = item.desc;

    // Modalı göstəririk və arxa fonun scroll olunmasını blok edirik
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        // "X" düyməsinə klik ediləndə modalı bağla və scroll-u bərpa et
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        // Modalın kənar qaranlıq hissəsinə klik ediləndə modalı bağla
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});
