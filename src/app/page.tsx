"use client";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Heart,
  Calendar as CalendarIcon,
  Stars,
  Sparkles,
  Camera,
  Gift,
  Cake,
  Music,
  Coffee,
  ChevronDown,
  Lock,
  Unlock,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useState, useRef, FormEvent } from "react";

export default function BirthdayPage() {
  // Ganti tanggal ini sesuai ultah pacar lu
  const birthDay = 17;
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [hint, setHint] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);

  // Parallax effect untuk hero section
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  // Password untuk unlock (ganti sesuai keinginan)
  const correctPassword = "170308";

  const handleUnlock = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password === correctPassword) {
      setIsUnlocked(true);
      setHint("");
      if (audioRef.current) {
        audioRef.current
          .play()
          .catch((e) => console.log("Autoplay prevented:", e));
        setIsPlaying(true);
      }
    } else {
      setHint("HAHAHAA PASSWORDNYA SALAH TU SAYANGGG");
    }
  };

  const wishes = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health & Happiness",
      desc: "Semoga selalu sehat dan bahagia",
    },
    {
      icon: <Stars className="w-8 h-8" />,
      title: "Dreams Come True",
      desc: "Semua impianmu tercapai",
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Blessings",
      desc: "Dilimpahkan keberkahan",
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Joy & Laughter",
      desc: "Penuh tawa dan kebahagiaan",
    },
    {
      icon: <Cake className="w-8 h-8" />,
      title: "Sweet Moments",
      desc: "Banyak momen manis",
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Peaceful Days",
      desc: "Hari-hari yang tenang",
    },
  ];

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  const year = new Date().getFullYear();
  const month = 2; // Maret = 2 (karena 0-index)

  const getFirstDayOfMonth = () => {
    return new Date(year, month, 1).getDay();
  };

  const firstDay = getFirstDayOfMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const emptyDays = firstDay === 0 ? 6 : firstDay - 1;

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/music/glue-song.mp3" type="audio/mpeg" />
      </audio>

      {/* GATE SECTION - Responsive */}
      <AnimatePresence mode="wait">
        {!isUnlocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-200 to-yellow-400 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: -50 }}
              className="bg-white/90 backdrop-blur-lg p-6 sm:p-10 rounded-[40px] sm:rounded-[60px] shadow-2xl max-w-md mx-4 border-4 border-yellow-400"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block mb-4 sm:mb-6"
                >
                  <Lock className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-500" />
                </motion.div>

                <h1 className="text-2xl sm:text-4xl font-black mb-4 bg-gradient-to-r from-yellow-500 to-yellow-700 bg-clip-text text-transparent">
                  HALOOOO SAYAANGGGG!
                </h1>

                <p className="text-yellow-700 text-sm sm:text-base italic">
                  Kalo kamu mau akses websitenya, masukkin dulu password
                  websitenya ya sayanggg! ✨
                </p>
                <p className="text-yellow-800 font-semibold text-xs sm:text-sm mb-6 sm:mb-8">
                  Jangan lupa gedein volume HP kamu dulu ya sayang
                </p>

                <form onSubmit={handleUnlock} className="space-y-4">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password..."
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-full border-2 border-yellow-300 focus:border-yellow-500 outline-none text-center text-base sm:text-lg"
                    autoFocus
                  />

                  {hint && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-pink-500 text-xs sm:text-sm"
                    >
                      {hint}
                    </motion.p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold py-3 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 sm:gap-3 text-base sm:text-lg"
                  >
                    <Unlock className="w-4 h-4 sm:w-5 sm:h-5" />
                    Buka Pintu Kejutan
                  </motion.button>
                </form>

                <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-yellow-600">
                  Petunjuk: tanggal, bulan, tahun kamu, bisa ya sayang?✨
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      {isUnlocked && (
        <main className="min-h-screen bg-gradient-to-b from-white via-yellow-50 to-white font-sans text-slate-700 overflow-x-hidden">
          {/* Music Control - Posisi aman di HP */}
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={toggleMute}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 bg-white/80 backdrop-blur-sm p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
            ) : (
              <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
            )}
          </motion.button>

          {/* Floating Hearts - Dikurangi di HP biar nggak berat */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {[
              ...Array(
                typeof window !== "undefined" && window.innerWidth < 768
                  ? 10
                  : 20,
              ),
            ].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-yellow-200/30"
                initial={{
                  x:
                    Math.random() *
                    (typeof window !== "undefined" ? window.innerWidth : 1000),
                  y:
                    Math.random() *
                    (typeof window !== "undefined" ? window.innerHeight : 1000),
                  scale: Math.random() * 0.5 + 0.5,
                }}
                animate={{
                  y: [null, -100],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <Heart size={Math.random() * 30 + 15} />
              </motion.div>
            ))}
          </div>

          {/* Scroll Indicator - Lebih kecil di HP */}
          <motion.div
            className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 cursor-pointer"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={() =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }
          >
            <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400" />
          </motion.div>

          {/* HERO SECTION - Responsive */}
          <section
            ref={heroRef}
            className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-yellow-200 via-yellow-100 to-yellow-300"
              animate={{
                background: [
                  "linear-gradient(135deg, #fef9c3 0%, #fde047 100%)",
                  "linear-gradient(135deg, #fde047 0%, #fef08a 100%)",
                  "linear-gradient(135deg, #fef9c3 0%, #fde047 100%)",
                ],
              }}
              transition={{ duration: 10, repeat: Infinity }}
            />

            {/* Animated Circles - Dikurangi di HP */}
            <div className="absolute inset-0 overflow-hidden">
              {[
                ...Array(
                  typeof window !== "undefined" && window.innerWidth < 768
                    ? 3
                    : 5,
                ),
              ].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full mix-blend-overlay"
                  style={{
                    background: `rgba(255, 255, 255, ${0.1 + i * 0.05})`,
                    width: `${200 + i * 80}px`,
                    height: `${200 + i * 80}px`,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    x: [0, 50, 0],
                    y: [0, 25, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 15 + i * 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}
            </div>

            <motion.div
              style={{ y, opacity }}
              className="relative z-10 text-center px-4 max-w-5xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="flex justify-center gap-2 sm:gap-4 mb-6 sm:mb-8"
              >
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500" />
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600" />
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-700" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-yellow-800/80 tracking-[0.3em] uppercase text-xs sm:text-base mb-4 sm:mb-6 font-light"
              >
                ✨ HAIII SAYANGGG ✨
              </motion.h2>

              <motion.h1
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="font-black text-white drop-shadow-2xl mb-6 sm:mb-8 leading-tight"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "clamp(2.5rem, 12vw, 8rem)",
                  textShadow: "2px 2px 0 #fbbf24, 4px 4px 0 rgba(0,0,0,0.1)",
                }}
              >
                Happy Birthday
                <br />
                <span className="relative inline-block">
                  Sayang!
                  <motion.span
                    className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 text-3xl sm:text-5xl"
                    animate={{ rotate: [0, 20, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🎂
                  </motion.span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-yellow-800/90 text-base sm:text-xl md:text-2xl italic font-light max-w-2xl mx-auto px-4"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                "To the one who makes my world brighter every single day"
              </motion.p>
            </motion.div>

            <div className="absolute bottom-0 w-full">
              <svg
                viewBox="0 0 1440 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
              >
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, delay: 1.5 }}
                  d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                  fill="white"
                />
              </svg>
            </div>
          </section>

          {/* SECTION UCAPAN & WISHES - Responsive */}
          <section className="py-16 sm:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-20"
            >
              <span className="text-yellow-600 font-semibold text-xs sm:text-sm tracking-wider">
                MY HEARTFELT WISHES
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6 bg-gradient-to-r from-yellow-500 to-yellow-700 bg-clip-text text-transparent px-4">
                Wishing you a birthday filled with love,{" "}
                <br className="hidden sm:block" />
                fun, and surprises!
              </h2>
              <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-700 mx-auto rounded-full" />
            </motion.div>

            {/* Main Ucapan Card */}
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative mb-16 sm:mb-20"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-[40px] sm:rounded-[60px] transform rotate-1 scale-105 opacity-30 blur-xl" />

              <div className="relative bg-white/80 backdrop-blur-sm p-6 sm:p-8 md:p-12 rounded-[40px] sm:rounded-[60px] shadow-2xl border border-yellow-300/50">
                <div className="absolute top-0 left-0 w-20 h-20 sm:w-32 sm:h-32 bg-yellow-200 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20" />
                <div className="absolute bottom-0 right-0 w-24 h-24 sm:w-40 sm:h-40 bg-yellow-300 rounded-full translate-x-1/2 translate-y-1/2 opacity-20" />

                {/* GRID 2 KOLOM - Stack di HP, side by side di desktop */}
                <div className="flex flex-col md:grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
                  {/* Kolom Kiri - Foto */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="relative w-full flex justify-center"
                  >
                    <div className="relative aspect-[9/16] w-[250px] sm:w-[300px] md:w-[350px] rounded-[30px] sm:rounded-[40px] overflow-hidden shadow-2xl group">
                      <div className="absolute inset-0 border-2 sm:border-4 border-yellow-300/30 rounded-[30px] sm:rounded-[40px] z-10 pointer-events-none" />

                      <img
                        src="/foto/1000541763.jpg"
                        alt="My Love"
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&auto=format&fit=crop";
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute -bottom-4 -right-4 text-3xl sm:text-4xl"
                      >
                        ❤️
                      </motion.div>
                      <motion.div
                        animate={{
                          y: [0, -15, 0],
                          rotate: [0, -5, 5, 0],
                        }}
                        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                        className="absolute -top-4 -left-4 text-3xl sm:text-4xl"
                      >
                        ✨
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Kolom Kanan - Teks */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-left space-y-4 sm:space-y-6 w-full"
                  >
                    <Heart
                      className="text-yellow-400 fill-yellow-400/30 animate-pulse mx-auto md:mx-0"
                      size={40}
                    />

                    <div className="space-y-4 sm:space-y-6">
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-700 text-center md:text-left">
                        Happy Birthday, <br />
                        Sayangku! 🎂
                      </h3>

                      {/* Teks ucapan dengan ukuran font responsif */}
                      <div className="space-y-4 text-sm sm:text-base md:text-lg">
                        <p className="text-slate-700">
                          To be honest, aku mau ngucapin selamat hari lahir dan
                          selamat bertumbuh jauh lebih baik sayanggg, panjang
                          umur ya...
                        </p>

                        <div className="pl-3 sm:pl-4 border-l-4 border-yellow-400 bg-yellow-50/50 p-3 sm:p-4 rounded-r-2xl">
                          <p className="text-slate-700 italic text-sm sm:text-base">
                            "A wish for you on your birthday, whatever you ask
                            may you receive, whatever you seek may you find,
                            whatever you wish may it be fulfilled on your
                            birthday and together."
                          </p>
                        </div>

                        <p className="text-slate-600">
                          I hope you will walk on this journey knowing that you
                          belong babe. I hope even if things sometimes do not go
                          your way, you will not stop trying, you will not give
                          up on yourself. And on your toughest days, I hope you
                          will remind yourself of this word:
                        </p>

                        <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 p-4 sm:p-5 rounded-2xl sm:rounded-3xl text-center">
                          <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-800">
                            "You deserve better, kamu layak dicintai dan
                            dirayakan dalam hal apapun sayanggg!"
                          </p>
                        </div>

                        <p className="text-slate-700">
                          Aku sangat beruntung bisa ketemu sama kamu. Kamu
                          adalah hal yang gak bisa disangka-sangka, aku bisa
                          nemenin kamu dimana tepat kamu bertambah usia hari
                          ini.
                        </p>

                        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl shadow-inner border border-yellow-200">
                          <p className="text-slate-700 flex items-start gap-2 text-sm sm:text-base">
                            <span className="text-yellow-500 text-xl sm:text-2xl">
                              🤲
                            </span>
                            <span>
                              May Allah grant you what your heart truly desires,
                              may Allah make everything you want good for you,
                              so that He may accept all your prayers and wishes
                              babe. Thank you for accepting me with all my love!
                            </span>
                          </p>
                        </div>

                        <div className="relative">
                          <div className="absolute -left-2 top-0 text-2xl sm:text-3xl animate-bounce">
                            💌
                          </div>
                          <p className="pl-8 sm:pl-8 text-slate-700 text-sm sm:text-base">
                            Wait a minute babe, kamu harus baca ungkapan hatiku
                            ini..
                          </p>
                        </div>

                        <div className="space-y-2 sm:space-y-3 bg-pink-50/50 p-4 sm:p-5 rounded-2xl sm:rounded-3xl">
                          <p className="text-slate-700 text-sm sm:text-base">
                            <span className="text-xl sm:text-2xl mr-2">🥺</span>
                            I miss u so much sayanggg, i hope you have awesome
                            day, live in the moment babe!
                          </p>

                          <p className="text-slate-700 text-sm sm:text-base">
                            I'm so proud of you, you don't listen to what others
                            say. You make my day better just thinking about you
                            like...
                          </p>

                          <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-600 text-center py-2">
                            "Ooo my god, you look so perfect, sweet and cute
                            also!"
                          </p>

                          <p className="text-slate-700 text-sm sm:text-base">
                            Your smile always, everyday.
                          </p>
                        </div>

                        <div className="relative mt-4 sm:mt-6 p-4 sm:p-5 bg-gradient-to-r from-yellow-100 to-transparent rounded-2xl sm:rounded-3xl">
                          <p className="text-base sm:text-lg md:text-xl text-slate-800 font-medium">
                            Mungkin aku gak selalu ada disamping kamu sayangg,
                            tapi i'm really love u, i'll always be here for u
                            sayanggg...
                          </p>
                          <div className="absolute -bottom-2 sm:-bottom-3 -right-2 sm:-right-3 text-3xl sm:text-4xl animate-pulse">
                            ❤️
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Wishes Grid - 1 kolom di HP, 3 kolom di desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {wishes.map((wish, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl sm:rounded-2xl flex items-center justify-center text-white mb-4 sm:mb-6 transform group-hover:rotate-6 transition-transform duration-300">
                      {wish.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-slate-800">
                      {wish.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {wish.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* SECTION KALENDER - Responsive */}
          <section className="py-16 sm:py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 via-white to-yellow-200" />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white/90 backdrop-blur-lg p-6 sm:p-8 md:p-10 rounded-[40px] sm:rounded-[50px] shadow-2xl border border-yellow-300/60"
              >
                <div className="flex flex-col items-center justify-center gap-4 mb-6 sm:mb-10">
                  <div className="text-center">
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-700 bg-clip-text text-transparent">
                      Maret {year}
                    </h3>
                    <p className="text-slate-500 mt-2 flex items-center justify-center gap-2 text-sm sm:text-base">
                      <CalendarIcon className="w-4 h-4" />
                      Ma Girlfriend Dayyy!
                    </p>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1 sm:gap-2 md:gap-3 mb-4">
                  {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(
                    (day) => (
                      <div
                        key={day}
                        className="text-center font-semibold text-yellow-500 text-xs sm:text-sm py-1 sm:py-2"
                      >
                        {day}
                      </div>
                    ),
                  )}
                </div>

                <div className="grid grid-cols-7 gap-1 sm:gap-2 md:gap-3">
                  {Array.from({ length: emptyDays }).map((_, index) => (
                    <div key={`empty-${index}`} className="aspect-square" />
                  ))}

                  {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                    (day) => {
                      const isBirthday = day === birthDay;
                      return (
                        <motion.div
                          key={day}
                          whileHover={{ scale: 1.1 }}
                          className={`
                            relative aspect-square flex items-center justify-center rounded-xl sm:rounded-2xl font-medium text-sm sm:text-base
                            ${
                              isBirthday
                                ? "bg-gradient-to-br from-yellow-400 to-yellow-600 text-white shadow-lg cursor-pointer ring-2 sm:ring-4 ring-yellow-300 ring-opacity-50"
                                : "bg-slate-50 text-slate-600 hover:bg-yellow-50"
                            }
                          `}
                        >
                          {day}
                          {isBirthday && (
                            <>
                              <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2"
                              >
                                <Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-yellow-400" />
                              </motion.div>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 10,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="absolute -bottom-1 -left-1 text-[8px] sm:text-xs"
                              >
                                🎂
                              </motion.div>
                            </>
                          )}
                        </motion.div>
                      );
                    },
                  )}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 sm:mt-12 text-center"
                >
                  <div className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-yellow-100 to-yellow-200 px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 rounded-full shadow-inner">
                    <Stars className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-yellow-600" />
                    <span className="text-base sm:text-lg md:text-xl font-bold text-slate-700">
                      {birthDay} Maret {year}!
                    </span>
                    <Cake className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-yellow-600" />
                  </div>

                  <p className="mt-4 sm:mt-6 text-yellow-700 italic text-sm sm:text-base md:text-lg">
                    "Tanggal dimana bayikku lahir wleee"
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* PHOTO GALLERY - Responsive */}
          <section className="py-16 sm:py-28 px-4 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12 sm:mb-16"
            >
              <span className="text-yellow-600 font-semibold tracking-wider uppercase text-xs sm:text-sm">
                Memory Lane
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
                Our Beautiful Moments
              </h3>
              <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base px-4">
                Every picture tells a story of our love and happiness together
              </p>
            </motion.div>

            {/* Masonry Grid - 1 kolom di HP, 2 kolom di tablet, 3 kolom di desktop */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 lg:gap-8 space-y-4 sm:space-y-6 lg:space-y-8">
              {[
                "1000437180.jpg",
                "1000437181.jpg",
                "1000437182.jpg",
                "1000526083.jpg",
                "1000526085.jpg",
                "1000526086.jpg",
                "1000526087.jpg",
                "1000526091.jpg",
                "1000526093.jpg",
              ].map((filename, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative group overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl break-inside-avoid cursor-pointer"
                >
                  <img
                    src={`/foto/${filename}`}
                    alt={`Memory ${index + 1}`}
                    className="w-full h-auto transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&auto=format&fit=crop";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3 sm:p-4">
                    <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-white/80" />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </main>
      )}
    </>
  );
}
