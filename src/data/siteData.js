/* ============================================================
   ✏️  EDIT DI SINI SAJA – semua konten website ada di siteData.
   Teks dalam [kurung siku] adalah placeholder, ganti dengan data asli.
   Foto: isi "img" dengan link/URL gambar. Kosongkan untuk placeholder warna.
   ============================================================ */

export const siteData = {
  brand: "Down2Earth",
  nav: [ // tambah menu baru: { label:"Merch", href:"#merch" } lalu buat <section id="merch">
    { label: "Home", href: "#home" }, { label: "About Us", href: "#about" },
    { label: "The Trio", href: "#trio" }, { label: "Kuis", href: "#quiz" }, { label: "Gallery", href: "#gallery" },
    { label: "Growth", href: "#growth" }, { label: "Work With Us", href: "#collab" }
  ],
  hero: {
    headline: "Tiga kepala, satu frekuensi",
    sub: "Tiga sahabat berzodiak elemen tanah: Capricorn si ambisius, Virgo si perfeksionis kreatif, dan Taurus si estetik penuh ide. Kami bikin konten seru dan autentik, tanpa lupa pijakan.",
    cta1: { label: "Kenalan Yuk!", href: "#trio" }, cta2: { label: "Collab With Us", href: "#collab" }
  },
  socials: [
    { name: "YouTube", url: "https://www.youtube.com/@down2earth__id" },
    { name: "Instagram", url: "https://www.instagram.com/down2earth__id?dmpr=MWVxNzZ1bWU1aDVsag==" },
    { name: "TikTok", url: "https://www.tiktok.com/@down2earth221200?_r=1&_t=ZS-9C6Z1iJDD7O" }
  ],
  about: {
    title: "About Us",
    text: "Hidup sering kali terasa terlalu abstrak dan penuh drama. Di Down2Earth, kami membawanya kembali ke titik paling nyata, ruang aman bagi kamu yang ingin berhenti sejenak dari riuhnya dunia dan melihat hidup apa adanya.\n\nBerawal dari obrolan tiga earth signs yang hobi membedah kehidupan secara logis, realistis, namun tetap empathetic, Down2Earth lahir sebagai podcast yang merangkum pahit-manisnya perjalanan menjadi manusia. Mulai dari overthinking soal masa depan, dilema dunia kerja, hingga dinamika relasi semuanya kami bahas dengan kacamata yang membumi, praktis, dan sesekali dibalut humor yang relatable.\n\nTidak ada teori yang muluk-muluk di sini. Hanya obrolan jujur, membumi, penuh tawa, dan sesekali tamparan realitas yang hangat layaknya berbincang dengan teman lama di sore hari. Mari duduk sejenak, dengarkan, dan temukan bahwa kamu tidak sendirian dalam menjalani fase hidup ini. Kami tidak menjanjikan jawaban atas semua masalah hidupmu, tapi kami janji akan menemanimu melihat segala sesuatunya dengan lebih jernih dan tenang."
  },
  members: [
    { name: "RIZ", sign: "Capricorn", symbol: "♑", color: "#C7E0F3", role: "The Strategist / Main Host",
      img: "../public/images/rizz.jpg", bio: "Kalau obrolan mulai melantur terlalu jauh, sosok Capricorn inilah yang sigap menarik semuanya kembali ke kenyataan lengkap dengan logika tajam dan komentar singkat yang tepat sasaran. Dia adalah tipe teman yang kelihatannya paling chill dan ambisius, tapi diam-diam jadi pendengar paling setia saat kamu butuh solusi nyata atas masalah hidup.",
      funFact: "Selalu bawa catatan ke mana-mana dan paling on-time.",
      skills: ["Strategi konten", "Hosting", "Manajemen proyek"], social: { label: "@username", url: "#" },
      favorites: ["", "", ""] },
    { name: "IAN", sign: "Virgo", symbol: "♍", color: "#E8B86D", role: "The Creative Director / Editor",
      img: "../public/images/ian.jpg", bio: "Sosok Virgo ini adalah otaknya urusan bedah masalah—dari overthinking tengah malam sampai skenario terburuk, semuanya siap ia urai dengan rapi dan logis. Meski dikenal perfeksionis dan kadang suka gemas sendiri melihat drama hidup, dialah teman yang paling sigap merapikan kekacauan pikiranmu dengan saran yang jujur dan solutif.",
      funFact: "Nggak bisa lihat font miring dikit, langsung direvisi.",
      skills: ["Editing video", "Detail visual", "Storyboard"], social: { label: "@username", url: "#" },
      favorites: ["", "", ""] },
    { name: "DAPH", sign: "Taurus", symbol: "♉", color: "#F2D4C2", role: "The Aesthetic & Vibe Curator",
      img: "../public/images/daphh.jpg", bio: "Sosok Taurus ini adalah definisi teman nongkrong yang paling bikin nyaman, santuy, setia kawan, dan selalu punya cara untuk bikin suasana obrolan terasa hangat. Meski terlihat paling rileks di antara yang lain, prinsip hidupnya sekeras batu dan komentarnya sering kali jadi suara akal sehat paling jujur saat drama mulai memanas.",
      funFact: "Selalu punya rekomendasi kafe enak buat syuting.",
      skills: ["Styling", "Fotografi", "Moodboard"], social: { label: "@username", url: "#" },
      favorites: ["", "", ""] }
  ],
  growth: {
    stats: [ // value = angka, suffix = akhiran (K, M, %, +)
      { value: 50, suffix: "K+", label: "Total followers & subscribers" },
      { value: 2.5, suffix: "M+", label: "Views per bulan", decimals: 1 },
      { value: 8.5, suffix: "%", label: "Rata-rata engagement", decimals: 1 },
      { value: 15, suffix: "+", label: "Brand kolaborasi" }
    ],
    milestones: [
      { year: "[Tahun]", title: "Down2Earth terbentuk", text: "[Cerita singkat awal mula.]" },
      { year: "[Tahun]", title: "Video pertama viral", text: "[Pencapaian penting.]" },
      { year: "[Tahun]", title: "Kolaborasi brand pertama", text: "[Pencapaian penting.]" }
    ]
  },
  gallery: {
    categories: ["All", "Behind The Scenes", "Hangout", "Events"],
    photos: [ // tambah foto: salin satu baris. img kosong = placeholder
      { img: "", category: "Behind The Scenes", caption: "[Cerita singkat foto ini]" },
      { img: "", category: "Hangout", caption: "[Cerita singkat foto ini]" },
      { img: "", category: "Events", caption: "[Cerita singkat foto ini]" },
      { img: "", category: "Hangout", caption: "[Cerita singkat foto ini]" },
      { img: "", category: "Behind The Scenes", caption: "[Cerita singkat foto ini]" },
      { img: "", category: "Events", caption: "[Cerita singkat foto ini]" }
    ]
  },
  collab: {
    title: "We Are Open for Endorsement & Collaborations!",
    text: "Punya produk atau acara yang cocok dengan vibe kami? Ceritakan idenya, kami balas secepatnya.",
    services: ["Dedicated TikTok/Reels Video", "YouTube Integration", "Paid Promote", "Brand Ambassador", "Event Appearance"],
    brands: ["Brand 1", "Brand 2", "Brand 3", "Brand 4"],
    whatsapp: "628xxxxxxxxxx", // format internasional tanpa + dan spasi
    email: "halo@down2earth.id"
  },
  ticker: ["Grounded", "Earthy", "Capricorn", "Virgo", "Taurus", "Slow & steady", "Anti buru-buru", "Estetik"], // teks berjalan
  quiz: { // m = urutan member (0, 1, 2) yang mendapat poin
    title: "Kamu tim siapa?",
    questions: [
      { q: "Weekend ideal kamu?", options: [{ t: "Bikin to-do list, lalu eksekusi", m: 0 }, { t: "Beres-beresin semuanya sampai sempurna", m: 1 }, { t: "Nongkrong di kafe estetik", m: 2 }] },
      { q: "Di proyek grup, kamu biasanya…", options: [{ t: "Pegang arah dan target", m: 0 }, { t: "Cek detail terakhir", m: 1 }, { t: "Jaga mood dan tampilan", m: 2 }] },
      { q: "Kata temanmu, kamu itu…", options: [{ t: "Ambisius banget", m: 0 }, { t: "Teliti dan kritis", m: 1 }, { t: "Santai tapi selera tinggi", m: 2 }] }
    ]
  },
  footerText: "Keep It Real & Stay Grounded"
};
