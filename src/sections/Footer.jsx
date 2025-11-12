const Footer = () => {
  return (
    <footer className="relative bg-teal-950 pt-20 pb-12 overflow-hidden">
      {/* Elemen Dekoratif - Pola Geometris Halus */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      ></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
        {/* Pilihan 1: Du'a untuk anak
      (Sangat relevan untuk acara khitanan/anak)
    */}
        <p className="font-arabic text-4xl text-amber-400 mb-4">
          رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ
        </p>
        <p className="italic text-teal-300 max-w-lg mx-auto mb-10">
          "Ya Tuhanku, anugerahkanlah kepadaku (seorang anak) yang termasuk
          orang-orang yang saleh."
          <br /> (QS. Ash-Shaffat: 100)
        </p>

        {/* Pilihan 2: Penutup Salam (Jika di atas lebih disukai)
      <p className="font-arabic text-3xl text-amber-400 mb-10">
        و عليكم السلام و رحمة الله و بركاته
      </p>
    */}

        {/* Nama Keluarga */}

        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-2">
          Atas kehadiran dan doanya kami ucapkan terima kasih.
        </h3>

        {/* Copyright/Credit Minimalis */}
        <div className="mt-12 pt-8 border-t border-teal-700/50">
          <p className="text-sm text-teal-400 opacity-80">
            © {new Date().getFullYear()} ALPIAN TABRANI
          </p>
          {/* Jika Anda ingin menambahkan kredit pembuat undangan */}
          {/*
      <p className="text-xs text-teal-500 opacity-60 mt-2">
        Digital Invitation by [Nama Anda/Brand Anda]
      </p>
      */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
