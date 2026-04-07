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
        {
            name: "Yarpaq Dolması",
            price: "12.00 ₼",
            desc: "Təzə üzüm yarpağında quzu əti, düyü və xüsusi ədviyyatlarla hazırlanmış ənənəvi dolma. Qatıq ilə təqdim olunur.",
            img: "https://images.unsplash.com/photo-1628294895950-9805252327bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Şah Plov",
            price: "25.00 ₼",
            desc: "Xırtıldayan lavaş içərisində uzun düyü, kənd çolpası, şabalıd, kişmiş və ərik qurusu.",
            img: "https://plus.unsplash.com/premium_photo-1694141253763-209b4c8f8ace?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Tikə Kabab",
            price: "14.00 ₼",
            desc: "Közdə qızardılmış təzə quzu əti, soğan və sumaqla birlikdə.",
            img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    "Şorba": [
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
            img: "https://images.unsplash.com/photo-1548943487-a2e4b43b4850?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    "Qəlyanaltı": [
        {
            name: "Qutab Çeşidləri",
            price: "3.00 ₼",
            desc: "Ət, göyərti, qabaq və ya pendir içlikli sacda bişmiş nazik xəmir. Sumaqla təqdim olunur.",
            img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Manqal Salatı",
            price: "8.00 ₼",
            desc: "Közdə bişmiş badımcan, pomidor, bibər və qırmızı soğan. Zeytun yağı ilə.",
            img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    "Şirniyyat": [
        {
            name: "Şəki Paxlavası",
            price: "10.00 ₼",
            desc: "Düyü unu, qoz ləpəsi və bal şərbəti ilə hazırlanmış ənənəvi Şəki şirniyyatı.",
            img: "https://images.unsplash.com/photo-1587825027984-c4bf8bebedac?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    "İçki": [
        {
            name: "Ev yapımı Ayran",
            price: "3.00 ₼",
            desc: "Nanəli və köpüklü, sərinlədici təbii kənd ayranı.",
            img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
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
                img: item.img
            });
        });
    });

    return result;
}

// Menyu filtirləri üçün kateqoriya siyahısı
const categories = ["Bütün", "Əsas", "Şorba", "Qəlyanaltı", "Şirniyyat", "İçki"];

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
                    <img src="${item.img}" alt="${item.name}" loading="lazy">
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
