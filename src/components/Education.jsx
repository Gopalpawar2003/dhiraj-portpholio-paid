import React from "react";

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden px-8 py-20 bg-[#1B1023]"
    >

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#ce93d8]/15 blur-[100px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-[#e1bee7]/10 blur-[100px] rounded-full"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">

          <h2 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
            Education
          </h2>

          <p className="mt-5 text-gray-300 text-lg">
            Academic background and educational journey.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative pl-10 flex flex-col gap-12">

          {/* Vertical Line */}
          <div className="absolute left-3 top-0 w-1 h-full bg-gradient-to-b from-[#ce93d8] via-[#e1bee7] to-white rounded-full"></div>

          {/* Card 1 */}

          <div className="relative group">

            <div className="absolute -left-[38px] top-10 w-5 h-5 rounded-full bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] border-4 border-white shadow-lg"></div>

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:border-[#ce93d8]/40">

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    Master's Degree, Mathematics
                  </h3>

                  <p className="mt-2 text-gray-300">
                    Shobhit University
                  </p>

                </div>

                <span className="px-5 py-2 rounded-full bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] text-black font-semibold shadow-lg w-fit">

                  2012 - 2013

                </span>

              </div>

              <p className="mt-6 leading-8 text-gray-300">
                Completed Master's degree in Mathematics with focus on
                advanced mathematical concepts, analytical reasoning
                and problem-solving methodologies.
              </p>

            </div>

          </div>

          {/* Card 2 */}

          <div className="relative group">

            <div className="absolute -left-[38px] top-10 w-5 h-5 rounded-full bg-gradient-to-r from-[#e1bee7] to-white border-4 border-white shadow-lg"></div>

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:border-[#ce93d8]/40">

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    B.Sc., PCM
                  </h3>

                  <p className="mt-2 text-gray-300">
                    Barkatullah University, Bhopal
                  </p>

                </div>

                <span className="px-5 py-2 rounded-full bg-gradient-to-r from-[#e1bee7] to-[#ce93d8] text-black font-semibold shadow-lg w-fit">

                  1991 - 1994

                </span>

              </div>

              <p className="mt-6 leading-8 text-gray-300">
                Completed Bachelor of Science with Physics, Chemistry
                and Mathematics (PCM), building strong foundations in
                logical thinking, quantitative aptitude and mathematics.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}