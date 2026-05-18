import React from "react";

export default function Experience() {
  return (
    <section
      id="experience"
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
            Work Experience
          </h2>

          <p className="mt-5 text-gray-300 text-lg">
            Professional journey and teaching experience over the years.
          </p>

        </div>

        {/* Timeline */}
        <div className="relative pl-10 flex flex-col gap-12">

          {/* Timeline Line */}
          <div className="absolute left-3 top-0 w-1 h-full bg-gradient-to-b from-[#ce93d8] via-[#e1bee7] to-white rounded-full"></div>

          {[
            {
              title:"Head - Training",
              company:"Scope Global Skills University, Bhopal",
              duration:"06/2025 - Present",
              location:"Bhopal, MP India",
              description:"Leading training initiatives and skill development programs while managing learning activities and student engagement."
            },

            {
              title:"Senior Corporate Trainer (Aptitude)",
              company:"Sagar Institute of Science Technology & Engineering",
              duration:"08/2015 - 31/05/2025",
              location:"Bhopal, MP India",
              description:"Conducted aptitude and placement training sessions helping students strengthen quantitative aptitude and logical reasoning skills."
            },

            {
              title:"Senior Trainer - Numerical Ability & Logical Reasoning",
              company:"SILICA, Bhopal",
              duration:"09/2022 - Present",
              location:"Bhopal, MP India",
              description:"Providing specialized training in numerical ability and logical reasoning for design entrance examinations."
            },

            {
              title:"Senior Faculty - Competitive Mathematics",
              company:"Sabdhani Coaching Institute",
              duration:"04/2010 - 07/2015",
              location:"Bhopal, MP India",
              description:"Delivered mathematics coaching and mentored students preparing for competitive examinations."
            },

            {
              title:"Faculty - Competitive Mathematics",
              company:"Lakshya Bank Tutorials",
              duration:"04/2000 - 12/2009",
              location:"Bhopal, MP India",
              description:"Taught quantitative aptitude and mathematics concepts for banking and competitive exams."
            }

          ].map((item,index)=>(

            <div
              key={index}
              className="relative group"
            >

              {/* Timeline Dot */}

              <div className="absolute -left-[38px] top-10 w-5 h-5 rounded-full bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] border-4 border-white shadow-lg">
              </div>

              {/* Card */}

              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:border-[#ce93d8]/40 hover:shadow-[0_0_35px_rgba(206,147,216,.15)]">

                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-[#ce93d8]/5 to-[#e1bee7]/5">
                </div>

                <div className="relative z-10 flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                  <div>

                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[#ce93d8] font-medium">
                      {item.company}
                    </p>

                    <p className="text-sm text-gray-400 mt-2">
                      📍 {item.location}
                    </p>

                  </div>

                  <span className="px-5 py-2 rounded-full bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] text-black font-semibold shadow-lg w-fit">

                    {item.duration}

                  </span>

                </div>

                <p className="mt-6 leading-8 text-gray-300 relative z-10">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}