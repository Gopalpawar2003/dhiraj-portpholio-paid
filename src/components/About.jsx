import React from "react";

export default function About() {
  const highlights = [
    "🏆 99th Percentile in AMCAT Assessment Test (2020 & 2021)",
    "🥇 Best Faculty of the Year — 5 Consecutive Years",
    "⭐ Faculty of the Month — 15 Times",
    "🎓 Senior Corporate Trainer since 2015",
    "📚 Certified in Quantitative Aptitude & Advanced Aptitude",
    "🚀 Placement Trainer at Top Institutes & Universities",
  ];

  const expertise = [
    "📊 Quantitative Aptitude",
    "🧠 Logical Reasoning",
    "📈 Data Interpretation",
    "🏛️ Government Exam Preparation",
    "💼 Campus Placement Training",
    "🎯 Interview Preparation",
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 md:px-10 py-28 bg-[#1B1023]"
    >

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-[#ce93d8]/15 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-[#ce93d8]/10 blur-[140px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}
        <div>

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[#ce93d8] text-sm font-medium mb-8">
            ✨ About Me
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight text-white mb-8">

            Transforming

            <span className="block bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
              Careers & Success
            </span>

          </h2>

          <p className="text-gray-300 leading-9 text-lg mb-6">
            With over 26 years of dedicated experience in Aptitude,
            Vedic Mathematics and Placement Training, I have helped
            thousands of students and professionals unlock their
            potential.
          </p>

          <p className="text-gray-300 leading-9 text-lg mb-6">
            Currently serving as Head of Trainings & Placements,
            leading aptitude readiness programs and connecting
            students with industry opportunities.
          </p>

          <p className="text-gray-300 leading-9 text-lg mb-10">
            I believe every student deserves the right guidance,
            strategy and mentorship to transform their future.
          </p>

          {/* Expertise */}
          <div className="grid sm:grid-cols-2 gap-5">

            {expertise.map((item, index) => (

              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-2 transition-all duration-500 hover:border-[#ce93d8]/40"
              >

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-[#ce93d8]/10 to-[#e1bee7]/10"></div>

                <div className="relative z-10 flex items-center gap-4">

                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] flex items-center justify-center text-black font-bold shadow-lg">
                    ✓
                  </div>

                  <h4 className="text-white font-semibold text-lg">
                    {item}
                  </h4>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative">

          <div className="relative rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-[#ce93d8]/10 via-[#e1bee7]/10 to-purple-300/10"></div>

            <div className="relative z-10 mb-10">

              <h3 className="text-4xl font-bold text-white mb-4">
                Career Highlights
              </h3>

              <p className="text-gray-300 leading-8">
                Recognition and achievements in aptitude training and mentoring.
              </p>

            </div>

            <div className="relative z-10 grid gap-5">

              {highlights.map((item,index)=>(

                <div
                  key={index}
                  className="group flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#ce93d8]/40 hover:bg-white/10 transition-all duration-300"
                >

                  <span className="text-gray-200 font-medium text-lg leading-8">
                    {item}
                  </span>

                  <div className="w-11 h-11 rounded-full flex items-center justify-center bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] text-black group-hover:rotate-12 transition duration-300">

                    →

                  </div>

                </div>

              ))}

            </div>

            <div className="absolute bottom-[-50px] right-[-50px] w-[180px] h-[180px] bg-[#ce93d8]/20 blur-[100px] rounded-full"></div>

          </div>

        </div>

      </div>

    </section>
  );
}