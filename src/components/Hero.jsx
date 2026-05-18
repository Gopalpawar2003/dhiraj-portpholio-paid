import React from "react";
import logo from "../logo.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#1B1023] px-6 py-32">

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-[#ce93d8]/15 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[320px] h-[320px] bg-[#ce93d8]/10 blur-[140px] rounded-full"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div className="text-center lg:text-left">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-[#ce93d8] text-sm mb-8">
            ✨ 26+ Years of Training Excellence
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-black leading-tight text-white">

            Empowering

            <span className="block mt-2 bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
              Students & Careers
            </span>

          </h1>

          {/* Subtitle */}
          <h2 className="mt-8 text-2xl md:text-3xl text-purple-100 font-semibold">
            Aptitude Trainer • Placement Mentor • Vedic Mathematics Expert
          </h2>

          {/* Description */}
          <p className="mt-8 text-lg text-gray-300 leading-9 max-w-2xl">
            With over 26 years of experience in aptitude training,
            placements and competitive exam coaching, helping
            thousands of students achieve academic and career goals.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-12">

            {[
              ["26+", "Years"],
              ["5000+", "Students"],
              ["99%", "Success"],
              ["15x", "Awards"],
            ].map(([num, title]) => (
              <div
                key={title}
                className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 text-center hover:-translate-y-2 hover:border-[#ce93d8]/40 transition-all duration-500"
              >
                <h3 className="text-3xl font-black text-[#ce93d8]">
                  {num}
                </h3>

                <p className="mt-2 text-sm text-gray-300">
                  {title}
                </p>
              </div>
            ))}

          </div>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-5">

            <a
              href="#contact"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] text-black font-bold hover:scale-105 transition duration-300 shadow-xl"
            >
              Contact Me →
            </a>

            <a
              href="#about"
              className="px-8 py-4 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 transition duration-300"
            >
              Learn More
            </a>

          </div>

        </div>

        {/* Right */}
        <div className="relative flex justify-center">

          {/* Rings */}
          <div className="absolute w-[420px] h-[420px] rounded-full border border-[#ce93d8]/20 animate-pulse"></div>

          <div className="absolute w-[360px] h-[360px] rounded-full border border-[#ce93d8]/10"></div>

          {/* Image */}
          <div className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden border-[8px] border-[#ce93d8]/20 shadow-[0_0_40px_rgba(206,147,216,.3)]">

            <img
              src={logo}
              alt="Trainer"
              className="w-full h-full object-cover hover:scale-110 transition duration-700"
            />

          </div>

          {/* Floating cards */}
          <div className="absolute top-10 -left-8 px-5 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <p className="text-[#ce93d8] text-sm font-semibold">
              🏆 Best Faculty Award
            </p>
          </div>

          <div className="absolute bottom-16 -right-8 px-5 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <p className="text-[#ce93d8] text-sm font-semibold">
              📚 Placement Expert
            </p>
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
            <p className="text-[#ce93d8] text-sm font-semibold">
              🚀 Head of Trainings & Placements
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}