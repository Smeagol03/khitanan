import React from "react";

const Hero = ({ data = {} }) => {
  const { childName = "Nama Anak", date = "Tanggal Acara" } = data;

  return (
    <section
      id="hero"
      role="banner"
      className="relative overflow-hidden font-utama"
    >
      <div className="absolute inset-0 bg-linear-to-b from-emerald-50 to-emerald-100" />

      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 400 400"
          className="h-full w-full"
        >
          <defs>
            <pattern
              id="geo"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
              <circle cx="20" cy="20" r="4" fill="currentColor" />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="currentColor"
            className="text-emerald-600"
            opacity="0.2"
          />
          <rect
            width="100%"
            height="100%"
            fill="url(#geo)"
            className="text-emerald-700"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-8 py-20 sm:py-28 flex flex-col items-center text-center">
        <p className="motion-safe:animate-fade-in text-emerald-700 font-medium tracking-wide">
          Bismillahirrahmanirrahim
        </p>
        <h2 className="motion-safe:animate-slide-up mt-3 text-emerald-800 text-xl sm:text-2xl">
          Undangan Khitanan
        </h2>
        <img
          src="/poto.jpg"
          alt="Gambar Anak"
          className="motion-safe:animate-slide-up mt-6 w-80 h-80 rounded-full shadow-lg object-cover object-center"
        />
        <h1 className="motion-safe:animate-slide-up mt-4 text-emerald-900 text-4xl sm:text-5xl md:text-6xl font-bold">
          {childName}
        </h1>
        <div className="motion-safe:animate-slide-up mt-6 space-y-2 text-emerald-700 text-base sm:text-lg">
          <p>
            Putra dari Bapak <span className="font-semibold">M. Paesal</span> &
            Ibu <span className="font-semibold">Siti Rehanun</span>
          </p>
          <p>
            Cucu dari <span className="font-semibold">Mastur & Nur'aini</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
