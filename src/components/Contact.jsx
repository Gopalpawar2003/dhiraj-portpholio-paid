import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 md:px-10 py-28 bg-[#1B1023]"
    >

      {/* Background Glow */}
      <div className="absolute top-[-150px] left-[-120px] w-[320px] h-[320px] bg-[#ce93d8]/15 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-150px] right-[-120px] w-[320px] h-[320px] bg-[#e1bee7]/10 blur-[120px] rounded-full"></div>

      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ce93d8]/5 blur-[160px] rounded-full"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Main Card */}

        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_80px_rgba(206,147,216,.15)]">

          {/* Border Glow */}

          <div className="absolute inset-0 rounded-[40px] p-[1px] bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-purple-300 opacity-30"></div>

          <div className="relative px-8 md:px-16 py-20">

            {/* Badge */}

            <div className="flex justify-center mb-8">

              <div className="px-5 py-2 rounded-full border border-[#ce93d8]/30 bg-[#ce93d8]/10 text-[#ce93d8] text-sm font-medium uppercase backdrop-blur-xl">

                Available For Training & Placement Programs

              </div>

            </div>

            {/* Heading */}

            <h2 className="text-center text-5xl md:text-7xl font-black">

              <span className="text-white">
                Let's Shape
              </span>

              <br />

              <span className="bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
                Future Success
              </span>

            </h2>

            {/* Tags */}

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              {[
                "📚 Aptitude Training",
                "🎯 Placement Preparation",
                "🧠 Logical Reasoning",
                "🚀 Government Exam Coaching"
              ].map((item) => (

                <div
                  key={item}
                  className="px-5 py-3 rounded-full bg-white/5 border border-white/10 text-[#ce93d8] backdrop-blur-xl hover:border-[#ce93d8]/40 transition"
                >
                  {item}
                </div>

              ))}

            </div>

            {/* Buttons */}

            <div className="mt-14 flex flex-wrap justify-center gap-5">

              <a
                href="mailto:yourmail@gmail.com"
                className="group relative overflow-hidden px-8 py-4 rounded-full bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] text-black font-bold text-lg shadow-2xl hover:scale-105 transition-all duration-500"
              >

                <span className="relative z-10 flex items-center gap-3">
                  📩 Contact Now
                </span>

                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

              </a>

              <a
                href="#about"
                className="px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold text-lg hover:bg-white/10 hover:border-[#ce93d8]/40 hover:scale-105 transition-all duration-500"
              >

                👨‍🏫 Learn More

              </a>

            </div>

            {/* Stats */}

            <div className="grid md:grid-cols-3 gap-6 mt-20">

              {[
                ["26+","Years Experience"],
                ["5000+","Students Trained"],
                ["99%","Placement Impact"]
              ].map(([num,title])=>(

                <div
                  key={title}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center hover:-translate-y-2 hover:border-[#ce93d8]/40 transition duration-300"
                >

                  <h3 className="text-5xl font-black bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] bg-clip-text text-transparent">
                    {num}
                  </h3>

                  <p className="mt-3 text-gray-300">
                    {title}
                  </p>

                </div>

              ))}

            </div>

          </div>
        </div>

      </div>

    </section>
  );
}