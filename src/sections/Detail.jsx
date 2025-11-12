import React from "react";
import event from "../data/event.js";

const Detail = () => {
  const { childName, date, time, location } = event;
  return (
    <section
      id="detail"
      role="region"
      aria-labelledby="detail-title"
      className="relative bg-linear-to-br from-teal-50 via-white to-cyan-50 py-20 sm:py-28 overflow-hidden scroll-mt-24 font-utama"
    >
      {/* Pola Latar Belakang - Sudut Kanan Atas */}
      <div
        className="absolute -top-16 -right-16 w-64 h-64 opacity-20 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full border-[3rem] border-teal-200"
          style={{ clipPath: "polygon(50% 0, 100% 0, 100% 50%, 50% 50%)" }}
        ></div>
      </div>

      {/* Pola Latar Belakang - Sudut Kiri Bawah */}
      <div
        className="absolute -bottom-16 -left-16 w-64 h-64 opacity-20 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full border-[3rem] border-teal-200"
          style={{ clipPath: "polygon(0 50%, 50% 50%, 50% 100%, 0 100%)" }}
        ></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-12">
          {/* Bismillah sebagai pembuka utama */}
          <p
            className="font-arabic text-4xl text-amber-500 mb-4"
            aria-label="Bismillahirrahmanirrahim"
          >
            ﷽
          </p>

          <h2
            id="detail-title"
            className="text-3xl sm:text-4xl font-bold text-teal-900 font-serif"
          >
            Acara Khitanan
          </h2>
          <p className="mt-3 text-teal-700 text-lg">Putra kami, {childName}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Kartu Tanggal & Waktu */}
          <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-teal-100 shadow-xl p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-teal-800">
                Tanggal & Waktu
              </h3>
            </div>
            <p className="text-teal-700 text-sm md:text-lg font-medium">
              {date}
            </p>
            <p className="text-teal-600">{time}</p>
          </div>

          {/* Kartu Lokasi */}
          <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-teal-100 shadow-xl p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-teal-800">Lokasi</h3>
            </div>
            <p className="text-teal-700 text-sm md:text-lg font-medium">
              {location}
            </p>
          </div>
        </div>

        {/* Paragraf Penutup */}
        <div className="mt-12 pt-8 border-t border-teal-200/60 text-center max-w-2xl mx-auto">
          <p className="text-teal-700 leading-relaxed text-base">
            Dengan memohon rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i
            untuk hadir dan memberikan doa restu pada acara khitanan putra kami.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Detail;
