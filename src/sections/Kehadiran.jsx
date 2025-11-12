import React, { useEffect, useMemo, useState } from "react";
import { db } from "../firebase.js";
import {
  ref,
  push,
  onValue,
  query,
  orderByChild,
  limitToLast,
  serverTimestamp,
  remove,
} from "firebase/database";

const Kehadiran = () => {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const q = query(
      ref(db, "kehadiran"),
      orderByChild("createdAt"),
      limitToLast(50)
    );
    const unsub = onValue(
      q,
      (snap) => {
        const arr = [];
        snap.forEach((child) => {
          const val = child.val() || {};
          arr.push({ id: child.key, ...val });
        });
        arr.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setEntries(arr);
        setLoading(false);
      },
      (e) => {
        setError(e?.message || "Gagal memuat data");
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  const canSubmit = useMemo(
    () =>
      name.trim().length > 0 && (attendance === "yes" || attendance === "no"),
    [name, attendance]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    try {
      await push(ref(db, "kehadiran"), {
        name: name.trim(),
        attendance,
        createdAt: serverTimestamp(),
      });
      setName("");
      setAttendance("");
      setError("");
    } catch (err) {
      setError(err?.message || "Gagal menyimpan data");
    }
  };

  const handleDelete = async (id) => {
    try {
      await remove(ref(db, `kehadiran/${id}`));
    } catch (err) {
      setError(err?.message || "Gagal menghapus data");
    }
  };

  return (
    <section className="py-16 px-4 bg-linear-to-b from-emerald-50 to-white font-utama">
      <div className="max-w-3xl mx-auto text-center">
        {/* Decorative Islamic pattern */}
        <div className="flex justify-center mb-6">
          <svg
            className="w-24 h-24 text-emerald-600 opacity-20"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M50 0C22.386 0 0 22.386 0 50s22.386 50 50 50 50-22.386 50-50S77.614 0 50 0zm0 90c-22.091 0-40-17.909-40-40s17.909-40 40-40 40 17.909 40 40-17.909 40-40 40z" />
            <path d="M50 20c16.569 0 30 13.431 30 30S66.569 80 50 80 20 66.569 20 50s13.431-30 30-30zm0 50c11.046 0 20-8.954 20-20s-8.954-20-20-20-20 8.954-20 20 8.954 20 20 20z" />
          </svg>
        </div>

        <h2 className="text-4xl md:text-5xl font-serif text-emerald-800 mb-4">
          Konfirmasi Kehadiran
        </h2>
        <p className="text-gray-700 mb-8 leading-relaxed">
          Semoga Allah meridhai kehadiran Anda dalam acara khitanan putra kami.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-8 border border-emerald-100"
        >
          <div className="mb-6">
            <input
              type="text"
              placeholder="Nama Lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="mb-6">
            <p className="text-gray-700 mb-4">Apakah Anda akan hadir?</p>
            <div className="flex justify-center gap-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="attendance"
                  value="yes"
                  checked={attendance === "yes"}
                  onChange={(e) => setAttendance(e.target.value)}
                  className="sr-only peer"
                />
                <span className="px-6 py-3 rounded-full border-2 border-emerald-500 text-emerald-600 peer-checked:bg-emerald-500 peer-checked:text-white transition">
                  Ya, Saya Hadir
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="attendance"
                  value="no"
                  checked={attendance === "no"}
                  onChange={(e) => setAttendance(e.target.value)}
                  className="sr-only peer"
                />
                <span className="px-6 py-3 rounded-full border-2 border-gray-300 text-gray-600 peer-checked:bg-gray-300 peer-checked:text-white transition">
                  Maaf, Tidak Bisa
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white font-semibold px-8 py-3 rounded-full transition shadow-md"
          >
            Kirim Konfirmasi
          </button>
        </form>

        <div className="mt-8">
          {error && <p className="text-red-600 mb-4">{error}</p>}
          {loading ? (
            <p className="text-gray-600">Memuat data kehadiran...</p>
          ) : entries.length === 0 ? (
            <p className="text-gray-600">Belum ada konfirmasi.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {entries.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow p-5 border border-emerald-100 flex items-center justify-between"
                >
                  <div>
                    <p className="text-emerald-800 font-semibold">
                      {item.name}
                    </p>
                    <p
                      className={
                        "mt-1 text-sm " +
                        (item.attendance === "yes"
                          ? "text-emerald-600"
                          : "text-gray-600")
                      }
                    >
                      {item.attendance === "yes" ? "Hadir" : "Tidak Bisa"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        "px-3 py-1 rounded-full text-xs font-medium " +
                        (item.attendance === "yes"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-gray-100 text-gray-700")
                      }
                    >
                      {item.attendance === "yes" ? "Hadir" : "Tidak"}
                    </span>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="ml-2 text-red-600 hover:text-red-700"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-sm text-gray-500 mt-6">
          “Dan barangsiapa yang menempuh jalan untuk mencari ilmu, maka Allah
          akan memudahkan baginya jalan menuju surga.”
          <br />– HR. Muslim
        </p>
      </div>
    </section>
  );
};

export default Kehadiran;
